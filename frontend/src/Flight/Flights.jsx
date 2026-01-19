// pages/Flights.jsx
import { useEffect, useState } from "react";
import FlightCard from "./FlightCard";
import "./Flights.css";

export default function Flights() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/flights/search")
      .then(res => res.json())
      .then(data => setFlights(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      {/* Top Results Bar (Torado style) */}
      <div className="results-wrapper">
        <div className="results-bar">
          <span>Showing All {flights.length} Results</span>

          <div className="results-actions">
            <select>
              <option>Sort By Latest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>

            <input type="text" placeholder="Search Here" />
            <button className="filter-btn">Show Filters</button>
          </div>
        </div>
      </div>

      {/* Flights Grid */}
      <div className="flight-container">
        <div className="flight-grid">
          {flights.map(flight => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>
      </div>
    </>
  );
}
