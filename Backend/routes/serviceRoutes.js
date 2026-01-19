const express = require("express");
const router = express.Router();

const {
  getServices,
  getServiceDetails,
  addService
} = require("../controllers/serviceController");

const { protect, adminOnly } = require("../middlewares/authMiddleware");

router.get("/", getServices);
router.get("/:id", getServiceDetails);
router.post("/", protect, adminOnly, addService);

module.exports = router;
