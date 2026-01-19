const db = require("../config/db");

/* ================= GET ALL HOTELS ================= */
exports.getAllHotels = (callback) => {
  const sql = `
    SELECT
      id,
      name,
      city,
      country,
      description,
      image,
      price,
      rating,
      total_reviews,
      capacity,
      room_size,
      room_view,
      created_at
    FROM hotels
    ORDER BY created_at DESC
  `;

  db.query(sql, callback);
};

/* ================= GET HOTEL BY ID ================= */
exports.getHotelById = (id, callback) => {
  const sql = `
    SELECT
      id,
      name,
      city,
      country,
      description,
      image,
      price,
      rating,
      total_reviews,
      capacity,
      room_size,
      room_view,
      created_at
    FROM hotels
    WHERE id = ?
  `;

  db.query(sql, [id], callback);
};

/* ================= ADD HOTEL (ADMIN) ================= */
exports.createHotel = (data, callback) => {
  const sql = `
    INSERT INTO hotels
    (name, city, country, description, image, price, rating, total_reviews, capacity, room_size, room_view)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.name,
    data.city,
    data.country,
    data.description,
    data.image,
    data.price,
    data.rating || 0,
    data.total_reviews || 0,
    data.capacity || 2,
    data.room_size,
    data.room_view
  ];

  db.query(sql, values, callback);
};
