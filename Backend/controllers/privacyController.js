const Privacy = require("../models/privacyModel");

/* GET */
exports.getPolicies = (req, res) => {
  Privacy.getAllPolicies((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

/* POST */
exports.createPolicy = (req, res) => {
  const policyData = {
    section_number: req.body.section_number,
    title: req.body.title,
    content: req.body.content,
    points: req.body.points ? JSON.stringify(req.body.points) : null
  };

  Privacy.createPolicy(policyData, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Privacy policy section added",
      policyId: result.insertId
    });
  });
};
