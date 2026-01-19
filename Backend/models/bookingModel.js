const db = require("../config/db");

exports.createBooking = (booking, callback) => {
  const sql = "INSERT INTO bookings (phone, email) VALUES (?, ?)";
  db.query(sql, [booking.phone, booking.email], callback);
};

exports.addPassenger = (bookingId, passenger, callback) => {
  const sql = `
    INSERT INTO booking_passengers
    (booking_id, first_name, last_name, passport_number, passport_expiry, no_expiry, seat_booked, baggage)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    bookingId,
    passenger.firstName,
    passenger.lastName,
    passenger.passportNumber,
    passenger.passportExpiry || null,
    passenger.noExpiry,
    passenger.seatBooked,
    passenger.baggage
  ];

  db.query(sql, values, callback);
};

exports.getBookingById = (id, callback) => {
  db.query("SELECT * FROM bookings WHERE id = ?", [id], callback);
};

exports.getPassengersByBooking = (id, callback) => {
  db.query(
    "SELECT * FROM booking_passengers WHERE booking_id = ?",
    [id],
    callback
  );
};
