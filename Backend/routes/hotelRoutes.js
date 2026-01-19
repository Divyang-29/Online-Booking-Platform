const express = require("express");
const router = express.Router();

const {
  getHotels,
  getHotelDetails,
  addHotel,
} = require("../controllers/hotelController");

const { protect, adminOnly } = require("../middlewares/authMiddleware");

router.get("/", getHotels);
router.get("/:id", getHotelDetails);
router.post("/", protect, adminOnly, addHotel);

module.exports = router;
