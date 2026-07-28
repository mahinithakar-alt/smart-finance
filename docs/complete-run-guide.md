# Complete Run Guide 🚀

Welcome to the **Smart Finance** application! This guide will walk you through the exact steps needed to run the project on your local machine after you have successfully installed all tools and completed the setup process.

---

## 1. Prerequisites (Checklist)
Before running the application, make sure you have:
- [x] Started your **MySQL Database** (via XAMPP, WAMP, or standalone MySQL).
- [x] Verified that your `.env` file inside the `server/` folder has the correct database credentials.
- [x] Run `npm install` in both the root folder and the `server/` folder.

---

## 2. Running the Backend Server
The backend is powered by Node.js and Express. It handles database connections, authentication, and all the APIs.

1. Open a new terminal window.
2. Navigate into the `server` folder:
   ```bash
   cd server
   ```
3. Start the backend development server:
   ```bash
   npm run dev
   ```
4. **Success Check:** You should see messages in the terminal confirming that the server is running on port 5000 and that the database has successfully synced.

---

## 3. Running the Frontend Application
The frontend is powered by React and Vite. It is extremely fast and provides the user interface for the application.

1. Open a **second, separate terminal window** (do not close the backend terminal).
2. Ensure you are in the root directory of the project (`smart-finance`).
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. **Success Check:** The terminal will output a local URL, typically `http://localhost:5173/`. 

---

## 4. Accessing the Application
- Open your favorite web browser (Chrome, Edge, Firefox, etc.).
- Type `http://localhost:5173/` into the address bar and hit Enter.
- You will be greeted by the stunning Landing Page!

### Logging In
If you have seeded the database (as explained in the Setup Guide), you can log in using the administrator credentials. Otherwise, simply click "Register" on the login page to create a brand new account!

## Troubleshooting Common Run Errors
- **Error: `connect ECONNREFUSED`** 
  - *Why:* Your backend cannot connect to the MySQL database.
  - *Fix:* Ensure XAMPP/MySQL is running and your `.env` password is correct.
- **Error: `Port 5000 is already in use`**
  - *Why:* Another application is using the backend port.
  - *Fix:* Find and close the application using port 5000, or change the `PORT` variable in the `server/.env` file.
- **Frontend shows "Network Error" when logging in**
  - *Why:* The frontend cannot reach the backend.
  - *Fix:* Ensure your backend terminal is actually running and hasn't crashed.

Enjoy using Smart Finance!
