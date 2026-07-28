const Budget = require('../models/Budget');
const Expense = require('../models/Expense');
const { Op, fn, col } = require('sequelize');

exports.getBudgets = async (req, res) => {
  const month = parseInt(req.query.month) || new Date().getMonth() + 1;
  const year = parseInt(req.query.year) || new Date().getFullYear();

  const budgets = await Budget.findAll({
    where: { userId: req.user.id, month, year },
    order: [['category', 'ASC']],
  });

  res.json({ budgets });
};

// New endpoint: server-side expense aggregation per category for a given month
exports.getSpending = async (req, res) => {
  const month = parseInt(req.query.month) || new Date().getMonth() + 1;
  const year = parseInt(req.query.year) || new Date().getFullYear();

  // Build date range for the selected month
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0); // last day of month

  const spending = await Expense.findAll({
    where: {
      userId: req.user.id,
      date: { [Op.gte]: startDate, [Op.lte]: endDate },
    },
    attributes: [
      'category',
      [fn('SUM', col('totalAmount')), 'total'],
    ],
    group: ['category'],
    raw: true,
  });

  // Convert array to { category: total } map
  const spendingMap = {};
  spending.forEach(s => {
    spendingMap[s.category] = parseFloat(s.total || 0);
  });

  res.json({ spending: spendingMap });
};

exports.createBudget = async (req, res) => {
  const { category, amount, month, year, notes } = req.body;
  if (!category || amount === undefined) {
    return res.status(400).json({ message: 'Category and amount are required' });
  }

  const budgetMonth = parseInt(month) || new Date().getMonth() + 1;
  const budgetYear = parseInt(year) || new Date().getFullYear();

  const existing = await Budget.findOne({
    where: {
      userId: req.user.id,
      category,
      month: budgetMonth,
      year: budgetYear,
    },
  });

  if (existing) {
    existing.amount = parseFloat(amount);
    if (notes !== undefined) existing.notes = notes;
    await existing.save();
    return res.json(existing);
  }

  const budget = await Budget.create({
    userId: req.user.id,
    category,
    amount: parseFloat(amount),
    month: budgetMonth,
    year: budgetYear,
    notes: notes || '',
  });

  res.status(201).json(budget);
};

exports.updateBudget = async (req, res) => {
  const budget = await Budget.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!budget) return res.status(404).json({ message: 'Budget not found' });

  await budget.update(req.body);
  res.json(budget);
};

exports.deleteBudget = async (req, res) => {
  const budget = await Budget.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!budget) return res.status(404).json({ message: 'Budget not found' });

  await budget.destroy();
  res.json({ message: 'Budget deleted successfully' });
};
