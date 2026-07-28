const { sequelize } = require('./config/database');
const User = require('./models/User');
const Customer = require('./models/Customer');
const Income = require('./models/Income');
const Expense = require('./models/Expense');
const { Invoice, InvoiceItem } = require('./models/Invoice');
const Salary = require('./models/Salary');
const Budget = require('./models/Budget');

const seedData = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected!');
    await sequelize.sync({ force: true });
    console.log('Database reset & synced!');

    // Create a default User — let the model hook handle hashing (no manual bcrypt)
    const user = await User.create({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'password123',
      company: 'SmartTech Solutions'
    });
    console.log('User created: admin@test.com / password123');

    // Create Customers
    const customers = await Customer.bulkCreate([
      { userId: user.id, name: 'Acme Corp', email: 'contact@acmecorp.com', phone: '9876543210', company: 'Acme Corp', address: '123 Tech Lane', city: 'Mumbai', totalBusiness: 150000 },
      { userId: user.id, name: 'Global Industries', email: 'info@globalind.com', phone: '9123456780', company: 'Global Industries', address: '45 Business Park', city: 'Delhi', totalBusiness: 220000 },
      { userId: user.id, name: 'Stark Enterprises', email: 'hello@stark.com', phone: '9000111222', company: 'Stark Enterprises', address: 'Tower A', city: 'Bangalore', totalBusiness: 75000 }
    ]);

    // Create Income
    await Income.bulkCreate([
      { userId: user.id, title: 'Website Development', amount: 80000, category: 'Service', date: new Date(), paymentMethod: 'Bank Transfer' },
      { userId: user.id, title: 'Monthly Retainer - Acme', amount: 25000, category: 'Consulting', date: new Date(Date.now() - 5*24*60*60*1000), paymentMethod: 'Card' },
      { userId: user.id, title: 'App Maintenance', amount: 15000, category: 'Freelance', date: new Date(Date.now() - 12*24*60*60*1000), paymentMethod: 'UPI' }
    ]);

    // Create Expenses (use gst instead of gstRate)
    await Expense.bulkCreate([
      { userId: user.id, title: 'AWS Cloud Hosting', amount: 5000, totalAmount: 5000, category: 'Software', date: new Date(), paymentMethod: 'Card' },
      { userId: user.id, title: 'Office Rent', amount: 25000, totalAmount: 25000, category: 'Rent', date: new Date(Date.now() - 2*24*60*60*1000), paymentMethod: 'Bank Transfer' },
      { userId: user.id, title: 'Marketing Ads', amount: 8000, gst: 18, totalAmount: 9440, category: 'Marketing', date: new Date(Date.now() - 8*24*60*60*1000), paymentMethod: 'UPI' }
    ]);

    // Create Invoice
    const invoice = await Invoice.create({
      userId: user.id, customerId: customers[0].id, invoiceNo: 'INV-2026-0001',
      issueDate: new Date(), dueDate: new Date(Date.now() + 30*24*60*60*1000),
      status: 'Sent', subtotal: 50000, gstTotal: 9000, total: 59000, terms: 'Payment due within 30 days'
    });
    await InvoiceItem.bulkCreate([
      { invoiceId: invoice.id, description: 'Software Development', quantity: 1, rate: 40000, gst: 18, amount: 47200 },
      { invoiceId: invoice.id, description: 'Consulting', quantity: 10, rate: 1000, gst: 18, amount: 11800 }
    ]);

    // Create Salary
    await Salary.bulkCreate([
      { userId: user.id, employeeName: 'John Doe', designation: 'Developer', basicSalary: 40000, allowances: 5000, deductions: 2000, netSalary: 43000, month: new Date().getMonth() + 1, year: new Date().getFullYear(), status: 'Paid' },
      { userId: user.id, employeeName: 'Jane Smith', designation: 'Designer', basicSalary: 35000, allowances: 4000, deductions: 1000, netSalary: 38000, month: new Date().getMonth() + 1, year: new Date().getFullYear(), status: 'Pending' }
    ]);

    // Create Budgets
    await Budget.bulkCreate([
      { userId: user.id, category: 'Software', amount: 10000, month: new Date().getMonth() + 1, year: new Date().getFullYear() },
      { userId: user.id, category: 'Rent', amount: 26000, month: new Date().getMonth() + 1, year: new Date().getFullYear() },
      { userId: user.id, category: 'Marketing', amount: 15000, month: new Date().getMonth() + 1, year: new Date().getFullYear() }
    ]);

    console.log('✅ Dummy data seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding data:', err);
    process.exit(1);
  }
};

seedData();
