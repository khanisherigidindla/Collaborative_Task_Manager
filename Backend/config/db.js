const { Sequelize } = require('sequelize');

// Database configuration - all values must be provided via environment variables
const DB_HOST = process.env.DB_HOST;
const DB_PORT = process.env.DB_PORT || 3306;
const DB_USER = process.env.DB_USER;
const DB_PASS = process.env.DB_PASS;
const DB_NAME = process.env.DB_NAME;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'mysql',
  logging: false,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('MySQL connected to', DB_NAME);
  } catch (err) {
    console.log('MySQL connection failed, continuing without DB. Error:', err.message);
  }
};

module.exports = { sequelize, Sequelize, connectDB };
