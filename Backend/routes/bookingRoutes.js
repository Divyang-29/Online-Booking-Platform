const express = require("express");
const router = express.Router();
const {
  createBooking,
  getBookingDetails
} = require("../controllers/bookingController");

router.post("/", createBooking);
router.get("/:id", getBookingDetails);

module.exports = router;
