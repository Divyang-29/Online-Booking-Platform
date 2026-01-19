const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 8080 || process.env.PORT;

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/flights", require("./routes/flightRoutes"));
app.use("/api/hotels", require("./routes/hotelRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/blogs",require("./routes/blogRoutes"))
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/destinations", require("./routes/destinationRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/guests", require("./routes/guestRoutes"));
app.use("/api/passengers", require("./routes/passengerRoutes"));
app.use("/api/testimonials",require("./routes/testimonialRoutes"));
app.use("/api/staff",require("./routes/staffRoutes"));
app.use("/api/faqs", require("./routes/faqRoutes"));
app.use("/api/privacy-policy", require("./routes/privacyRoutes.js"));
app.use("/api/terms", require("./routes/termsRoutes.js"));


app.get("/", (req, res) => {
  res.send(`Backend running at Port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Server listening at port ${PORT}`);
});
