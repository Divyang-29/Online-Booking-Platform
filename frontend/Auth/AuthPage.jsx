import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "./Auth.css";

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");

  // 🔥 THIS IS THE KEY FIX
  useEffect(() => {
    if (location.pathname === "/register") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMode("register");
    } else {
      setMode("login");
    }
  }, [location.pathname]);

  const switchMode = () => {
    if (mode === "login") {
      navigate("/register");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="auth-page">
      {/* HERO */}
      <div className="auth-hero">
        <h1>My Account</h1>
        <p>Home &gt; {mode === "login" ? "Login" : "Register"}</p>
      </div>

      {/* CARD */}
      <div className="auth-card">
        <div className="auth-image">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="travel"
          />
        </div>

        <div className="auth-form">
          {mode === "login" ? (
            <LoginForm switchMode={switchMode} />
          ) : (
            <RegisterForm switchMode={switchMode} />
          )}
        </div>
      </div>
    </div>
  );
}
