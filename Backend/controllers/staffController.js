const Staff = require("../models/staffModel");

/* GET */
exports.getStaff = (req, res) => {
  Staff.getAllStaff((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

/* POST */
exports.createStaff = (req, res) => {
  const staffData = {
    name: req.body.name,
    position: req.body.position,
    image_url: req.body.image_url,
    facebook: req.body.facebook,
    twitter: req.body.twitter,
    linkedin: req.body.linkedin,
    instagram: req.body.instagram
  };

  Staff.createStaff(staffData, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Staff member added successfully",
      staffId: result.insertId
    });
  });
};
