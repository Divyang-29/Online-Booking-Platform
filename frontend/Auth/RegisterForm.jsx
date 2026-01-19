import { useState } from "react";

export default function RegisterForm({ switchMode }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // default
    adminKey: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Registered successfully");
      switchMode();
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <>
      <h2>Create Account</h2>
      <p>Register to Continue</p>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {/* 🔥 ROLE DROPDOWN */}
        <select name="role" value={form.role} onChange={handleChange} className="mb-3">
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {form.role === "admin" && (
          <input
            name="adminKey"
            placeholder="Admin Secret Key"
            value={form.adminKey}
            onChange={handleChange}
          />
        )}

        <button type="submit">Sign Up Now</button>
      </form>

      <p className="switch">
        Already have an account? <span onClick={switchMode}>Sign In</span>
      </p>
    </>
  );
}
