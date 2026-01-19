const db = require("../config/db");

exports.getAllTestimonials = (callback) => {
  db.query(
    "SELECT * FROM testimonials ORDER BY created_at DESC",
    callback
  );
};

exports.createTestimonial = (data, callback) => {
  const sql = "INSERT INTO testimonials SET ?";
  db.query(sql, data, callback);
};
