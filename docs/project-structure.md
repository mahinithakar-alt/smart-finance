# Project Structure 📂

Understanding the structure of the **Smart Finance** repository is crucial for navigating the code, making changes, or debugging. 

This project uses a standard **Monorepo-style structure** separating the React Frontend and the Node.js Backend.

---

## Top-Level Directory
```text
smart-finance/
│
├── server/                 # ⚙️ Backend Node.js Application
├── src/                    # 🎨 Frontend React Application
├── public/                 # 🌐 Static Frontend Assets
├── docs/                   # 📚 Project Documentation
│
├── package.json            # Frontend Dependencies & Scripts
├── vite.config.js          # Vite Bundler Configuration
├── index.html              # Main HTML Entry Point
└── README.md               # Project Overview
```

---

## 1. Frontend Structure (`/src`)
The `src` folder contains everything related to the user interface, styling, and client-side logic.

```text
src/
├── assets/             # Images, SVGs, and other static files imported in JS.
├── components/         # Reusable UI components (Buttons, Modals, CustomSelect, etc.)
│
├── context/            # React Contexts for global state management
│   └── AuthContext.jsx # Handles user login state and the global API Axios instance.
│
├── pages/              # Main application views (Each file represents a unique route).
│   ├── Dashboard.jsx   # Main overview with charts
│   ├── Invoices.jsx    # Invoice management
│   ├── Login.jsx       # Authentication page
│   └── ...
│
├── index.css           # Global CSS file containing base styles and structural CSS.
├── theme.css           # Contains all CSS variables for Light and Dark modes.
├── App.jsx             # The root React component containing the Router setup.
└── main.jsx            # The entry point that attaches React to the DOM.
```

---

## 2. Backend Structure (`/server`)
The `server` folder is a completely independent Node.js application that handles the database and APIs.

```text
server/
├── config/
│   └── database.js     # Sequelize MySQL connection setup
│
├── controllers/        # Business logic for each API route
│   ├── authController.js    # Login, Register, Profile
│   ├── invoiceController.js # Invoice creation, fetching, updating
│   └── ...
│
├── middleware/         
│   └── auth.js         # JWT Token verification to protect private routes
│
├── models/             # Sequelize Database Schemas (Tables)
│   ├── User.js         # User table schema
│   ├── Invoice.js      # Invoice table schema
│   ├── index.js        # Defines all foreign-key relationships and exports models
│   └── ...
│
├── routes/             # API URL Route definitions mapping to Controllers
│   ├── auth.js         # /api/auth routes
│   └── ...
│
├── .env                # Environment variables (Database passwords, JWT secrets)
├── package.json        # Backend Dependencies
├── seed.js             # Script to populate the database with dummy data
└── server.js           # The main entry point that starts the Express server
```

---

## 3. Key Concepts to Understand

- **Styling Architecture:** The project uses pure Vanilla CSS. `theme.css` manages color palettes via CSS variables (`var(--bg-primary)`), while `index.css` handles layouts and component structures.
- **Routing:** React Router DOM is used in `App.jsx` to switch between pages without reloading the browser.
- **API Communication:** The frontend communicates with the backend using `axios`. This is configured in `src/context/AuthContext.jsx`, which automatically attaches the user's JWT token to every request for security.
- **Database ORM:** The backend uses `Sequelize` to interact with MySQL. This means no raw SQL queries are written; instead, javascript objects are used to define and query data.
