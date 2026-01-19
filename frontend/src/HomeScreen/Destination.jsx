import "./Destination.css";

export default function Destination() {
  const destinations = [
    {
      id: 1,
      name: "Italy",
      price: "€65",
      locations: "More Than 60+ Locations",
      image: "https://torado.envytheme.com/online-booking-2/default/assets/images/destinations/destination-1.webp",
    },
    {
      id: 2,
      name: "Dubai",
      price: "€80",
      locations: "More Than 40+ Locations",
      image: "https://torado.envytheme.com/online-booking-2/default/assets/images/destinations/destination-2.webp",
    },
    {
      id: 3,
      name: "Canada",
      price: "€90",
      locations: "More Than 50+ Locations",
      image: "https://torado.envytheme.com/online-booking-2/default/assets/images/destinations/destination-4.webp",
    },
    {
      id: 4,
      name: "France",
      price: "€75",
      locations: "More Than 30+ Locations",
      image: "https://torado.envytheme.com/online-booking-2/default/assets/images/destinations/destination-3.webp",
    },
  ];

  return (
    <section className="destination">
      <div className="container">
        <span className="section-tag">Destination</span>
        <h2>Comfort Meets Perfectly Here!</h2>
        <p className="section-desc">
          Discover top destinations with luxury comfort and unforgettable
          experiences across the globe.
        </p>

        <div className="destination-grid">
          {destinations.map((item) => (
            <div className="destination-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              {/* Hover Content */}
              <div className="destination-info">
                <div className="info-header">
                  <h4>{item.name}</h4>
                  <span className="price">
                    {item.price} <small>Per Guest</small>
                  </span>
                </div>

                <div className="info-footer">
                  <span className="location-icon">📍</span>
                  <p>{item.locations}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
