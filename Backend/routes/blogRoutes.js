// routes/blogRoutes.js
const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");

router.post("/", blogController.createBlog);        // Admin
router.get("/", blogController.getAllBlogs);         // List
router.get("/:id", blogController.getBlogDetails);  // Details by ID

module.exports = router;
