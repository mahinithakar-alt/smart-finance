const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Salary = sequelize.define('Salary', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  employeeName: { type: DataTypes.STRING(100), allowNull: false },
  designation: { type: DataTypes.STRING(100), defaultValue: '' },
  basicSalary: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  allowances: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  deductions: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  netSalary: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  month: { type: DataTypes.INTEGER, allowNull: false },
  year: { type: DataTypes.INTEGER, allowNull: false },
  status: { type: DataTypes.ENUM('Pending', 'Paid'), defaultValue: 'Pending' },
  paidAt: { type: DataTypes.DATE, allowNull: true },
  paymentMethod: {
    type: DataTypes.ENUM('Cash', 'Bank Transfer', 'UPI', 'Cheque'),
    defaultValue: 'Bank Transfer'
  },
  notes: { type: DataTypes.TEXT, defaultValue: '' },
  userId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  indexes: [
    { fields: ['userId', 'year', 'month'] },
    { fields: ['userId'] },
  ],
  hooks: {
    beforeCreate: (s) => { s.netSalary = Number(s.basicSalary) + Number(s.allowances) - Number(s.deductions); },
    beforeUpdate: (s) => { s.netSalary = Number(s.basicSalary) + Number(s.allowances) - Number(s.deductions); }
  }
});

module.exports = Salary;
