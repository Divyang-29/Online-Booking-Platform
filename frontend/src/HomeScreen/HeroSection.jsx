import { useState } from "react";
import "./HeroSection.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function HeroSection() {
    const navigate = useNavigate();
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    stops: "",
    minPrice: "",
    maxPrice: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const searchFlights = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/flights/search",
        { params: form }
      );
      console.log("Flights:", res.data);
      // later: navigate to results page or set state
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="hero">
      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content">
        <h1>
          A Place To Enjoy It <br /> Your Best Hotel
        </h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore magna aliqua.
        </p>

        <div className="hero-buttons">
          <button className="primary" onClick={()=>navigate("/booking")}>Book Now</button>
          <button className="secondary" onClick={()=>navigate("/contact")}>Contact Us</button>
        </div>
      </div>

      {/* Search Box */}
      <div className="search-box">
        <div className="tabs">
          <button className="active">Hotels</button>
          <button>Airlines</button>
          <button>Buses</button>
        </div>

        <div className="search-fields">
          <input
            name="origin"
            placeholder="From"
            onChange={handleChange}
          />
          <input
            name="destination"
            placeholder="To"
            onChange={handleChange}
          />
          <select name="stops" onChange={handleChange}>
            <option value="">Stops</option>
            <option value="0">Non-stop</option>
            <option value="1">1 Stop</option>
          </select>
          <input
            type="number"
            name="minPrice"
            placeholder="Min Price"
            onChange={handleChange}
          />
          <input
            type="number"
            name="maxPrice"
            placeholder="Max Price"
            onChange={handleChange}
          />

          <button className="search-btn" onClick={searchFlights}>
            Search Flights
          </button>
        </div>
      </div>
    </section>
  );
}
