const db = require("../config/db");

/* GET ALL STAFF */
exports.getAllStaff = (callback) => {
  db.query(
    "SELECT * FROM staff ORDER BY created_at DESC",
    callback
  );
};

/* CREATE STAFF */
exports.createStaff = (data, callback) => {
  db.query("INSERT INTO staff SET ?", data, callback);
};
