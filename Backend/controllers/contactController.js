const Contact = require("../models/contactModel");

exports.createContact = (req, res) => {
  console.log("CONTACT BODY:", req.body);

  const { firstName, lastName, phone, email, subject, message } = req.body;

  if (!firstName || !lastName || !email || !subject || !message) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  Contact.createContact(
    {
      first_name: firstName,
      last_name: lastName,
      phone,
      email,
      subject,
      message,
    },
    (err) => {
      if (err) {
        console.error("DB ERROR:", err);
        return res.status(500).json({ message: "Failed to save contact" });
      }

      res.status(201).json({ message: "Message sent successfully" });
    }
  );
};

exports.getAllContacts = (req, res) => {
  Contact.getAllMessages((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getContactById = (req, res) => {
  Contact.getMessageById(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) {
      return res.status(404).json({ message: "Message not found" });
    }
    res.json(result[0]);
  });
};
