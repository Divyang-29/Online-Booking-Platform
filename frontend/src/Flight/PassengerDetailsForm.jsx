import { useState } from "react";
import "./PassengerDetailsForm.css";

export default function PassengerDetailsForm() {
  const [form, setForm] = useState({
    phone: "",
    email: "",
    passengerType: "Adult",
    firstName: "",
    lastName: "",
    seat1: "",
    seat2: "",
    checkoutDate: "",
    passportNumber: "",
    passportExpiry: "",
    noExpiration: false,
    checkedBaggage: false,
    noCheckedBaggage: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Passenger Details:", form);
    // later → API call
  };

  return (
    <form className="passenger-form" onSubmit={handleSubmit}>
      <h2>Booking Details</h2>

      {/* Phone & Email */}
      <div className="form-row">
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
      </div>

      {/* Passenger Header */}
      <div className="form-header">
        <h3>Primary Passenger</h3>
        <select
          name="passengerType"
          onChange={handleChange}
          value={form.passengerType}
        >
          <option>Adult (Over 12 Years)</option>
          <option>Child</option>
        </select>
      </div>

      {/* Name */}
      <div className="form-row">
        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
        />
        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
        />
      </div>

      {/* Seats & Date */}
      <div className="form-row three">
        <select name="seat1" onChange={handleChange}>
          <option>Book Seat</option>
          <option>Window</option>
          <option>Aisle</option>
        </select>

        <select name="seat2" onChange={handleChange}>
          <option>Book Seat</option>
          <option>Economy</option>
          <option>Business</option>
        </select>

        <input
          type="date"
          name="checkoutDate"
          placeholder="Check Out Date"
          onChange={handleChange}
        />
      </div>

      {/* Passport */}
      <div className="form-row">
        <input
          name="passportNumber"
          placeholder="Passport or ID Number"
          onChange={handleChange}
        />
        <input
          type="date"
          name="passportExpiry"
          placeholder="Passport or ID Expiration Date"
          onChange={handleChange}
        />
      </div>

      {/* Options */}
      <div className="form-options">
        <label>
          <input
            type="checkbox"
            name="noExpiration"
            onChange={handleChange}
          />
          No Expiration
        </label>

        <label>
          <input
            type="checkbox"
            name="checkedBaggage"
            onChange={handleChange}
          />
          Checked Baggage
        </label>

        <label>
          <input
            type="checkbox"
            name="noCheckedBaggage"
            onChange={handleChange}
          />
          No Checked Baggage
        </label>
      </div>

      {/* Buttons */}
      <div className="form-buttons">
        <button type="submit" className="continue-btn">
          Continue Booking
        </button>

        <button type="button" className="add-btn">
          Add Another Passenger
        </button>
      </div>
    </form>
  );
}
