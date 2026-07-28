const Customer = require('../models/Customer');
const { Op } = require('sequelize');

exports.getCustomers = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || '';
  const offset = (page - 1) * limit;

  const where = { userId: req.user.id };
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { phone: { [Op.like]: `%${search}%` } },
      { company: { [Op.like]: `%${search}%` } },
    ];
  }

  const { count, rows } = await Customer.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
  });

  res.json({
    customers: rows,
    total: count,
    pages: Math.ceil(count / limit),
    currentPage: page,
  });
};

exports.createCustomer = async (req, res) => {
  const { name, email, phone, company, address, gstin } = req.body;
  if (!name) return res.status(400).json({ message: 'Customer name is required' });

  const customer = await Customer.create({
    userId: req.user.id,
    name,
    email: email || '',
    phone: phone || '',
    company: company || '',
    address: address || '',
    gstin: gstin || '',
  });

  res.status(201).json(customer);
};

exports.updateCustomer = async (req, res) => {
  const customer = await Customer.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!customer) return res.status(404).json({ message: 'Customer not found' });

  await customer.update(req.body);
  res.json(customer);
};

exports.deleteCustomer = async (req, res) => {
  const customer = await Customer.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!customer) return res.status(404).json({ message: 'Customer not found' });

  await customer.destroy();
  res.json({ message: 'Customer deleted successfully' });
};
