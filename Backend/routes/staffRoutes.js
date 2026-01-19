const express = require("express");
const router = express.Router();
const controller = require("../controllers/staffController");

router.get("/", controller.getStaff);
router.post("/", controller.createStaff); // 👈 POST route

module.exports = router;
