const db = require("../config/db");

/* GET ALL FAQ */
exports.getAllFaqs = (callback) => {
  db.query(
    "SELECT * FROM faqs ORDER BY created_at DESC",
    callback
  );
};

/* CREATE FAQ */
exports.createFaq = (data, callback) => {
  db.query("INSERT INTO faqs SET ?", data, callback);
};
