const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

/* REGISTER */
exports.register = (req, res) => {
  const { name, email, password, role, adminKey } = req.body;

   console.log("ADMIN_SECRET:", process.env.ADMIN_SECRET);
  console.log("adminKey sent:", adminKey);

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  User.findByEmail(email, async (err, rows) => {
    if (rows.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    let finalRole = "user";

    if (role === "admin") {
      if (adminKey !== process.env.ADMIN_SECRET) {
        return res.status(403).json({ message: "Invalid admin key" });
      }
      finalRole = "admin";
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    User.createUser(
      { name, email, password: hashedPassword, role: finalRole },
      (err) => {
        if (err) {
          return res.status(500).json({ message: "Register failed" });
        }
        res.status(201).json({
          message: `${finalRole} registered successfully`
        });
      }
    );
  });
};

/* LOGIN */
exports.login = (req, res) => {
  const { email, password } = req.body;

  User.findByEmail(email, async (err, rows) => {
    if (!rows || rows.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  });
};

/* ME */
exports.me = (req, res) => {
  res.json({ user: req.user });
};
