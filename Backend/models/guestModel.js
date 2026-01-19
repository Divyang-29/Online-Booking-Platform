const db = require("../config/db");

/* ADD GUEST (Passenger) */
exports.addGuest = (bookingId, guest, callback) => {
  const sql = `
    INSERT INTO booking_passengers
    (booking_id, first_name, last_name, passport_number, passport_expiry,
     no_expiry, seat_booked, baggage, checkout_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      bookingId,
      guest.firstName,
      guest.lastName,
      guest.passportNumber,
      guest.noExpiry || !guest.passportExpiry
        ? null
        : guest.passportExpiry,
      guest.noExpiry,
      guest.seatBooked,
      guest.baggage,
      guest.checkoutDate || null,
    ],
    callback
  );
};

/* GET GUESTS BY BOOKING */
exports.getGuestsByBooking = (bookingId, callback) => {
  db.query(
    "SELECT * FROM booking_passengers WHERE booking_id = ?",
    [bookingId],
    callback
  );
};

/* UPDATE GUEST */
exports.updateGuest = (guestId, guest, callback) => {
  const sql = `
    UPDATE booking_passengers
    SET first_name=?, last_name=?, passport_number=?, passport_expiry=?,
        no_expiry=?, seat_booked=?, baggage=?, checkout_date=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      guest.firstName,
      guest.lastName,
      guest.passportNumber,
      guest.noExpiry || !guest.passportExpiry
        ? null
        : guest.passportExpiry,
      guest.noExpiry,
      guest.seatBooked,
      guest.baggage,
      guest.checkoutDate || null,
      guestId,
    ],
    callback
  );
};
