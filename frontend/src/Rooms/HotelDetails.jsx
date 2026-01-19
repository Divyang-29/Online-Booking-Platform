import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./HotelDetails.css";

export default function HotelDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8080/api/hotels/${id}`)
      .then(res => res.json())
      .then(data => {
        setHotel(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="loading">Loading hotel details...</p>;
  if (!hotel) return <p className="loading">Hotel not found</p>;

  return (
    <div className="hotel-details-page">
      {/* HERO */}
      <div className="hotel-hero">
        <img
          src={
            hotel.image ||
            "https://images.unsplash.com/photo-1566073771259-6a8506099945"
          }
          alt={hotel.name}
        />
        <div className="hero-text">
          <h1>{hotel.name}</h1>
          <p>
            {hotel.city}, {hotel.country}
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="hotel-content">
        {/* LEFT */}
        <div className="hotel-info">
          <h3>About This Hotel</h3>
          <p>{hotel.description}</p>

          <div className="hotel-features">
            <span>📐 {hotel.room_size || "300 sq ft"}</span>
            <span>🏙 {hotel.room_view || "City View"}</span>
            <span>👥 Sleeps {hotel.capacity}</span>
            <span>📶 Free Wi-Fi</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hotel-price-box">
          <strong>₹{hotel.price}</strong>
          <span>Per Night</span>

          <button onClick={() => navigate("/booking")}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
