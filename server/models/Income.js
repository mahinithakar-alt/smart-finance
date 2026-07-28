const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Income = sequelize.define('Income', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  category: {
    type: DataTypes.ENUM('Sales', 'Service', 'Consulting', 'Freelance', 'Investment', 'Rental', 'Invoice Payment', 'Other'),
    defaultValue: 'Sales'
  },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  notes: { type: DataTypes.TEXT, defaultValue: '' },
  paymentMethod: {
    type: DataTypes.ENUM('Cash', 'Bank Transfer', 'UPI', 'Cheque', 'Card', 'Other'),
    defaultValue: 'Cash'
  },
  reference: { type: DataTypes.STRING(100), defaultValue: '' },
  referenceNo: { type: DataTypes.STRING(100), defaultValue: '' },
  customerId: { type: DataTypes.INTEGER, allowNull: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  indexes: [
    { fields: ['userId', 'date'] },
    { fields: ['userId', 'category'] },
    { fields: ['userId'] },
  ],
});


module.exports = Income;
