const Expense = require('../models/Expense');
const { Op } = require('sequelize');

exports.getExpenses = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const category = req.query.category || '';
  const search = req.query.search || '';
  const offset = (page - 1) * limit;

  const where = { userId: req.user.id };
  if (category) where.category = category;
  if (search) where.title = { [Op.like]: `%${search}%` };

  const { count, rows } = await Expense.findAndCountAll({
    where,
    limit,
    offset,
    order: [['date', 'DESC']],
  });

  const totalAmount = await Expense.sum('totalAmount', { where }) || 0;

  res.json({
    expenses: rows,
    total: count,
    pages: Math.ceil(count / limit),
    currentPage: page,
    totalAmount
  });
};

exports.createExpense = async (req, res) => {
  const { title, amount, category, date, paymentMethod, notes, gstRate, gst, vendor } = req.body;
  if (!title || !amount) return res.status(400).json({ message: 'Title and amount required' });

  const amt = parseFloat(amount);
  // Support both gst and gstRate field names from frontend
  const gstVal = parseFloat(gst || gstRate || 0);
  const gstAmount = (amt * gstVal) / 100;
  const totalAmount = amt + gstAmount;

  const expense = await Expense.create({
    userId: req.user.id,
    title,
    amount: amt,
    category: category || 'Other',
    date: date || new Date(),
    paymentMethod: paymentMethod || 'Cash',
    notes: notes || '',
    vendor: vendor || '',
    gst: gstVal,
    gstRate: gstVal,
    gstAmount,
    totalAmount,
    receipt: req.file ? `/uploads/${req.file.filename}` : '',
    receiptUrl: req.file ? `/uploads/${req.file.filename}` : '',
  });

  res.status(201).json(expense);
};

exports.updateExpense = async (req, res) => {
  const expense = await Expense.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });

  const data = { ...req.body };
  if (data.amount || data.gstRate !== undefined || data.gst !== undefined) {
    const amt = parseFloat(data.amount || expense.amount);
    const gstVal = parseFloat(data.gst !== undefined ? data.gst : (data.gstRate !== undefined ? data.gstRate : expense.gst));
    data.gst = gstVal;
    data.gstRate = gstVal;
    data.gstAmount = (amt * gstVal) / 100;
    data.totalAmount = amt + data.gstAmount;
  }
  if (req.file) {
    data.receipt = `/uploads/${req.file.filename}`;
    data.receiptUrl = `/uploads/${req.file.filename}`;
  }

  await expense.update(data);
  res.json(expense);
};

exports.deleteExpense = async (req, res) => {
  const expense = await Expense.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });

  await expense.destroy();
  res.json({ message: 'Expense deleted' });
};
