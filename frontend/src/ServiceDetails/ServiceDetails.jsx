import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./serviceDetails.css";

export default function ServiceDetails() {
  const { id } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/services/${id}`)
      .then(res => res.json())
      .then(data => setService(data));
  }, [id]);

  if (!service) return null;

  const imageSrc = service.image_url.startsWith("http")
    ? service.image_url
    : `http://localhost:8080${service.image_url}`;

  return (
    <>
      {/* ===== Banner ===== */}
      <div className="service-banner">
        <div className="banner-box">
          <h1>Service Details</h1>
          <p>
            Home &gt; <span>Service Details</span>
          </p>
        </div>
      </div>

      {/* ===== Content ===== */}
      <div className="service-details-wrapper">
        <div className="service-main-image">
          <span className="price-badge">₹{service.rate_per_hour} / Per Hour</span>
          <img src={imageSrc} alt={service.title} />
        </div>

        <h2>{service.title}</h2>

        <p className="service-text">
          {service.description}
        </p>

        <blockquote>
          If you are going to use a passage of Lorem Ipsum, you need to be sure
          there isn’t anything embarrassing hidden in the middle of text.
        </blockquote>

        <p className="service-text">
          Many desktop publishing packages and web page editors now use Lorem
          Ipsum as their default model text.
        </p>

        {/* ===== Gallery ===== */}
        <div className="service-gallery">
          <img src="https://images.unsplash.com/photo-1501117716987-c8e1ecb210b9" />
          <img src="https://images.unsplash.com/photo-1529070538774-1843cb3265df" />
          <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9" />
        </div>

        {/* ===== Share ===== */}
        <div className="share-row">
          <span>Share With Us:</span>
          <div className="icons">
            <i>f</i>
            <i>t</i>
            <i>in</i>
          </div>
        </div>

        {/* ===== Navigation ===== */}
        <div className="details-nav">
          <button>← Previous</button>
          <button className="center">All Services</button>
          <button>Next →</button>
        </div>
      </div>
    </>
  );
}
