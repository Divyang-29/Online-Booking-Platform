const db = require("../config/db");

exports.createDestination = (data, callback) => {
  const {
    title,
    city,
    country,
    image,
    price_per_guest,
    number_of_locations
  } = data;

  const sql = `
    INSERT INTO destinations
    (title, city, country, image, price_per_guest, number_of_locations)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      city,
      country,
      image,
      price_per_guest,
      number_of_locations
    ],
    callback
  );
};

exports.getAllDestinations = (callback) => {
  db.query(
    "SELECT * FROM destinations ORDER BY created_at DESC",
    callback
  );
};

exports.getDestinationById = (id, callback) => {
  db.query(
    "SELECT * FROM destinations WHERE id = ?",
    [id],
    callback
  );
};
