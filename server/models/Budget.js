const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Budget = sequelize.define('Budget', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true }
  },
  amount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
    validate: { min: 0 }
  },
  month: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 12 }
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 2020 }
  },
  notes: { type: DataTypes.TEXT, defaultValue: '' },
}, {
  indexes: [
    { fields: ['userId', 'month', 'year'] },
    { unique: true, fields: ['userId', 'category', 'month', 'year'] },
  ],
});

module.exports = Budget;
