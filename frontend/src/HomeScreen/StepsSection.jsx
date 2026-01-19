import "./StepsSection.css";

export default function StepsSection() {
  const stats = [
    {
      value: "526+",
      label: "Expert Guidance By Tour",
      icon: "🧑‍💼",
    },
    {
      value: "328+",
      label: "Immediate Booking Confirmation",
      icon: "✈️",
    },
    {
      value: "213+",
      label: "24 Hour Cancellation",
      icon: "❌",
    },
    {
      value: "564+",
      label: "Flexible Payment Plans",
      icon: "💳",
    },
  ];
  return (
    <>
      <section className="steps">
        <div className="container">
          <div className="steps-grid">
            {/* Left Content */}
            <div className="steps-content">
              <span className="steps-tag">Easy And Fast</span>

              <h2>
                Book Your Next Trip In 3 Easy Steps & <br />
                Choose Your Country
              </h2>

              <p className="steps-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit seds do
                eiusmod tempor incididunt magna aliqua.
              </p>

              <div className="steps-list">
                <div className="step-item">
                  <div className="step-icon">📅</div>
                  <div>
                    <h4>Select The Destination</h4>
                    <p>
                      There are many variations of passages of Lorem Ipsum
                      available, but the even slightly believable.
                    </p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-icon">💳</div>
                  <div>
                    <h4>Make Payments On Monday</h4>
                    <p>
                      There are many variations of passages of Lorem Ipsum
                      available, but the even slightly believable.
                    </p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-icon">📍</div>
                  <div>
                    <h4>Reach Airport On Selected Date</h4>
                    <p>
                      There are many variations of passages of Lorem Ipsum
                      available, but the even slightly believable.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div className="steps-card">
              <img
                src="https://torado.envytheme.com/online-booking-2/default/assets/images/easy/easy.webp"
                alt="Trip to Greece"
                className="trip-img"
              />

              <div className="trip-content">
                <h4>Trip To Greece</h4>
                <span>20 July 2025 | By Robbin Joseph</span>

                <div className="trip-icons">
                  <span>🔖</span>
                  <span>🗺️</span>
                  <span>🔄</span>
                </div>

                <div className="trip-footer">
                  <span>🏙️ 24 People Going</span>
                </div>
              </div>

              {/* Floating Card */}
              <div className="floating-card">
                <div className="floating-header">
                  <img
                    src="https://torado.envytheme.com/online-booking-2/default/assets/images/easy/easy-2.webp"
                    alt="user"
                  />
                  <div>
                    <small>Ongoing</small>
                    <h5>Trip To Flight</h5>
                  </div>
                </div>

                <p>40% Completed</p>
                <div className="progress-bar">
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((item, index) => (
              <div className="stat-card" key={index}>
                <div className="stat-icon">{item.icon}</div>
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
