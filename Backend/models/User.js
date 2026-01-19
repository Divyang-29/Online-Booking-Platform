const db = require("../config/db");

/* FIND USER BY EMAIL */
exports.findByEmail = (email, callback) => {
  db.query("SELECT * FROM users WHERE email = ?", [email], callback);
};

/* CREATE USER */
exports.createUser = (data, callback) => {
  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [data.name, data.email, data.password, data.role],
    callback
  );
};

/* FIND USER BY ID */
exports.findById = (id, callback) => {
  db.query(
    "SELECT id, name, email, role FROM users WHERE id = ?",
    [id],
    callback
  );
};
