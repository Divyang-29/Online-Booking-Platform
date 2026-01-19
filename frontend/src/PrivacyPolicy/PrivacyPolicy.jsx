import { useEffect, useState } from "react";
import "./privacy.css";

export default function PrivacyPolicy() {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/privacy-policy")
      .then((res) => res.json())
      .then((data) => setPolicies(data));
  }, []);

  return (
    <>
      {/* Banner */}
      <div className="privacy-banner">
        <div className="banner-box">
          <h1>Privacy Policy</h1>
          <p>
            Home &gt; <span>Privacy Policy</span>
          </p>
        </div>
      </div>

      <div className="privacy-wrapper">
        {policies.map((item) => (
          <div key={item.id} className="privacy-section">
            <h3>
              {item.section_number}. {item.title}
            </h3>

            <p>{item.content}</p>

            {item.points && Array.isArray(item.points) && (
              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>✓ {point}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
