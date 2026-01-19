import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <div className="logo" onClick={() => navigate("/")}>
          <span className="logo-icon">◐</span>
          <span className="logo-text">Torado</span>
        </div>
      </div>

      {/* CENTER */}
      <ul className="nav-center">
        <li onClick={() => navigate("/")}>Home <span>+</span></li>
        <li onClick={() => navigate("/flight")}>Flight <span>+</span></li>
        <li onClick={() => navigate("/rooms")}>Room <span>+</span></li>
        <li onClick={() => navigate("/destination")}>Destination <span>+</span></li>
        <li onClick={() => navigate("/service")}>Services <span>+</span></li>

        {/* DROPDOWN */}
        <li className="dropdown">
          Pages <span>+</span>

          <div className="dropdown-menu">
            <span onClick={() => navigate("/about")}>About Us</span>
            <span onClick={() => navigate("/testimonial")}>Testimonial</span>
            <span onClick={() => navigate("/staff")}>Professional Staff</span>
            <span onClick={() => navigate("/faq")}>Faqs</span>
            <span onClick={() => navigate("/gallery")}>Photo Gallery</span>

            {/* SHOW ONLY WHEN NOT LOGGED IN */}
            {!token && (
              <>
                <span onClick={() => navigate("/login")}>Login</span>
                <span onClick={() => navigate("/register")}>Register</span>
              </>
            )}

            <span onClick={() => navigate("/booking")}>Booking Details</span>
            <span onClick={() => navigate("/coming-soon")}>Coming Soon</span>
            <span onClick={() => navigate("/privacy-policy")}>Privacy Policy</span>
            <span onClick={() => navigate("/terms")}>Terms & Conditions</span>
            <span onClick={() => navigate("/404")}>404 Error Page</span>
          </div>
        </li>

        <li onClick={() => navigate("/blog")}>Blog <span>+</span></li>
        <li onClick={() => navigate("/contact")}>Contact Us</li>

        {/* ADMIN LINK */}
        {role === "admin" && (
          <li onClick={() => navigate("/admin")}>Admin</li>
        )}
      </ul>

      {/* RIGHT */}
      <div className="nav-right">
        <div className="search">
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>

        {/* AUTH SECTION */}
        {!token ? (
          // 🔴 NOT LOGGED IN
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login / Register
          </button>
        ) : (
          // 🟢 LOGGED IN
          <div
            className="profile"
            onMouseEnter={() => setShowProfile(true)}
            onMouseLeave={() => setShowProfile(false)}
          >
            <span className="profile-email">{email}</span>

            {showProfile && (
              <div className="profile-dropdown">
                {role === "admin" && (
                  <span onClick={() => navigate("/admin")}>
                    Admin Dashboard
                  </span>
                )}
                <span onClick={handleLogout}>Logout</span>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
