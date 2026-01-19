// models/blogModel.js
const db = require("../config/db");

exports.createBlog = (data, callback) => {
  const sql = "INSERT INTO blogs SET ?";
  db.query(sql, data, callback);
};

exports.getAllBlogs = (callback) => {
  db.query("SELECT * FROM blogs ORDER BY created_at DESC", callback);
};

exports.getBlogById = (id, callback) => {
  db.query("SELECT * FROM blogs WHERE id = ?", [id], callback);
};
