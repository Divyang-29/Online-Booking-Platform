const Terms = require("../models/termsModel");

/* GET */
exports.getTerms = (req, res) => {
  Terms.getAllTerms((err, results) => {
    if (err) return res.status(500).json(err);

    const formatted = results.map(item => {
      let parsedPoints = null;

      if (item.points) {
        try {
          parsedPoints = JSON.parse(item.points);
        } catch (e) {
          // points is NOT JSON, treat as plain text
          parsedPoints = null;
        }
      }

      return {
        ...item,
        points: parsedPoints
      };
    });

    res.json(formatted);
  });
};

/* POST */
exports.createTerm = (req, res) => {
  const termData = {
    section_number: req.body.section_number,
    title: req.body.title,
    content: req.body.content,
    points: req.body.points ? JSON.stringify(req.body.points) : null
  };

  Terms.createTerm(termData, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Terms section added successfully",
      termId: result.insertId
    });
  });
};
