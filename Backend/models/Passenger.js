const db = require("../config/db");

/* CREATE PASSENGER */
exports.createPassenger = (data, callback) => {
  const sql = `
    INSERT INTO passengers
    (flight_id, phone, email, passenger_type, first_name, last_name,
     seat_number, seat_class, passport_number, passport_expiry,
     checked_baggage, no_expiration)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.flight_id,
    data.phone,
    data.email,
    data.passenger_type,
    data.first_name,
    data.last_name,
    data.seat_number,
    data.seat_class,
    data.passport_number,
    data.passport_expiry,
    data.checked_baggage,
    data.no_expiration
  ];

  db.query(sql, values, callback);
};
