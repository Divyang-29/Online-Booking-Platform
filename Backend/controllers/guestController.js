const Guest = require("../models/guestModel");

/* ADD GUEST INFO */
exports.addGuestInfo = (req, res) => {
  const { bookingId, guests } = req.body;

  if (!bookingId || !guests || guests.length === 0) {
    return res.status(400).json({ message: "Invalid guest data" });
  }

  let completed = 0;

  guests.forEach((guest) => {
    Guest.addGuest(bookingId, guest, (err) => {
      if (err) {
        console.error("MYSQL ERROR:", err);
        return res.status(500).json({ message: "Failed to save guest info" });
      }

      completed++;
      if (completed === guests.length) {
        res.status(201).json({
          message: "Guest information saved successfully"
        });
      }
    });
  });
};

/* GET GUEST INFO */
exports.getGuestInfo = (req, res) => {
  const bookingId = req.params.bookingId;

  Guest.getGuestsByBooking(bookingId, (err, guests) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch guest info" });
    }

    res.json(guests);
  });
};

/* UPDATE GUEST INFO */
exports.updateGuestInfo = (req, res) => {
  const guestId = req.params.id;

  Guest.updateGuest(guestId, req.body, (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to update guest info" });
    }

    res.json({ message: "Guest updated successfully" });
  });
};
