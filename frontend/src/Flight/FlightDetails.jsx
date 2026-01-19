import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./FlightDetails.css";
import PassengerDetailsForm from "./PassengerDetailsForm";

export default function FlightDetails() {
  const { id } = useParams();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8080/api/flights/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setFlight(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="loading">Loading flight details...</p>;
  if (!flight) return <p className="loading">Flight not found</p>;

  return (
    <>
      <div className="flight-details-page">
        {/* LEFT SECTION */}
        <div className="flight-main">
          <h1>{flight.airline}</h1>
          <p className="route">
            {flight.origin} → {flight.destination}
          </p>

          {/* Hero Image */}
          <div className="flight-hero">
            <img
              src="https://images.unsplash.com/photo-1529070538774-1843cb3265df"
              alt="flight"
            />
          </div>

          {/* Trip Summary */}
          <h3>Trip Summary</h3>

          <div className="trip-card">
            <div className="trip-block">
              <strong>
                {new Date(flight.departure_time).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </strong>
              <span>{flight.origin}</span>
            </div>

            <div className="trip-middle">
              <span>{flight.duration}</span>
              <span>
                {flight.stops === 0 ? "Non Stop" : `${flight.stops} Stop`}
              </span>
            </div>

            <div className="trip-block">
              <strong>
                {new Date(flight.arrival_time).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </strong>
              <span>{flight.destination}</span>
            </div>

            <div className="trip-price">
              <strong>₹{flight.price}</strong>
              <span>{flight.refundable ? "Refundable" : "Non Refundable"}</span>
              <button>Book Now</button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="flight-sidebar">
          <input type="text" placeholder="Search Here" />

          <h4>Latest Filter</h4>

          <div className="filter-group">
            <p>Stops</p>
            <label>
              <input type="radio" /> Non Stop
            </label>
            <label>
              <input type="radio" /> 1 Stop
            </label>
            <label>
              <input type="radio" /> 2 Stop
            </label>
          </div>

          <div className="filter-group">
            <p>Airlines</p>
            <label>
              <input type="checkbox" checked readOnly /> {flight.airline}
            </label>
          </div>
        </div>
        <PassengerDetailsForm />
      </div>
    </>
  );
}
