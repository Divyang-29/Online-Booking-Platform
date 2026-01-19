import { useNavigate } from "react-router-dom";

export default function ServiceCard({ service }) {
  const navigate = useNavigate();

  const imageSrc = service.image_url.startsWith("http")
    ? service.image_url
    : `http://localhost:8080${service.image_url}`;

  return (
    <div className="service-card">
      <img
        src={imageSrc}
        alt={service.title}
        onClick={() => navigate(`/services/${service.id}`)}
        style={{ cursor: "pointer" }}
      />

      <div className="card-body">
        <h3 onClick={() => navigate(`/services/${service.id}`)}>
          {service.title}
        </h3>

        <p>{service.description}</p>

        <div className="card-footer">
          <button onClick={() => navigate("/booking")}>
            Book Now
          </button>

          <div className="price">
            ₹{service.rate_per_hour} <span>/ Per Hour</span>
          </div>
        </div>
      </div>
    </div>
  );
}
