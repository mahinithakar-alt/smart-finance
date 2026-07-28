const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { sequelize } = require('./config/database');
const { errorHandler } = require('./middleware/errorHandler');
require('./models'); // load model associations

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Request logging in dev
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      // Only log slow requests (>200ms) or errors
      if (duration > 200 || res.statusCode >= 400) {
        console.log(`[${req.method}] ${req.url} → ${res.statusCode} (${duration}ms)`);
      }
    });
    next();
  });
}

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/customers', require('./routes/customers'));
app.use('/api/income', require('./routes/income'));
app.use('/api/expenses', require('./routes/expenses'));
app.use('/api/invoices', require('./routes/invoices'));
app.use('/api/salary', require('./routes/salary'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/budget', require('./routes/budget'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'SmartFinance API Running 🚀',
    database: 'MySQL',
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

// Global Error Handler Middleware (must be AFTER all routes)
app.use(errorHandler);

// Serve frontend static files in production if dist exists
const distPath = path.join(__dirname, '../dist');
if (require('fs').existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;

// Start Server after authenticating & syncing DB
sequelize.authenticate()
  .then(() => {
    console.log('✅ MySQL Database Connected Successfully!');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('✅ All Database Tables Synced!');
    app.listen(PORT, () => {
      console.log(`🚀 SmartFinance Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database connection error:', err.message);
    process.exit(1);
  });
