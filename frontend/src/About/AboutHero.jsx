import "./AboutHero.css";

export default function AboutHero() {
  return (
    <>
      {/* ===== Page Hero / Breadcrumb ===== */}

      {/* ===== Existing About Section ===== */}
      <section className="about-hero">
        <div className="container">
          <div className="about-grid">
            
            {/* Left Images */}
            <div className="about-images">
              <div className="image image-1">
                <img
                  src="https://torado.envytheme.com/online-booking-2/default/assets/images/abouts/about-6.webp"
                  alt="Traveler with luggage"
                />
              </div>
              <div className="image image-2">
                <img
                  src="https://torado.envytheme.com/online-booking-2/default/assets/images/abouts/about-7.webp"
                  alt="Couple planning travel"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="about-content">
              <span className="section-tag">About Us</span>

              <h2>
                Make Your Life Better And Brighter! <br />
                You Must Trip With Us!
              </h2>

              <p className="intro">
                We believe travel is more than just a journey — it’s about
                unforgettable experiences, cultural discovery, and memories
                that last a lifetime.
              </p>

              <div className="features">
                <div className="feature">
                  <span className="icon">✈️</span>
                  <div>
                    <h4>International Flight & Luxury Comfort</h4>
                    <p>
                      Enjoy seamless flight bookings and premium comfort
                      tailored to your travel needs.
                    </p>
                  </div>
                </div>

                <div className="feature">
                  <span className="icon">🏙️</span>
                  <div>
                    <h4>Online Reservations for City Tours</h4>
                    <p>
                      Book city tours easily with our fast, secure, and
                      user-friendly platform.
                    </p>
                  </div>
                </div>
              </div>

              <div className="author">
                <img
                  src="/images/user.jpg"
                  alt="Cayla Muller"
                  className="author-img"
                />
                <div>
                  <h5>Cayla Muller</h5>
                  <span>From Spain</span>
                </div>
                <div className="signature">Cayla Muller</div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
