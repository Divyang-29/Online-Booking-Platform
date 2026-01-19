import "./NewsLetter.css";

export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-wrapper">

          {/* Left Content */}
          <div className="newsletter-content">
            <span className="newsletter-tag">Subscribe Now</span>

            <h2>
              Subscribe To Our Newsletter For Daily <br />
              New And Updates
            </h2>

            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit do
              eiusmod tempor incididunt magna aliqua. Quis ipsum suspendisse
              ultrices lacus vel facilisis.
            </p>

            <form className="newsletter-form">
              <input
                type="text"
                placeholder="Enter your email or phone number"
              />
              <button type="submit">
                ✈️ Subscribe Now
              </button>
            </form>
          </div>

          {/* Right Image */}
          <div className="newsletter-image">
            <img
              src="https://torado.envytheme.com/online-booking-2/default/assets/images/subscribes/subscribe-1.webp"
              alt="Traveler"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
