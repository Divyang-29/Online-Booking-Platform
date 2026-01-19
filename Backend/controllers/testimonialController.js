const Testimonial = require("../models/testimonialModel");

/* GET */
exports.getTestimonials = (req, res) => {
  Testimonial.getAllTestimonials((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

/* POST */
exports.createTestimonial = (req, res) => {
  const testimonialData = {
    name: req.body.name,
    designation: req.body.designation,
    country: req.body.country,
    message: req.body.message,
    rating: req.body.rating || 5
  };

  Testimonial.createTestimonial(testimonialData, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Testimonial created successfully",
      testimonialId: result.insertId
    });
  });
};
