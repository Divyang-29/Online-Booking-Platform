import { useNavigate } from "react-router-dom";
import "./PackageHoliday.css";


export default function PackageHoliday() {
    const navigate = useNavigate();
  const packages = [
    {
      title: "Towers By Diamond Resorts",
      desc: "There are many variations passagesu if slightly believa are going use.",
      image:
        "https://torado.envytheme.com/online-booking-2/default/assets/images/packages/package-1.webp",
    },
    {
      title: "Hotel Casa Iguana Mismaloya",
      desc: "There are many variations passagesu if slightly believa are going use.",
      image:
        "https://torado.envytheme.com/online-booking-2/default/assets/images/packages/package-2.webp",
      featured: true,
    },
    {
      title: "Hacienda Encantada Resort",
      desc: "There are many variations passagesu if slightly believa are going use.",
      image:
        "https://torado.envytheme.com/online-booking-2/default/assets/images/packages/package-3.webp",
    },
  ];

  return (
    <section className="package">
      <div className="container">
        <span className="section-tag">Package Holiday</span>
        <h2>Enjoy Your Best Package Holiday</h2>
        <p className="section-desc">
          Lorem ipsum dolor sit amet, consectetur variations that adipiscing elit.
        </p>

        <div className="package-grid">
          {packages.map((item, i) => (
            <div className="package-card" key={i}>
              <img src={item.image} alt={item.title} />

              {/* Default Card */}
              <div className="package-basic">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>

              {/* Hover Card */}
              <div className="package-hover">
                <div className="hover-top">
                  <span>📶 Free Wifi</span>
                  <span>🧼 Sanitizing Measures</span>
                </div>

                <span className="location">📍 More Than 60+ Locations</span>

                <h4>{item.title}</h4>
                <p>{item.desc}</p>

                <div className="hover-footer">
                  <span className="price">€65 <small>Per Guest</small></span>
                  <button onClick={()=>navigate("/booking")}>🔖 Book Now</button>
                </div>
              </div>

              <span className="arrow-btn">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
