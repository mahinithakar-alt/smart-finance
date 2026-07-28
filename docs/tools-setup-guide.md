# Tools Setup Guide ⚙️

To develop, run, and modify the **Smart Finance** application, your computer needs a few essential tools. This guide is tailored for beginners to get their environment ready for modern web development.

---

## 1. Node.js & npm (Required)
Node.js is a runtime environment that allows you to run Javascript outside of a web browser. `npm` (Node Package Manager) is included with Node.js and is used to download project dependencies.

**How to Install:**
1. Visit the official website: [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS (Long Term Support)** version for your operating system (Windows/Mac).
3. Run the installer and click "Next" through the standard setup prompts. Leave all default options checked.
4. **Verification:** Open a terminal (Command Prompt) and type:
   ```bash
   node -v
   npm -v
   ```
   *If it prints out version numbers, you successfully installed Node.js!*

---

## 2. XAMPP (Required for Database)
XAMPP provides a local MySQL database server, which is required to store the data (users, invoices, expenses) for the Smart Finance application.

**How to Install:**
1. Visit the official website: [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. Download the installer for your operating system.
3. Run the installer. You can uncheck "Tomcat", "FileZilla", and "Mercury Mail" if you wish, but ensure **MySQL** and **phpMyAdmin** are checked.
4. **How to Use:** Open the XAMPP Control Panel and click the **Start** button next to the MySQL module. 
5. To view your database visually, click the **Admin** button next to MySQL, which will open `phpMyAdmin` in your browser.

---

## 3. Visual Studio Code (Required for Code Editing)
Visual Studio Code (VS Code) is the industry-standard code editor. 

**How to Install:**
1. Visit the official website: [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Download and install the application.
3. **Recommended Extensions:** Once installed, open the Extensions tab on the left sidebar and search for:
   - **Prettier - Code formatter:** Automatically formats your code to look clean.
   - **ES7+ React/Redux/React-Native snippets:** Helps write React code faster.

---

## 4. Git (Highly Recommended)
Git is a version control system used to track changes in your code and download projects from GitHub.

**How to Install:**
1. Visit the official website: [https://git-scm.com/](https://git-scm.com/)
2. Download and run the installer. The default settings are perfectly fine for beginners.
3. **Verification:** Open a terminal and type:
   ```bash
   git --version
   ```

---
**Once all tools are installed, you are ready to proceed to the [Complete Setup Guide](./complete-setup-guide.md)!**
