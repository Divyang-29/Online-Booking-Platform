// controllers/blogController.js
const Blog = require("../models/blogModel");

exports.createBlog = (req, res) => {
  const blogData = {
    title: req.body.title,
    content: req.body.content,
    comments: req.body.comments,
    role: "Admin"
  };

  Blog.createBlog(blogData, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Blog created", blogId: result.insertId });
  });
};

exports.getAllBlogs = (req, res) => {
  Blog.getAllBlogs((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getBlogDetails = (req, res) => {
  Blog.getBlogById(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0)
      return res.status(404).json({ message: "Blog not found" });

    res.json(result[0]);
  });
};
