const Income = require('../models/Income');
const { Op } = require('sequelize');

exports.getIncome = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const category = req.query.category || '';
  const search = req.query.search || '';
  const offset = (page - 1) * limit;

  const where = { userId: req.user.id };
  if (category) where.category = category;
  if (search) where.title = { [Op.like]: `%${search}%` };

  const { count, rows } = await Income.findAndCountAll({
    where,
    limit,
    offset,
    order: [['date', 'DESC']],
  });

  const totalAmount = await Income.sum('amount', { where }) || 0;

  res.json({
    income: rows,
    total: count,
    pages: Math.ceil(count / limit),
    currentPage: page,
    totalAmount
  });
};

exports.createIncome = async (req, res) => {
  const { title, amount, category, date, paymentMethod, referenceNo, reference, notes } = req.body;
  if (!title || !amount) return res.status(400).json({ message: 'Title and amount required' });

  // Support both reference and referenceNo field names
  const refValue = reference || referenceNo || '';

  const income = await Income.create({
    userId: req.user.id,
    title,
    amount: parseFloat(amount),
    category: category || 'Sales',
    date: date || new Date(),
    paymentMethod: paymentMethod || 'Bank Transfer',
    reference: refValue,
    referenceNo: refValue,
    notes: notes || '',
  });

  res.status(201).json(income);
};

exports.updateIncome = async (req, res) => {
  const income = await Income.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!income) return res.status(404).json({ message: 'Income not found' });

  // Normalize reference field names
  const data = { ...req.body };
  if (data.reference !== undefined || data.referenceNo !== undefined) {
    const refValue = data.reference || data.referenceNo || '';
    data.reference = refValue;
    data.referenceNo = refValue;
  }

  await income.update(data);
  res.json(income);
};

exports.deleteIncome = async (req, res) => {
  const income = await Income.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!income) return res.status(404).json({ message: 'Income not found' });

  await income.destroy();
  res.json({ message: 'Income deleted' });
};
