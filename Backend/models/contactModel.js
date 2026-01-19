const db = require("../config/db");

exports.createContact = (data, callback) => {
  const sql = `
    INSERT INTO contact_messages
    (first_name, last_name, phone, email, subject, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      data.first_name,
      data.last_name,
      data.phone,
      data.email,
      data.subject,
      data.message,
    ],
    callback
  );
};

exports.getAllMessages = (callback) => {
  db.query(
    "SELECT * FROM contact_messages ORDER BY created_at DESC",
    callback
  );
};

exports.getMessageById = (id, callback) => {
  db.query(
    "SELECT * FROM contact_messages WHERE id = ?",
    [id],
    callback
  );
};
