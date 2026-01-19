import { useEffect, useState } from "react";
import "./terms.css";

export default function TermsConditions() {
  const [terms, setTerms] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/terms")
      .then(res => res.json())
      .then(data => setTerms(data));
  }, []);

  return (
    <>
      {/* Banner */}
      <div className="terms-banner">
        <div className="banner-box">
          <h1>Terms & Conditions</h1>
          <p>Home &gt; <span>Terms & Conditions</span></p>
        </div>
      </div>

      <div className="terms-wrapper">
        {terms.map(item => (
          <div key={item.id} className="terms-section">
            <h3>
              {item.section_number}. {item.title}
            </h3>

            <p>{item.content}</p>

            {item.points && (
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
