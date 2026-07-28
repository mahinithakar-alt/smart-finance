# SmartFinance — Complete Accounting & Financial Management Solution

SmartFinance is a powerful, modern, full-stack financial management platform designed for small businesses, freelancers, and enterprises in India. Built with modern web technologies, it features real-time financial tracking, automated GST invoice creation, PDF downloads, expense categorization with receipt uploads, salary/payroll management, budget planning, and comprehensive financial reports.

---

## ✨ Features

- 📊 **Smart Dashboard**: Real-time business metrics, income vs expense charts, expense category distribution, recent transactions.
- 👥 **Customer Management**: Detailed customer repository with total business tracking and quick actions.
- 📈 **Income & Earnings**: Track all revenue streams with payment method categorization and reference numbers.
- 📉 **Expense Tracker**: Record business expenses, calculate GST automatically, and upload receipt images.
- 🧾 **Professional Invoices**: Create itemized GST invoices and export print-ready PDF invoices using jsPDF.
- 💼 **Salary & Payroll**: Manage employee salaries, basic pay, allowances, deductions, and auto-convert paid salaries to expense entries.
- 👛 **Budget Limits**: Category-wise monthly budget caps with visual progress bars and over-budget warnings.
- 📑 **Financial Reports**: Monthly Profit & Loss statement, interactive Chart.js visualizations, and one-click CSV report export.
- ⚙️ **App Settings**: Theme customization, regional currency & date formatting, notification settings.
- 🔐 **Secure Auth**: JWT authentication with bcrypt password hashing and token interceptors.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Vanilla CSS with Design Tokens & Modern Dark Mode
- **Charts**: Chart.js + react-chartjs-2
- **PDF Generation**: jsPDF + jspdf-autotable
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js + Express.js
- **Database**: MySQL + Sequelize ORM (Connection Pool)
- **Auth**: JWT (JSON Web Tokens) + Bcrypt.js
- **FileUploads**: Multer
- **Error Handling**: Custom Async Error Handler Middleware

---

## 📁 Project Structure

```
smart-finance/
├── database/            # MySQL schema.sql & seed.sql
├── docs/                # Comprehensive documentation
├── public/              # Favicon & public web assets
├── server/              # Node/Express backend with Controllers
│   ├── config/          # Sequelize connection pool
│   ├── controllers/     # Modular business logic
│   ├── middleware/      # Auth & Error Handler
│   ├── models/          # Sequelize entities
│   ├── routes/          # Express API endpoints
│   └── server.js        # Express application entry
├── src/                 # React SPA frontend
│   ├── components/      # Sidebar, Navbar, Modal
│   ├── context/         # AuthContext
│   ├── pages/           # All application screens
│   └── index.css        # Premium CSS theme & animations
└── package.json         # Frontend configuration
```

---

## 🚀 Quick Run Guide

### 1. Database Setup
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### 2. Backend Start
```bash
cd server
npm install
npm run dev
```

### 3. Frontend Start
```bash
# In project root
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser!

---
