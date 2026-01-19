const Passenger = require("../models/Passenger");

/* CREATE PASSENGER */
exports.createPassenger = (req, res) => {
  Passenger.createPassenger(req.body, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Passenger details save failed" });
    }

    res.status(201).json({
      message: "Passenger details saved",
      passengerId: result.insertId
    });
  });
};
