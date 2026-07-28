const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(255), allowNull: false },
  company: { type: DataTypes.STRING(150), defaultValue: '' },
  phone: { type: DataTypes.STRING(20), defaultValue: '' },
  address: { type: DataTypes.TEXT, defaultValue: '' },
  gstin: { type: DataTypes.STRING(20), defaultValue: '' },
  businessType: { type: DataTypes.STRING(100), defaultValue: '' },
  avatar: { type: DataTypes.STRING(255), defaultValue: '' },
  role: { type: DataTypes.ENUM('admin', 'staff'), defaultValue: 'admin' },
  theme: { type: DataTypes.ENUM('dark', 'light'), defaultValue: 'dark' },
}, {
  hooks: {
    beforeCreate: async (user) => {
      if (user.password && !user.password.startsWith('$2a$') && !user.password.startsWith('$2b$')) {
        user.password = await bcrypt.hash(user.password, 12);
      }
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 12);
      }
    }
  }
});

User.prototype.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = User;
