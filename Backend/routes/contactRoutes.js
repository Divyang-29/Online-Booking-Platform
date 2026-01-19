const express = require("express");
const router = express.Router();
const contactController = require("../controllers/contactController");

// Submit contact form
router.post("/", contactController.createContact);

// Admin: get all messages
router.get("/", contactController.getAllContacts);

// Admin: get message by ID
router.get("/:id", contactController.getContactById);

module.exports = router;
