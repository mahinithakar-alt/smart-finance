const { Invoice, InvoiceItem } = require('../models/Invoice');
const Customer = require('../models/Customer');
const Income = require('../models/Income');
const { sequelize } = require('../config/database');
const { Op } = require('sequelize');

exports.getInvoices = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const status = req.query.status || '';
  const offset = (page - 1) * limit;

  const where = { userId: req.user.id };
  if (status) where.status = status;

  const { count, rows } = await Invoice.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
    include: [
      { model: Customer, as: 'customer', attributes: ['id', 'name', 'email', 'phone'] },
      { model: InvoiceItem, as: 'items' },
    ],
  });

  res.json({
    invoices: rows,
    total: count,
    pages: Math.ceil(count / limit),
    currentPage: page,
  });
};

exports.getInvoiceById = async (req, res) => {
  const invoice = await Invoice.findOne({
    where: { id: req.params.id, userId: req.user.id },
    include: [
      { model: Customer, as: 'customer' },
      { model: InvoiceItem, as: 'items' },
    ],
  });

  if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
  res.json(invoice);
};

exports.createInvoice = async (req, res) => {
  const { customer: customerId, dueDate, notes, terms, items } = req.body;
  if (!customerId || !items || !items.length) {
    return res.status(400).json({ message: 'Customer and items are required' });
  }

  const transaction = await sequelize.transaction();

  try {
    const customer = await Customer.findOne({ where: { id: customerId, userId: req.user.id } });
    if (!customer) {
      await transaction.rollback();
      return res.status(404).json({ message: 'Customer not found' });
    }

    // Collision-safe invoice number using timestamp
    const timestamp = Date.now().toString(36).toUpperCase();
    const count = await Invoice.count({ where: { userId: req.user.id } });
    const invoiceNo = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}-${timestamp.slice(-4)}`;

    let subtotal = 0;
    let gstTotal = 0;

    const processedItems = items.map(it => {
      const amt = Number(it.quantity) * Number(it.rate);
      const gst = (amt * Number(it.gst || 0)) / 100;
      subtotal += amt;
      gstTotal += gst;
      return {
        description: it.description,
        quantity: Number(it.quantity),
        rate: Number(it.rate),
        gst: Number(it.gst || 0),
        amount: amt + gst,
      };
    });

    const total = subtotal + gstTotal;

    const invoice = await Invoice.create({
      userId: req.user.id,
      customerId,
      invoiceNo,
      dueDate,
      notes: notes || '',
      terms: terms || 'Payment due within 30 days.',
      subtotal,
      gstTotal,
      total,
      status: 'Sent',
    }, { transaction });

    for (const item of processedItems) {
      await InvoiceItem.create({ ...item, invoiceId: invoice.id }, { transaction });
    }

    customer.totalBusiness = Number(customer.totalBusiness || 0) + total;
    await customer.save({ transaction });

    await transaction.commit();

    const result = await Invoice.findByPk(invoice.id, {
      include: [
        { model: Customer, as: 'customer' },
        { model: InvoiceItem, as: 'items' },
      ],
    });

    res.status(201).json(result);
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

exports.markPaid = async (req, res) => {
  const invoice = await Invoice.findOne({
    where: { id: req.params.id, userId: req.user.id },
    include: [{ model: Customer, as: 'customer' }],
  });

  if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

  invoice.status = 'Paid';
  invoice.paidAt = new Date();
  await invoice.save();

  await Income.create({
    userId: req.user.id,
    title: `Payment for ${invoice.invoiceNo}`,
    amount: invoice.total,
    category: 'Invoice Payment',
    date: new Date(),
    paymentMethod: 'Bank Transfer',
    reference: invoice.invoiceNo,
    referenceNo: invoice.invoiceNo,
    notes: `Customer: ${invoice.customer?.name || ''}`,
  });

  res.json(invoice);
};

exports.deleteInvoice = async (req, res) => {
  const invoice = await Invoice.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

  await invoice.destroy();
  res.json({ message: 'Invoice deleted' });
};
