import { useEffect, useState } from "react";
import "./testimonial.css";

export default function Testimonial() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/testimonials")
      .then(res => res.json())
      .then(data => setTestimonials(data));
  }, []);

  return (
    <>
      {/* Banner */}
      <div className="testimonial-banner">
        <div className="banner-box">
          <h1>Testimonial</h1>
          <p>Home &gt; <span>Testimonial</span></p>
        </div>
      </div>

      {/* Content */}
      <div className="testimonial-wrapper">
        <p className="small-title">What Say, Clients</p>
        <h2>Our Clients Are Important To Us</h2>
        <p className="desc">
          Lorem ipsum dolor sit amet, consectetur variations that adipiscing elit.
        </p>

        <div className="testimonial-grid">
          {testimonials.map(item => (
            <div className="testimonial-card" key={item.id}>
              <p className="message">“{item.message}”</p>

              <div className="stars">
                {"★".repeat(item.rating)}
              </div>

              <h4>{item.name}</h4>
              <span>{item.designation || `From ${item.country}`}</span>
            </div>
          ))}
        </div>

        <button className="load-more">Load More</button>
      </div>
    </>
  );
}
