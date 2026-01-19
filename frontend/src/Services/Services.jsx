import { useEffect, useState } from "react";
import ArchiveBanner from "../components/ArchiveBanner";
import ServiceCard from "./ServiceCard";
import "./services.css";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/services")
      .then(res => res.json())
      .then(data => setServices(data));
  }, []);

  return (
    <>
      <ArchiveBanner />

      <div className="services-wrapper">
        <div className="services-top">
          <span>Sort By Latest</span>

          <div className="services-actions">
            <input type="text" placeholder="Search..." />
            <button className="filter-btn">Show Filters</button>
          </div>
        </div>

        <div className="services-grid">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </>
  );
}
