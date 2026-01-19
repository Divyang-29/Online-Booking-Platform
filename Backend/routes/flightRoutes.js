const express = require("express");
const router = express.Router();

const {
  searchFlights,
  createFlight,
  getFlightById,
} = require("../controllers/flightController");

router.get("/search", searchFlights);
router.post("/", createFlight);
router.get("/:id", getFlightById);

module.exports = router;
