import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* LOGO + ABOUT */}
        <div className="footer-col">
          <div className="footer-logo">
            <span className="logo-icon">◐</span>
            <span className="logo-text">Torado</span>
          </div>
          <p className="footer-desc">
            Have suffered alteration in some form injected humour, randomised
            words chunks making this the first true Internet.
          </p>

          <div className="socials">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>

        {/* USEFUL LINKS */}
        <div className="footer-col">
          <h4>Useful Links</h4>
          <ul>
            <li>About Us</li>
            <li>Destination</li>
            <li>Flight Deals</li>
            <li>Contact Us</li>
            <li>Inform Now</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>
            <FaMapMarkerAlt /> Quadra Street Victoria Road, New York
          </p>
          <p>
            <FaPhoneAlt /> +1 (123) 456 7890
          </p>
          <p>
            <FaEnvelope /> support@torado.com
          </p>
        </div>

        {/* NEW TOPICS */}
        <div className="footer-col">
          <h4>New Topics</h4>

          <div className="topic">
            <img
              src="https://torado.envytheme.com/online-booking-2/default/assets/images/footers/footer-1.webp"
              alt="topic"
            />
            <div>
              <h5>You Will See When Beautiful</h5>
              <p>Have suffered alteration some making this the first.</p>
            </div>
          </div>

          <div className="topic">
            <img
              src="https://torado.envytheme.com/online-booking-2/default/assets/images/footers/footer-2.webp"
              alt="topic"
            />
            <div>
              <h5>Be Careful When It Snows</h5>
              <p>Have suffered alteration some making this the first.</p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© Torado All Rights Reserved By EnvyTheme</p>
        <p>Terms & Conditions / Privacy & Policy</p>
      </div>
    </footer>
  );
}
