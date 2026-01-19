import { useState } from "react";
import "./BookingDetails.css";

export default function BookingDetails({ onNext, setBookingId }) {
  const [contact, setContact] = useState({
    phone: "",
    email: "",
  });

  const [passengers, setPassengers] = useState([
    {
      firstName: "",
      lastName: "",
      passportNumber: "",
      passportExpiry: "",
      noExpiry: false,
      seatBooked: false,
      baggage: "none",
    },
  ]);

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const addPassenger = () => {
    setPassengers([
      ...passengers,
      {
        firstName: "",
        lastName: "",
        passportNumber: "",
        passportExpiry: "",
        noExpiry: false,
        seatBooked: false,
        baggage: "none",
      },
    ]);
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, passengers }),
      });

      const data = await res.json();

      if (!data.bookingId) {
        alert("Booking failed");
        return;
      }

      setBookingId(data.bookingId); // ✅ SAVE bookingId
      onNext();                     // move to GuestInformation
    } catch (err) {
      console.error("Booking failed", err);
    }
  };

  return (
    <div className="card">
      <h2>Booking Details</h2>

      <h3>Contact Details</h3>
      <div className="form-grid">
        <input
          placeholder="Phone"
          value={contact.phone}
          onChange={(e) =>
            setContact({ ...contact, phone: e.target.value })
          }
        />
        <input
          placeholder="Email"
          value={contact.email}
          onChange={(e) =>
            setContact({ ...contact, email: e.target.value })
          }
        />
      </div>

      {passengers.map((p, index) => (
        <div key={index} className="passenger-box">
          <h3>Primary Passenger</h3>
          <p className="sub">Adult (Over 12 Years)</p>

          <div className="form-grid">
            <input
              placeholder="First Name"
              value={p.firstName}
              onChange={(e) =>
                handlePassengerChange(index, "firstName", e.target.value)
              }
            />
            <input
              placeholder="Last Name"
              value={p.lastName}
              onChange={(e) =>
                handlePassengerChange(index, "lastName", e.target.value)
              }
            />
          </div>

          <div className="form-grid">
            <input
              placeholder="Passport or ID Number"
              value={p.passportNumber}
              onChange={(e) =>
                handlePassengerChange(index, "passportNumber", e.target.value)
              }
            />
            <input
              type="date"
              disabled={p.noExpiry}
              value={p.passportExpiry}
              onChange={(e) =>
                handlePassengerChange(index, "passportExpiry", e.target.value)
              }
            />
          </div>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={p.noExpiry}
              onChange={(e) =>
                handlePassengerChange(index, "noExpiry", e.target.checked)
              }
            />
            No Expiration
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={p.seatBooked}
              onChange={(e) =>
                handlePassengerChange(index, "seatBooked", e.target.checked)
              }
            />
            Book Seat
          </label>

          <div className="radio-group">
            <label>
              <input
                type="radio"
                name={`baggage-${index}`}
                checked={p.baggage === "checked"}
                onChange={() =>
                  handlePassengerChange(index, "baggage", "checked")
                }
              />
              Checked Baggage
            </label>

            <label>
              <input
                type="radio"
                name={`baggage-${index}`}
                checked={p.baggage === "none"}
                onChange={() =>
                  handlePassengerChange(index, "baggage", "none")
                }
              />
              No Checked Baggage
            </label>
          </div>
        </div>
      ))}

      <button className="secondary" onClick={addPassenger}>
        + Add Another Passenger
      </button>

      <button className="primary" onClick={handleSubmit}>
        Continue Booking →
      </button>
    </div>
  );
}
