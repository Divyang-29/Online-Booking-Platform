const Booking = require("../models/bookingModel");

exports.createBooking = async (req, res) => {
  const { contact, passengers } = req.body;

  if (!contact || !passengers || passengers.length === 0) {
    return res.status(400).json({ message: "Invalid booking data" });
  }

  Booking.createBooking(contact, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Booking creation failed" });
    }

    const bookingId = result.insertId;

    let completed = 0;

    passengers.forEach((p) => {
      Booking.addPassenger(bookingId, p, (err) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Passenger insert failed" });
        }

        completed++;
        if (completed === passengers.length) {
          res.status(201).json({
            message: "Booking created successfully",
            bookingId
          });
        }
      });
    });
  });
};

exports.getBookingDetails = (req, res) => {
  const bookingId = req.params.id;

  Booking.getBookingById(bookingId, (err, booking) => {
    if (err || booking.length === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    Booking.getPassengersByBooking(bookingId, (err, passengers) => {
      if (err) {
        return res.status(500).json({ message: "Failed to load passengers" });
      }

      res.json({
        booking: booking[0],
        passengers
      });
    });
  });
};
