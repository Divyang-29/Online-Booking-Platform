import { useEffect, useState } from "react";
import HotelCard from "./HotelCard";
import "./Rooms.css";

export default function Rooms() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/hotels")
      .then(res => res.json())
      .then(data => setHotels(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="room-page">
      {/* HEADER */}
      <div className="room-header">
        <h1>Room Listing</h1>
        <p>Home &gt; Room</p>
      </div>

      {/* TOOLBAR */}
      <div className="room-toolbar">
        <span>Showing All {hotels.length} Results</span>

        <div className="toolbar-actions">
          <select>
            <option>Sort By Latest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>

          <input placeholder="Search Here" />
          <button className="filter-btn">Show Filters</button>
        </div>
      </div>

      {/* GRID */}
      <div className="room-grid">
        {hotels.map(hotel => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
}
