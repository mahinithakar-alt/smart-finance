# Smart Finance — Abstract Report

---

## Project Title
**Smart Finance: A Web-Based Accounting and Finance Management System**

---

## Abstract

Managing finances is one of the biggest challenges faced by freelancers, small business owners, and individuals in today's fast-paced economy. Most people still rely on manual methods like paper registers, Excel spreadsheets, or disconnected tools to track their income, expenses, invoices, and budgets. These traditional methods are time-consuming, error-prone, and make it nearly impossible to get a clear picture of one's financial health at a glance.

**Smart Finance** is a modern, web-based accounting and finance management system developed to solve this problem. It provides a single, centralized platform where users can manage all their financial activities — from recording daily income and expenses to generating professional invoices, planning monthly budgets, and tracking employee salaries — all through an intuitive, visually appealing interface.

The system is developed using a full-stack JavaScript architecture. The frontend is built with **React.js** (powered by **Vite** for fast development) and provides a responsive, dark-themed user interface with interactive data visualizations using **Chart.js**. The backend is built with **Node.js** and **Express.js**, following the **RESTful API** design pattern to ensure clean, scalable, and maintainable code. All data is stored in a **MySQL** relational database, accessed through the **Sequelize ORM** which simplifies database operations. User authentication is implemented using **JSON Web Tokens (JWT)** for session management and **bcrypt.js** for secure password encryption.

The application consists of the following key modules:

1. **Authentication Module** — Secure user registration and login with encrypted passwords and token-based session management.
2. **Dashboard Module** — A centralized overview displaying total income, total expenses, net profit, pending invoices, and interactive charts showing 6-month financial trends.
3. **Income Management Module** — Allows users to record, categorize, edit, and delete all sources of revenue with search and pagination support.
4. **Expense Management Module** — Tracks all outgoing payments with automatic GST calculation, receipt uploads, and category-based filtering.
5. **Invoice Management Module** — Enables users to create professional, itemized invoices with tax calculations, assign them to customers, and track payment statuses (Draft, Sent, Paid, Overdue).
6. **Customer Management Module** — A mini-CRM for storing client information (name, email, phone, company, GSTIN) which integrates directly with the invoicing module.
7. **Budget Planning Module** — Lets users set monthly spending limits per category and visually compares planned vs. actual spending with progress indicators.
8. **Salary Management Module** — A payroll tracker for managing employee compensation including basic salary, allowances, deductions, and payment status.
9. **Reports Module** — Provides detailed analytical charts and financial summaries for informed decision-making.
10. **Settings Module** — User profile management, theme customization (Light/Dark mode), and application preferences.

The system follows the **MVC (Model-View-Controller)** architectural pattern. The frontend React components serve as the View, Express route handlers and controllers manage the business logic (Controller), and Sequelize models define the database schema (Model). This separation of concerns makes the codebase highly organized, testable, and easy to extend.

The project demonstrates the practical application of modern web development concepts including component-based UI architecture, RESTful API design, ORM-based database management, token-based authentication, asynchronous programming, and responsive design — making it suitable as both a real-world tool and an academic learning project.

---

## Keywords
Financial Management, Web Application, React.js, Node.js, Express.js, MySQL, Sequelize ORM, JWT Authentication, REST API, MVC Architecture, Dashboard Analytics, Invoice Generation, Budget Planning, Full-Stack Development

---
