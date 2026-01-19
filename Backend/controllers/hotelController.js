const Hotel = require("../models/hotelModel");

/* GET ALL HOTELS */
exports.getHotels = (req, res) => {
  Hotel.getAllHotels((err, hotels) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to fetch hotels" });
    }
    res.json(hotels);
  });
};

/* GET HOTEL BY ID */
exports.getHotelDetails = (req, res) => {
  const hotelId = req.params.id;

  Hotel.getHotelById(hotelId, (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to fetch hotel" });
    }

    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    res.json(rows[0]);
  });
};

/* ADD HOTEL (ADMIN) */
exports.addHotel = (req, res) => {
  Hotel.createHotel(req.body, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to add hotel" });
    }

    res.status(201).json({
      message: "Hotel added successfully",
      hotelId: result.insertId,
    });
  });
};
