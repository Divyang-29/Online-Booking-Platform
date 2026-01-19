import { useNavigate } from "react-router-dom";
import "./CharterCTA.css";

export default function CharterCTA() {
    const navigate = useNavigate();
  return (
    <section className="charter-cta">
      <div className="container">
        <div className="cta-wrapper">

          {/* Left Image */}
          <div className="cta-image">
            <img
              src="https://plus.unsplash.com/premium_photo-1682430846850-b2ae7e22045a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fG9mZmljZSUyMGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D"
              alt="Private charter travel"
            />
          </div>

          {/* Right Content */}
          <div className="cta-content">
            <span className="cta-tag">Inform Now</span>

            <h2>
              Private Charters Save You Time & Give <br />
              You More Comfort
            </h2>

            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit do
              eiusmod tempor incididunt magna aliqua. Quis ipsum
              suspendisse ultrices lacus vel facilisis.
            </p>

            <div className="cta-actions">
              <div className="cta-call">
                <div className="call-icon">📞</div>
                <div>
                  <h5>Call For Book Your Flight</h5>
                  <span>+88 357-258-964-58</span>
                </div>
              </div>

              <button className="cta-btn" onClick={()=>navigate("/booking")}>
                🔖 Book Flight
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
