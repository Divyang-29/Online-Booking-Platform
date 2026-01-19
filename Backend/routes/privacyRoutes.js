const express = require("express");
const router = express.Router();
const controller = require("../controllers/privacyController");

router.get("/", controller.getPolicies);
router.post("/", controller.createPolicy);

module.exports = router;
