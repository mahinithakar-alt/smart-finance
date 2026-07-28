const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');


const Invoice = sequelize.define('Invoice', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  invoiceNo: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  customerId: { type: DataTypes.INTEGER, allowNull: false },
  subtotal: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  gstTotal: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  discount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  total: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  status: {
    type: DataTypes.ENUM('Draft', 'Sent', 'Paid', 'Overdue', 'Cancelled'),
    defaultValue: 'Draft'
  },
  issueDate: {
    type: DataTypes.DATEONLY,
    defaultValue: () => new Date().toISOString().split('T')[0]
  },
  dueDate: { type: DataTypes.DATEONLY, allowNull: false },
  notes: { type: DataTypes.TEXT, defaultValue: '' },
  terms: { type: DataTypes.TEXT, defaultValue: 'Payment due within 30 days.' },
  paidAt: { type: DataTypes.DATE, allowNull: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  indexes: [
    { fields: ['userId', 'status'] },
    { fields: ['userId', 'customerId'] },
    { fields: ['userId'] },
  ],
});

const InvoiceItem = sequelize.define('InvoiceItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  invoiceId: { type: DataTypes.INTEGER, allowNull: false },
  description: { type: DataTypes.STRING(300), allowNull: false },
  quantity: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 1 },
  rate: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
  gst: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  amount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
}, {
  indexes: [
    { fields: ['invoiceId'] },
  ],
});



module.exports = { Invoice, InvoiceItem };
