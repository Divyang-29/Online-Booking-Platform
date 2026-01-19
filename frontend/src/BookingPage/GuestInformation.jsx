import { useState } from "react";
import "./GuestInformation.css";

export default function GuestInformation({ bookingId,onNext, onPrev }) {
  const [guests, setGuests] = useState([
    {
      firstName: "",
      lastName: "",
      passportNumber: "",
      passportExpiry: "",
      noExpiry: false,
      seatBooked: false,
      baggage: "none",
      checkoutDate: "",
    },
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...guests];
    updated[index][field] = value;
    setGuests(updated);
  };

  const addGuest = () => {
    setGuests([
      ...guests,
      {
        firstName: "",
        lastName: "",
        passportNumber: "",
        passportExpiry: "",
        noExpiry: false,
        seatBooked: false,
        baggage: "none",
        checkoutDate: "",
      },
    ]);
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/guests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId: bookingId, // 🔴 REQUIRED
          guests: guests, // 🔴 CHILD DATA
        }),
      });

      const data = await res.json();
      console.log("Saved guests:", data);

      onNext();
    } catch (err) {
      console.error("Failed to save guest info", err);
    }
  };

  return (
    <div className="card">
      <h2>Guest Information</h2>

      {guests.map((g, index) => (
        <div key={index} className="guest-box">
          <h3>Primary Passenger</h3>
          <p className="sub">Adult (Over 12 Years)</p>

          <div className="form-grid">
            <input
              placeholder="First Name"
              value={g.firstName}
              onChange={(e) => handleChange(index, "firstName", e.target.value)}
            />
            <input
              placeholder="Last Name"
              value={g.lastName}
              onChange={(e) => handleChange(index, "lastName", e.target.value)}
            />
          </div>

          <div className="form-grid">
            <input
              placeholder="Passport / ID Number"
              value={g.passportNumber}
              onChange={(e) =>
                handleChange(index, "passportNumber", e.target.value)
              }
            />
            <input
              type="date"
              disabled={g.noExpiry}
              value={g.passportExpiry}
              onChange={(e) =>
                handleChange(index, "passportExpiry", e.target.value)
              }
            />
          </div>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={g.noExpiry}
              onChange={(e) =>
                handleChange(index, "noExpiry", e.target.checked)
              }
            />
            No Expiration
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={g.seatBooked}
              onChange={(e) =>
                handleChange(index, "seatBooked", e.target.checked)
              }
            />
            Book Seat
          </label>

          <div className="radio-group">
            <label>
              <input
                type="radio"
                name={`baggage-${index}`}
                checked={g.baggage === "checked"}
                onChange={() => handleChange(index, "baggage", "checked")}
              />
              Checked Baggage
            </label>

            <label>
              <input
                type="radio"
                name={`baggage-${index}`}
                checked={g.baggage === "none"}
                onChange={() => handleChange(index, "baggage", "none")}
              />
              No Checked Baggage
            </label>
          </div>

          <input
            type="date"
            className="checkout"
            value={g.checkoutDate}
            onChange={(e) =>
              handleChange(index, "checkoutDate", e.target.value)
            }
          />
        </div>
      ))}

      <button className="secondary" onClick={addGuest}>
        + Add Another Passenger
      </button>

      <div className="actions">
        <button onClick={onPrev}>← Back</button>
        <button className="primary" onClick={handleSubmit}>
          Continue →
        </button>
      </div>
    </div>
  );
}
