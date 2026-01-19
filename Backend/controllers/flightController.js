const Flight = require("../models/Flight");

/* SEARCH FLIGHTS */
exports.searchFlights = (req, res) => {
  Flight.searchFlights(req.query, (err, flights) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Flight search failed" });
    }
    res.json(flights);
  });
};

/* ADD FLIGHT */ 
exports.createFlight = (req, res) => {
  Flight.createFlight(req.body, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to add flight" });
    }

    res.status(201).json({
      message: "Flight added successfully",
      flightId: result.insertId,
    });
  });
};

/* GET FLIGHT BY ID */
exports.getFlightById = (req, res) => {
  const { id } = req.params;

  Flight.getFlightById(id, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to fetch flight" });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Flight not found" });
    }

    res.json(result[0]);
  });
};
