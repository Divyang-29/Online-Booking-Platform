const db = require("../config/db");

exports.getAllPolicies = (callback) => {
  db.query(
    "SELECT * FROM privacy_policies ORDER BY section_number ASC",
    callback
  );
};

exports.createPolicy = (data, callback) => {
  db.query("INSERT INTO privacy_policies SET ?", data, callback);
};
