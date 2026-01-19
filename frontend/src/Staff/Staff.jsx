import { useEffect, useState } from "react";
import "./staff.css";

export default function Staff() {
  const [staff, setStaff] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/staff")
      .then(res => res.json())
      .then(data => setStaff(data));
  }, []);

  return (
    <>
      {/* Banner */}
      <div className="staff-banner">
        <div className="banner-box">
          <h1>Professional Staff</h1>
          <p>Home &gt; <span>Staff</span></p>
        </div>
      </div>

      <div className="staff-wrapper">
        <p className="small-title">Staff</p>
        <h2>Our Awesome Staff</h2>

        <div className="staff-grid">
          {staff.map(item => (
            <div className="staff-card" key={item.id}>
              <img src={item.image_url} alt={item.name} />

              <h4>{item.name}</h4>
              <span>{item.position}</span>

              <div className="socials">
                <a href={item.facebook}>f</a>
                <a href={item.twitter}>t</a>
                <a href={item.instagram}>i</a>
                <a href={item.linkedin}>in</a>
              </div>
            </div>
          ))}
        </div>

        <button className="load-more">Load More</button>
      </div>
    </>
  );
}
