const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Customer = sequelize.define('Customer', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), defaultValue: '' },
  phone: { type: DataTypes.STRING(20), defaultValue: '' },
  company: { type: DataTypes.STRING(150), defaultValue: '' },
  address: { type: DataTypes.TEXT, defaultValue: '' },
  city: { type: DataTypes.STRING(100), defaultValue: '' },
  gstin: { type: DataTypes.STRING(20), defaultValue: '' },
  notes: { type: DataTypes.TEXT, defaultValue: '' },
  totalBusiness: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  userId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  indexes: [
    { fields: ['userId'] },
    { fields: ['userId', 'name'] },
  ],
});

module.exports = Customer;
