const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'smartfinance',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development'
      ? (msg, timing) => {
          // Only log slow queries (>500ms) to reduce console noise
          if (timing && timing > 500) {
            console.warn(`🐢 Slow Query (${timing}ms):`, msg);
          }
        }
      : false,
    benchmark: process.env.NODE_ENV === 'development',
    pool: {
      max: 25,
      min: 5,
      acquire: 60000,
      idle: 10000,
      evict: 30000,
    },
    retry: {
      max: 5,
      backoffBase: 1000,
      backoffExponent: 1.5,
    },
    define: {
      timestamps: true,
      underscored: false,
    },
    dialectOptions: {
      connectTimeout: 20000,
      // Enable multiple statements for batch operations
      multipleStatements: false,
      // Proper date handling
      dateStrings: true,
      typeCast: function (field, next) {
        if (field.type === 'DECIMAL' || field.type === 'NEWDECIMAL') {
          const val = field.string();
          return val === null ? null : parseFloat(val);
        }
        return next();
      },
    },
  }
);

// Connection health check
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to database:', error.message);
    return false;
  }
};

module.exports = { sequelize, testConnection };
