const User = require('./User');
const Customer = require('./Customer');
const Income = require('./Income');
const Expense = require('./Expense');
const { Invoice, InvoiceItem } = require('./Invoice');
const Salary = require('./Salary');
const Budget = require('./Budget');

// Associations
User.hasMany(Customer, { foreignKey: 'userId', onDelete: 'CASCADE' });
Customer.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Income, { foreignKey: 'userId', onDelete: 'CASCADE' });
Income.belongsTo(User, { foreignKey: 'userId' });

Customer.hasMany(Income, { foreignKey: 'customerId', onDelete: 'SET NULL' });
Income.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

User.hasMany(Expense, { foreignKey: 'userId', onDelete: 'CASCADE' });
Expense.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Invoice, { foreignKey: 'userId', onDelete: 'CASCADE' });
Invoice.belongsTo(User, { foreignKey: 'userId' });

Customer.hasMany(Invoice, { foreignKey: 'customerId', onDelete: 'CASCADE' });
Invoice.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

Invoice.hasMany(InvoiceItem, { foreignKey: 'invoiceId', as: 'items', onDelete: 'CASCADE' });
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoiceId' });

User.hasMany(Salary, { foreignKey: 'userId', onDelete: 'CASCADE' });
Salary.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Budget, { foreignKey: 'userId', onDelete: 'CASCADE' });
Budget.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
  User,
  Customer,
  Income,
  Expense,
  Invoice,
  InvoiceItem,
  Salary,
  Budget,
};
