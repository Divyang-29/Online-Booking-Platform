import { useNavigate } from "react-router-dom";
import "./HotelCard.css";

export default function HotelCard({ hotel }) {
  const navigate = useNavigate();

  return (
    <div
      className="hotel-card"
      onClick={() => navigate(`/hotels/${hotel.id}`)}
    >
      {/* IMAGE */}
      <div className="hotel-img">
        <img
          src={
            hotel.image ||
            "https://images.unsplash.com/photo-1566073771259-6a8506099945"
          }
          alt={hotel.name}
        />
      </div>

      {/* INFO */}
      <div className="hotel-body">
        <h3>{hotel.name}</h3>

        <div className="hotel-meta">
          <span>{hotel.room_size || "300 sq ft"}</span>
          <span>{hotel.room_view || "City View"}</span>
          <span>Sleeps {hotel.capacity}</span>
        </div>

        <p className="hotel-desc">
          {hotel.description?.slice(0, 80)}...
        </p>

        <div className="hotel-footer">
          <strong>₹{hotel.price}</strong>
          <span>Per Night</span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/booking");
            }}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
