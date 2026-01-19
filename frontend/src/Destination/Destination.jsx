import { useEffect, useState } from "react";
import "./Destination.css";

export default function Destination() {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/destinations")
      .then((res) => res.json())
      .then((data) => setDestinations(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="destination-page">
      {/* HEADER */}
      <div className="destination-hero">
        <h1>Destination</h1>
        <p>Home &gt; Destination</p>
      </div>

      {/* TITLE */}
      <div className="destination-title">
        <span>Destination</span>
        <h2>Comfort Meets Perfectly Here!</h2>
      </div>

      {/* GRID */}
      <div className="destination-grid">
        {destinations.map((dest) => (
          <div className="destination-card" key={dest.id}>
            <img src={dest.image} alt={dest.title} />

            {/* BOTTOM INFO BOX */}
            <div className="destination-info">
              <div>
                <h3>{dest.title}</h3>
                <p>
                  <span className="location-icon">📍</span>
                  More Than {dest.number_of_locations}+ Locations
                </p>
              </div>

              <div className="destination-price">
                €{dest.price_per_guest}
                <span>Per Guest</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
