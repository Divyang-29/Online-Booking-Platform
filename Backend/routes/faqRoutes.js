const express = require("express");
const router = express.Router();
const controller = require("../controllers/faqController");

router.get("/", controller.getFaqs);
router.post("/", controller.createFaq); // POST route

module.exports = router;
