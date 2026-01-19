const Service = require("../models/serviceModel");

/* GET SERVICES LIST */
exports.getServices = (req, res) => {
  Service.getAllServices((err, services) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch services" });
    }
    res.json(services);
  });
};

/* GET SINGLE SERVICE */
exports.getServiceDetails = (req, res) => {
  Service.getServiceById(req.params.id, (err, rows) => {
    if (rows.length === 0) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(rows[0]);
  });
};

/* ADD SERVICE (ADMIN) */
exports.addService = (req, res) => {
  Service.createService(req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Failed to add service" });
    }

    res.status(201).json({
      message: "Service added successfully",
      serviceId: result.insertId
    });
  });
};
