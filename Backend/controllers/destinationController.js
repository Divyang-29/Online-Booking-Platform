const Destination = require("../models/destinationModel");

exports.createDestination = (req, res) => {
  const {
    title,
    city,
    country,
    image,
    price_per_guest,
    number_of_locations
  } = req.body;

  // ✅ Validation
  if (
    !title ||
    !city ||
    !country ||
    !image ||
    !price_per_guest ||
    !number_of_locations
  ) {
    return res
      .status(400)
      .json({ message: "All fields are required" });
  }

  Destination.createDestination(
    {
      title,
      city,
      country,
      image,
      price_per_guest,
      number_of_locations
    },
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Destination created successfully",
        id: result.insertId
      });
    }
  );
};

exports.getAllDestinations = (req, res) => {
  Destination.getAllDestinations((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getDestinationDetails = (req, res) => {
  Destination.getDestinationById(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);

    if (!result.length) {
      return res
        .status(404)
        .json({ message: "Destination not found" });
    }

    res.json(result[0]);
  });
};
