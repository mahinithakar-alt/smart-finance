const Income = require('../models/Income');
const Expense = require('../models/Expense');
const Customer = require('../models/Customer');
const { Invoice } = require('../models/Invoice');
const { sequelize } = require('../config/database');
const { Op, fn, col, literal } = require('sequelize');

exports.getDashboardData = async (req, res) => {
  const userId = req.user.id;
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  // Run all independent queries in parallel for maximum speed
  const [
    totalIncomeRes,
    totalExpensesRes,
    monthIncomeRes,
    monthExpensesRes,
    totalCustomers,
    pendingInvoicesRes,
    recentIncomes,
    recentExpenses,
    expenseByCategory,
    monthlyIncomeData,
    monthlyExpenseData,
  ] = await Promise.all([
    // Totals
    Income.sum('amount', { where: { userId } }),
    Expense.sum('totalAmount', { where: { userId } }),

    // This month
    Income.sum('amount', { where: { userId, date: { [Op.gte]: startOfMonth, [Op.lte]: endOfMonth } } }),
    Expense.sum('totalAmount', { where: { userId, date: { [Op.gte]: startOfMonth, [Op.lte]: endOfMonth } } }),

    // Customer count
    Customer.count({ where: { userId } }),

    // Pending invoices
    Invoice.findAll({
      where: { userId, status: { [Op.in]: ['Sent', 'Draft', 'Overdue'] } },
      attributes: ['total'],
    }),

    // Recent transactions
    Income.findAll({
      where: { userId },
      limit: 5,
      order: [['date', 'DESC']],
      attributes: ['id', 'title', 'amount', 'category', 'date'],
    }),
    Expense.findAll({
      where: { userId },
      limit: 5,
      order: [['date', 'DESC']],
      attributes: ['id', 'title', ['totalAmount', 'amount'], 'category', 'date'],
    }),

    // Expense by category
    Expense.findAll({
      where: { userId },
      attributes: [
        ['category', '_id'],
        [fn('SUM', col('totalAmount')), 'total'],
      ],
      group: ['category'],
      raw: true,
    }),

    // Monthly income breakdown (last 6 months) — SINGLE QUERY instead of N+1 loop
    (() => {
      const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
      return Income.findAll({
        where: {
          userId,
          date: { [Op.gte]: sixMonthsAgo },
        },
        attributes: [
          [fn('YEAR', col('date')), 'yr'],
          [fn('MONTH', col('date')), 'mo'],
          [fn('SUM', col('amount')), 'total'],
        ],
        group: [fn('YEAR', col('date')), fn('MONTH', col('date'))],
        raw: true,
      });
    })(),

    // Monthly expense breakdown (last 6 months) — SINGLE QUERY instead of N+1 loop
    (() => {
      const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
      return Expense.findAll({
        where: {
          userId,
          date: { [Op.gte]: sixMonthsAgo },
        },
        attributes: [
          [fn('YEAR', col('date')), 'yr'],
          [fn('MONTH', col('date')), 'mo'],
          [fn('SUM', col('totalAmount')), 'total'],
        ],
        group: [fn('YEAR', col('date')), fn('MONTH', col('date'))],
        raw: true,
      });
    })(),
  ]);

  const totalIncome = parseFloat(totalIncomeRes || 0);
  const totalExpenses = parseFloat(totalExpensesRes || 0);
  const netProfit = totalIncome - totalExpenses;
  const monthIncome = parseFloat(monthIncomeRes || 0);
  const monthExpenses = parseFloat(monthExpensesRes || 0);
  const pendingCount = pendingInvoicesRes.length;
  const pendingAmount = pendingInvoicesRes.reduce((s, inv) => s + parseFloat(inv.total || 0), 0);

  // Build monthly data from the aggregated results (replacing the old N+1 loop)
  const incomeMap = {};
  (monthlyIncomeData || []).forEach(r => {
    incomeMap[`${r.yr}-${r.mo}`] = parseFloat(r.total || 0);
  });
  const expenseMap = {};
  (monthlyExpenseData || []).forEach(r => {
    expenseMap[`${r.yr}-${r.mo}`] = parseFloat(r.total || 0);
  });

  const monthlyData = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const yr = d.getFullYear();
    const mo = d.getMonth() + 1;
    const monthName = d.toLocaleString('en-US', { month: 'short' });
    monthlyData.push({
      month: monthName,
      income: incomeMap[`${yr}-${mo}`] || 0,
      expense: expenseMap[`${yr}-${mo}`] || 0,
    });
  }

  // Combine and sort recent transactions
  const recentTransactions = [
    ...recentIncomes.map(i => ({ ...i.toJSON(), type: 'income' })),
    ...recentExpenses.map(e => ({ ...e.toJSON(), type: 'expense' })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  res.json({
    stats: {
      totalIncome,
      totalExpenses,
      netProfit,
      monthIncome,
      monthExpenses,
      totalCustomers,
      pendingInvoices: pendingCount,
      pendingAmount,
    },
    monthlyData,
    expenseByCategory: expenseByCategory.map(c => ({ ...c, total: parseFloat(c.total || 0) })),
    recentTransactions,
  });
};
