const db = require("../config/db");

exports.getAllTerms = (callback) => {
  db.query(
    "SELECT * FROM terms_conditions ORDER BY section_number ASC",
    callback
  );
};

exports.createTerm = (data, callback) => {
  db.query("INSERT INTO terms_conditions SET ?", data, callback);
};
