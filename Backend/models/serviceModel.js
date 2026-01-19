const db = require("../config/db");

/* GET ALL SERVICES */
exports.getAllServices = (callback) => {
  db.query(
    "SELECT id, title, description, image_url, rate_per_hour FROM services",
    callback
  );
};

/* GET SERVICE BY ID */
exports.getServiceById = (id, callback) => {
  db.query(
    "SELECT * FROM services WHERE id = ?",
    [id],
    callback
  );
};

/* CREATE SERVICE */
exports.createService = (data, callback) => {
  const sql = `
    INSERT INTO services (title, description, image_url, rate_per_hour)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      data.title,
      data.description,
      data.image_url,
      data.rate_per_hour
    ],
    callback
  );
};
