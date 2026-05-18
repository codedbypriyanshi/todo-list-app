/**
 * MySQL database connection pool
 * Uses mysql2 with promise support for async/await
 */
const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool (reuses connections for better performance)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'todo_db',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
