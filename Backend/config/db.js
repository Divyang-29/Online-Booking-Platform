const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",          // 👈 or root
  password: "root123",   // 👈 your MySQL password
  database: "travel_booking",
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = db;
