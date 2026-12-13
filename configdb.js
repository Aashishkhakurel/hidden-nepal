const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql'
  }
);

// Test connection
sequelize.authenticate()
  .then(() => console.log('Connected to MySQL via XAMPP'))
  .catch(err => console.error('Connection failed:', err));

module.exports = sequelize;
