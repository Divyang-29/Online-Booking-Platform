const db = require("../config/db");

/* ================= SEARCH FLIGHTS ================= */
exports.searchFlights = (params, callback) => {
  let sql = "SELECT * FROM flights WHERE 1=1";
  let values = [];

  if (params.origin) {
    sql += " AND origin = ?";
    values.push(params.origin);
  }

  if (params.destination) {
    sql += " AND destination = ?";
    values.push(params.destination);
  }

  if (params.stops !== undefined) {
    sql += " AND stops = ?";
    values.push(params.stops);
  }

  if (params.minPrice) {
    sql += " AND price >= ?";
    values.push(params.minPrice);
  }

  if (params.maxPrice) {
    sql += " AND price <= ?";
    values.push(params.maxPrice);
  }

  sql += " ORDER BY price ASC";

  db.query(sql, values, callback);
};

/* ================= ADD FLIGHT ================= */
exports.createFlight = (data, callback) => {
  const sql = `
    INSERT INTO flights
    (airline, flight_number, origin, destination, departure_time, arrival_time, stops, duration, price, refundable)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.airline,
    data.flightNumber,
    data.origin,
    data.destination,
    data.departureTime,
    data.arrivalTime,
    data.stops,
    data.duration,
    data.price,
    data.refundable,
  ];

  db.query(sql, values, callback);
};

/* ================= GET FLIGHT BY ID ================= */
exports.getFlightById = (id, callback) => {
  const sql = "SELECT * FROM flights WHERE id = ?";
  db.query(sql, [id], callback);
};
