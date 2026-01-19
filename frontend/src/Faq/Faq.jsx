import { useEffect, useState } from "react";
import "./faq.css";

export default function Faq() {
  const [faqs, setFaqs] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Airlines");
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/faqs")
      .then(res => res.json())
      .then(data => setFaqs(data));
  }, []);

  const categories = ["Beach", "Hotel", "Buses", "Airlines"];

  const filteredFaqs = faqs.filter(
    faq => faq.category === activeCategory
  );

  return (
    <>
      {/* Banner */}
      <div className="faq-banner">
        <div className="banner-box">
          <h1>People Also Ask</h1>
          <p>Home &gt; <span>FAQ</span></p>
        </div>
      </div>

      <div className="faq-wrapper">
        {/* LEFT */}
        <div className="faq-sidebar">
          {categories.map(cat => (
            <label key={cat}>
              <input
                type="radio"
                checked={activeCategory === cat}
                onChange={() => setActiveCategory(cat)}
              />
              {cat}
            </label>
          ))}
        </div>

        {/* RIGHT */}
        <div className="faq-content">
          <h3>{activeCategory}</h3>

          {filteredFaqs.map(item => (
            <div
              key={item.id}
              className={`faq-item ${openId === item.id ? "open" : ""}`}
            >
              <div
                className="faq-question"
                onClick={() =>
                  setOpenId(openId === item.id ? null : item.id)
                }
              >
                {item.question}
                <span>▾</span>
              </div>

              {openId === item.id && (
                <div className="faq-answer">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
