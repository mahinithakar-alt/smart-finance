const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Expense = sequelize.define('Expense', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  category: {
    type: DataTypes.ENUM('Office', 'Utilities', 'Marketing', 'Travel', 'Salary', 'Rent', 'Equipment', 'Software', 'Food', 'Other'),
    defaultValue: 'Other'
  },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  notes: { type: DataTypes.TEXT, defaultValue: '' },
  gst: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  gstRate: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  gstAmount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  totalAmount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  receipt: { type: DataTypes.STRING(255), defaultValue: '' },
  receiptUrl: { type: DataTypes.STRING(255), defaultValue: '' },
  paymentMethod: {
    type: DataTypes.ENUM('Cash', 'Bank Transfer', 'UPI', 'Cheque', 'Card', 'Other'),
    defaultValue: 'Cash'
  },
  vendor: { type: DataTypes.STRING(150), defaultValue: '' },
  userId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  indexes: [
    { fields: ['userId', 'date'] },
    { fields: ['userId', 'category'] },
    { fields: ['userId'] },
  ],
  hooks: {
    beforeCreate: (expense) => {
      const gstVal = Number(expense.gst || expense.gstRate || 0);
      expense.gst = gstVal;
      expense.gstRate = gstVal;
      expense.gstAmount = (Number(expense.amount) * gstVal) / 100;
      expense.totalAmount = Number(expense.amount) + Number(expense.gstAmount);
    },
    beforeUpdate: (expense) => {
      const gstVal = Number(expense.gst || expense.gstRate || 0);
      expense.gst = gstVal;
      expense.gstRate = gstVal;
      expense.gstAmount = (Number(expense.amount) * gstVal) / 100;
      expense.totalAmount = Number(expense.amount) + Number(expense.gstAmount);
    }
  }
});

module.exports = Expense;
