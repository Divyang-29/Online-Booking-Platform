const express = require("express");
const router = express.Router();
const destinationController = require("../controllers/destinationController");

// Admin create
router.post("/", destinationController.createDestination);

// List all destinations
router.get("/", destinationController.getAllDestinations);

// Destination details
router.get("/:id", destinationController.getDestinationDetails);

module.exports = router;
