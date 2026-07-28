const Salary = require('../models/Salary');
const Expense = require('../models/Expense');

exports.getSalaries = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  const { count, rows } = await Salary.findAndCountAll({
    where: { userId: req.user.id },
    limit,
    offset,
    order: [['year', 'DESC'], ['month', 'DESC']],
  });

  res.json({
    salaries: rows,
    total: count,
    pages: Math.ceil(count / limit),
    currentPage: page,
  });
};

exports.createSalary = async (req, res) => {
  const { employeeName, designation, basicSalary, allowances, deductions, month, year, paymentMethod, notes } = req.body;
  if (!employeeName || !basicSalary) return res.status(400).json({ message: 'Employee name and basic salary required' });

  const basic = parseFloat(basicSalary);
  const allow = parseFloat(allowances || 0);
  const ded = parseFloat(deductions || 0);
  const netSalary = basic + allow - ded;

  const salary = await Salary.create({
    userId: req.user.id,
    employeeName,
    designation: designation || '',
    basicSalary: basic,
    allowances: allow,
    deductions: ded,
    netSalary,
    month: parseInt(month) || new Date().getMonth() + 1,
    year: parseInt(year) || new Date().getFullYear(),
    paymentMethod: paymentMethod || 'Bank Transfer',
    notes: notes || '',
    status: 'Pending',
  });

  res.status(201).json(salary);
};

exports.markPaid = async (req, res) => {
  const salary = await Salary.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!salary) return res.status(404).json({ message: 'Record not found' });

  salary.status = 'Paid';
  salary.paidAt = new Date();
  await salary.save();

  await Expense.create({
    userId: req.user.id,
    title: `Salary — ${salary.employeeName} (${salary.month}/${salary.year})`,
    amount: salary.netSalary,
    category: 'Salary',
    date: new Date(),
    paymentMethod: salary.paymentMethod,
    notes: `Designation: ${salary.designation}`,
    gst: 0,
    gstRate: 0,
    totalAmount: salary.netSalary,
  });

  res.json(salary);
};

exports.updateSalary = async (req, res) => {
  const salary = await Salary.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!salary) return res.status(404).json({ message: 'Record not found' });

  const data = { ...req.body };
  if (data.basicSalary || data.allowances !== undefined || data.deductions !== undefined) {
    const basic = parseFloat(data.basicSalary || salary.basicSalary);
    const allow = parseFloat(data.allowances !== undefined ? data.allowances : salary.allowances);
    const ded = parseFloat(data.deductions !== undefined ? data.deductions : salary.deductions);
    data.netSalary = basic + allow - ded;
  }

  await salary.update(data);
  res.json(salary);
};

exports.deleteSalary = async (req, res) => {
  const salary = await Salary.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!salary) return res.status(404).json({ message: 'Record not found' });

  await salary.destroy();
  res.json({ message: 'Salary record deleted' });
};
