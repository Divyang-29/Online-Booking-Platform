import "./FlightCard.css";
import { useNavigate } from "react-router-dom";

export default function FlightCard({ flight }) {
  const navigate = useNavigate();

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div
      className="flight-card"
      onClick={() => navigate(`/flights/${flight.id}`)}
    >
      {/* HEADER */}
      <div className="flight-top">
        <div className="airline-info">
          <h3>{flight.airline}</h3>
          <span className="flight-number">{flight.flight_number}</span>
        </div>
      </div>

      {/* ROUTE */}
      <div className="flight-route">
        <div className="route-block">
          <p className="city">{flight.origin}</p>
          <p className="time">{formatTime(flight.departure_time)}</p>
        </div>

        <div className="flight-mid">
          <span className="stops">
            {flight.stops === 0 ? "Non Stop" : `${flight.stops} Stop`}
          </span>
          <span className="duration">{flight.duration}</span>
          <div className="route-line"></div>
        </div>

        <div className="route-block">
          <p className="city">{flight.destination}</p>
          <p className="time">{formatTime(flight.arrival_time)}</p>
        </div>
      </div>

      {/* FOOTER */}
      <div className="flight-bottom">
        <div className="price-section">
          <span className="price">₹{flight.price}</span>
        </div>

        <button
          className="book-btn"
          onClick={(e) => {
            e.stopPropagation();
            navigate("/booking");
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
