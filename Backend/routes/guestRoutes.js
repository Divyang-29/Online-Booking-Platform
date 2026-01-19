const express = require("express");
const router = express.Router();
const {
  addGuestInfo,
  getGuestInfo,
  updateGuestInfo
} = require("../controllers/guestController");

/* SAVE GUEST INFORMATION */
router.post("/", addGuestInfo);

/* GET GUESTS BY BOOKING */
router.get("/:bookingId", getGuestInfo);

/* UPDATE SINGLE GUEST */
router.put("/:id", updateGuestInfo);

module.exports = router;
