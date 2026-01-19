const express = require("express");
const router = express.Router();
const controller = require("../controllers/termsController");

router.get("/", controller.getTerms);
router.post("/", controller.createTerm);

module.exports = router;
