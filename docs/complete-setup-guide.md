# Complete Setup Guide 🛠️

This guide explains how to properly set up the **Smart Finance** project on a brand new machine from scratch. Follow these steps sequentially to ensure a bug-free installation.

---

## Step 1: Install Required Tools
Before doing anything, you must install the prerequisite software. If you haven't done this yet, please read the **[Tools Setup Guide](./tools-setup-guide.md)** first.

You will need:
1. Node.js
2. Git
3. XAMPP (or standard MySQL Server)
4. VS Code

---

## Step 2: Clone the Project
1. Open your terminal or command prompt.
2. Navigate to the folder where you want to store the project (e.g., your Desktop).
3. Clone the repository (if downloading from GitHub):
   ```bash
   git clone <repository_url>
   ```
   *(If you received the project as a ZIP file, simply extract it to your preferred folder).*

---

## Step 3: Install Frontend Dependencies
The frontend relies on various packages (like React, Chart.js, Lucide Icons). 

1. Open a terminal inside the root `smart-finance` directory.
2. Run the install command:
   ```bash
   npm install
   ```
   *This will read the `package.json` file and download all required frontend libraries into a `node_modules` folder.*

---

## Step 4: Install Backend Dependencies
The backend is treated as a separate project, so it has its own dependencies.

1. In your terminal, navigate into the server folder:
   ```bash
   cd server
   ```
2. Run the install command:
   ```bash
   npm install
   ```

---

## Step 5: Database Creation
1. Open **XAMPP Control Panel** and Start the **MySQL** module.
2. Open your web browser and go to `http://localhost/phpmyadmin`.
3. Click on **New** in the left sidebar.
4. Create a new database named exactly: `smartfinance`
5. Click **Create**. (You do not need to create any tables, the application will do this automatically!).

---

## Step 6: Configure Environment Variables
The backend needs to securely know how to access your new database.

1. In VS Code, navigate to the `server/` folder.
2. Locate the file named `.env.example`.
3. Rename this file to `.env` (remove `.example`).
4. Open the `.env` file and ensure the details match your local MySQL server. For XAMPP, it typically looks like this:
   ```env
   PORT=5000
   NODE_ENV=development
   
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=         # Leave blank if XAMPP has no password
   DB_NAME=smartfinance
   
   JWT_SECRET=your_super_secret_jwt_key_change_this
   ```

---

## Step 7: Seeding the Database (Optional but Recommended)
If you want to fill your application with beautiful, realistic dummy data (Invoices, Customers, Charts) so you don't have an empty dashboard on first launch:

1. Open a terminal inside the `server/` folder.
2. Run the seeding script:
   ```bash
   node seed.js
   ```
3. The script will automatically create the tables in your database and populate them with data!

---

🎉 **You are completely set up!** 
Proceed to the **[Complete Run Guide](./complete-run-guide.md)** to learn how to start the servers and view the application!
