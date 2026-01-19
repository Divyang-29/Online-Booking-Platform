const Faq = require("../models/faqModel");

/* GET */
exports.getFaqs = (req, res) => {
  Faq.getAllFaqs((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

/* POST */
exports.createFaq = (req, res) => {
  const faqData = {
    category: req.body.category,
    question: req.body.question,
    answer: req.body.answer
  };

  Faq.createFaq(faqData, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "FAQ created successfully",
      faqId: result.insertId
    });
  });
};
