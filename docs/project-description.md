# Smart Finance — Complete Project Documentation 📖

Welcome to the **Smart Finance** project! This document provides a complete, easy-to-understand breakdown of the entire application. Whether you are a beginner looking to understand how the project is built or a developer exploring the codebase, this guide covers everything you need to know.

---

## 🌟 1. Project Explanation

**Smart Finance** is a modern, full-stack web application built to help freelancers, small business owners, and individuals manage their money effectively. 

Instead of using messy spreadsheets, this application gives you a beautiful, centralized dashboard to:
- Track all the money coming in (Income) and going out (Expenses).
- Generate professional PDF invoices to send to clients.
- Set monthly limits (Budgets) so you don't overspend.
- Manage employee salaries and keep a mini-database of your clients (Customers).

The project is built with a **Frontend** (what the user sees, built in React) and a **Backend** (the server that processes and stores data, built in Node.js and MySQL). It features a sleek dark-themed interface, secure login/registration, and interactive charts.

---

## 💻 2. Tools & Technologies Used

This project uses the modern "PERN/MERN" stack ecosystem (with MySQL instead of Postgres/Mongo). Here is exactly what powers the application:

### Frontend (User Interface)
* **React.js:** A popular JavaScript library for building user interfaces. It allows us to build reusable components (like buttons, modals, and tables).
* **Vite:** A super-fast build tool. It acts as the server while you are developing the frontend and bundles the code when it's ready for production.
* **React Router (react-router-dom):** Handles navigation. It allows the user to switch between pages (like from Dashboard to Settings) without the browser needing to refresh.
* **Axios:** A tool used to make "HTTP requests". It is the bridge the frontend uses to talk to the backend server to fetch or save data.
* **Chart.js & react-chartjs-2:** Used to draw the beautiful interactive graphs and pie charts on the Dashboard and Reports pages.
* **Lucide React:** Provides all the beautiful, scalable SVG icons used throughout the app.

### Backend (Server & Database)
* **Node.js:** A JavaScript runtime that lets us run JavaScript on the server (outside the browser).
* **Express.js:** A framework for Node.js that makes it very easy to create APIs (the URLs the frontend talks to) and handle requests.
* **MySQL:** A relational database management system. It stores all the data (users, expenses, invoices) in structured tables.
* **Sequelize (ORM):** An "Object-Relational Mapper". Instead of writing complex raw SQL queries, Sequelize lets us interact with the database using simple JavaScript objects and functions.
* **JSON Web Tokens (jsonwebtoken):** Used for secure authentication. When a user logs in, they get a "token" (a digital key) that proves who they are for future requests.
* **Bcrypt.js:** Used to encrypt (hash) passwords before saving them in the database, ensuring that even if the database is exposed, passwords remain safe.

---

## 📁 3. File & Folder Structure

Understanding the folders is key to understanding the project. The app is split into two main halves: `src/` (Frontend) and `server/` (Backend).

```text
smart-finance/
│
├── docs/                       # Project documentation files (like this one!)
├── public/                     # Static assets that don't need processing (e.g., favicon)
│
├── server/                     # ⚙️ THE BACKEND (Node.js/Express)
│   ├── config/
│   │   └── database.js         # Connects the server to the MySQL database.
│   ├── controllers/            # The "Brain" of the backend. Contains the logic for what happens when an API is called (e.g., calculating totals, creating a new expense).
│   ├── middleware/             # Functions that run *before* the controller (e.g., checking if the user is logged in, catching errors).
│   ├── models/                 # Defines the structure of the database tables (e.g., User, Expense, Invoice).
│   ├── routes/                 # Maps URLs (like /api/expenses) to the correct controller function.
│   ├── utils/                  # Helper scripts (like auto-generating dummy data for new users).
│   ├── server.js               # The main entry point that starts the Express server.
│   └── seed.js                 # A script you can run to wipe the database and insert test data.
│
├── src/                        # 🎨 THE FRONTEND (React)
│   ├── assets/                 # Images, logos, and global CSS files.
│   ├── components/             # Reusable UI building blocks (e.g., Navbar, Sidebar, Modals).
│   ├── context/
│   │   └── AuthContext.jsx     # Manages the user's login state globally across the entire app.
│   ├── pages/                  # The actual screens the user navigates to (Dashboard, Budget, etc.).
│   ├── App.jsx                 # The main React component that sets up routing and the layout.
│   ├── index.css               # Global styles and variables (colors, fonts).
│   └── main.jsx                # The entry point that mounts the React app to the HTML page.
│
├── .env                        # (Hidden) Stores secret keys and database passwords.
├── package.json                # Lists all the dependencies and scripts needed to run the frontend.
└── vite.config.js              # Configuration for the Vite bundler (includes the proxy to the backend).
```

---

## 📄 4. Detailed Page Explanation

Here is a breakdown of every single page you can visit in the app, what it does, and why it exists.

### 1. Landing Page (`/`)
* **What it is:** The very first screen a visitor sees before logging in.
* **Purpose:** To welcome the user, explain what Smart Finance does, and provide buttons to "Sign In" or "Create Account". It acts as the marketing page.

### 2. Login & Register Pages (`/login`, `/register`)
* **What it is:** The security gates of the application.
* **Purpose:** Allows new users to create an account and returning users to log in securely. It collects basic info (Name, Email, Password, Company Name) and uses the backend to verify credentials.

### 3. Dashboard (`/dashboard`)
* **What it is:** The main control center of the app.
* **Purpose:** To give the user a quick, high-level summary of their financial health as soon as they log in. 
* **Key Features:** It displays total profit, total income, and total expenses. It also features interactive charts (like an Income vs. Expense line chart and an Expense Category donut chart) so users can visualize their money.

### 4. Income Page (`/income`)
* **What it is:** A digital ledger for money coming in.
* **Purpose:** Allows users to log all their revenue (like a salary, a freelance payment, or an investment return). 
* **Key Features:** Users can add, edit, or delete income records. It displays all transactions in a clean table.

### 5. Expenses Page (`/expenses`)
* **What it is:** A digital ledger for money going out.
* **Purpose:** Allows users to track where they are spending their money (e.g., Office Rent, Software Subscriptions, Food). Tracking this accurately is what makes the Dashboard charts useful.

### 6. Budget Page (`/budget`)
* **What it is:** A financial planning and limitation tool.
* **Purpose:** Helps users set monthly spending limits for specific categories (e.g., setting a $500 limit for "Marketing"). 
* **Key Features:** It compares the limits you set against your actual recorded expenses. It displays visual progress bars that turn red if you accidentally overspend your budget!

### 7. Invoices Page (`/invoices`)
* **What it is:** A billing generator.
* **Purpose:** Used by freelancers and businesses to request money from their clients. 
* **Key Features:** You can create professional invoices, add line items (like "Web Design - 10 hours"), calculate taxes (GST), and track if the invoice is "Draft", "Sent", or "Paid".

### 8. Customers Page (`/customers`)
* **What it is:** A mini Customer Relationship Manager (CRM).
* **Purpose:** Keeps track of the people or businesses that pay you. 
* **Key Features:** Stores client names, emails, and phone numbers. When you create an Invoice on the Invoices page, you select the client from this customer database.

### 9. Salary Page (`/salary`)
* **What it is:** A payroll tracking tool.
* **Purpose:** If the user is a small business owner with employees, they can use this page to record the salaries they pay out. It tracks basic pay, allowances, and deductions.

### 10. Reports Page (`/reports`)
* **What it is:** An analytical deep-dive into the user's data.
* **Purpose:** Provides more detailed graphs and financial breakdowns than the Dashboard. It helps the user analyze trends over longer periods of time.

### 11. Profile & Settings (`/profile`, `/settings`)
* **What it is:** The user preference center.
* **Purpose:** Allows the user to update their personal details, change their password, update their company name, and customize the app (like switching between Light and Dark mode).

---
*This documentation is meant to grow with the project. If new pages or technologies are added, this file should be updated to reflect the new architecture!*
