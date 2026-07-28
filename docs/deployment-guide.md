# Smart Finance — How to Deploy Live 🚀

This guide explains how to make your Smart Finance project live on the internet so anyone can access it. We'll cover **free** and **paid** options.

---

## 🔰 Before You Start

Your project has **2 parts** that need to be deployed:

| Part | What It Is | Folder | Needs |
|------|-----------|--------|-------|
| **Frontend** | React app (what users see) | `src/` → builds to `dist/` | Static file hosting |
| **Backend** | Node.js API + MySQL database | `server/` | Server hosting + MySQL database |

---

## Option 1: Deploy on Render (FREE — Recommended for Beginners) ✅

**Render** is a free cloud platform that can host both your backend and frontend.

### Step 1: Push Your Code to GitHub

First, your project must be on GitHub.

```bash
# Open terminal in your project folder (d:\Desktop\smart-finance)
git init
git add .
git commit -m "Initial commit - Smart Finance"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smart-finance.git
git push -u origin main
```

### Step 2: Get a Free MySQL Database

Render doesn't offer free MySQL, so use **Aiven** or **TiDB Cloud** for a free MySQL database:

**Option A — TiDB Cloud (Recommended, Free 5GB):**
1. Go to https://tidbcloud.com
2. Sign up for free
3. Create a **Serverless** cluster
4. Note down your: `Host`, `Port`, `Username`, `Password`, `Database Name`

**Option B — Aiven (Free 1GB):**
1. Go to https://aiven.io
2. Sign up → Create a free MySQL service
3. Note down connection details

### Step 3: Deploy the Backend on Render

1. Go to https://render.com → Sign up with GitHub
2. Click **"New +"** → Select **"Web Service"**
3. Connect your GitHub repo (`smart-finance`)
4. Configure:
   - **Name:** `smart-finance-api`
   - **Root Directory:** `server`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Add **Environment Variables** (click "Advanced" → "Add Environment Variable"):
   ```
   PORT=5000
   NODE_ENV=production
   DB_HOST=your_tidb_host
   DB_PORT=4000
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=smartfinance
   JWT_SECRET=your_super_secret_key_make_this_long_and_random
   ```
6. Click **"Create Web Service"**
7. Wait for it to deploy — you'll get a URL like: `https://smart-finance-api.onrender.com`

### Step 4: Deploy the Frontend on Render

1. On Render, click **"New +"** → Select **"Static Site"**
2. Connect the same GitHub repo
3. Configure:
   - **Name:** `smart-finance-app`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add **Environment Variable:**
   ```
   VITE_API_URL=https://smart-finance-api.onrender.com
   ```
5. Add a **Redirect/Rewrite Rule** (for React Router):
   - Source: `/*`
   - Destination: `/index.html`
   - Action: `Rewrite`
6. Click **"Create Static Site"**

### Step 5: Update Frontend API Base URL

Before deploying, update your `vite.config.js` to handle production:

```js
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000'  // Only works in development
    }
  }
});
```

And update `AuthContext.jsx` to use the correct API URL in production:

```js
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : '/api'
});
```

---

## Option 2: Deploy on Railway (Easy, Free Trial)

**Railway** can host everything in one place (backend + database).

1. Go to https://railway.app → Sign up with GitHub
2. Click **"New Project"** → **"Deploy from GitHub Repo"**
3. Select your `smart-finance` repo
4. Railway will auto-detect Node.js
5. Add a **MySQL plugin** (click "New" → "Database" → "MySQL")
6. Railway auto-fills the database environment variables
7. Add your other env vars (`JWT_SECRET`, `NODE_ENV=production`)
8. Deploy!

---

## Option 3: Deploy on Vercel (Frontend) + Render (Backend)

This is a popular combination:
- **Vercel** (https://vercel.com) — Best for React frontends (free)
- **Render** (https://render.com) — For the Node.js backend (free)

### Frontend on Vercel:
1. Go to https://vercel.com → Sign up with GitHub
2. Import your repo
3. Set **Root Directory** to `.` (the project root)
4. Set **Framework Preset** to `Vite`
5. Add env variable: `VITE_API_URL=https://your-backend-url.onrender.com`
6. Deploy!

### Backend on Render:
Follow Step 3 from Option 1 above.

---

## 🛠️ Quick Reference: Common Commands

```bash
# ❌ WRONG commands (these won't work)
cd backend          # folder is called "server", not "backend"
node.js             # the command is "node", not "node.js"

# ✅ CORRECT commands
cd server           # go to backend folder
node server.js      # start the server
npm run dev         # start development server
npm run build       # build frontend for production
npm install         # install dependencies
```

---

## 📋 Deployment Checklist

Before going live, make sure:

- [ ] Your code is pushed to GitHub
- [ ] You have a cloud MySQL database (TiDB/Aiven/PlanetScale)
- [ ] Environment variables are set on the hosting platform
- [ ] `JWT_SECRET` is a strong, random string (not the default)
- [ ] `DB_PASSWORD` is your cloud database password (not empty)
- [ ] Frontend API URL points to your deployed backend URL
- [ ] You've tested the live site (register, login, create data)

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot find path backend" | The folder is called `server`, not `backend`. Use `cd server` |
| "node.js is not recognized" | The command is `node`, not `node.js`. Use `node server.js` |
| API not connecting after deploy | Make sure `VITE_API_URL` env variable is set correctly |
| Database connection error | Check your cloud DB host, port, username, and password |
| Site shows blank page | Add the rewrite rule `/* → /index.html` on your hosting |

---

*Your project is ready to go live! Start with **Option 1 (Render)** — it's the easiest for beginners.* 🎉
