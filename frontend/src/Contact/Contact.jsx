import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    subject: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      alert(data.message);

      setForm({
        firstName: "",
        lastName: "",
        phone: "",
        subject: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to send message");
    }
  };

  return (
    <div className="contact-page">
      {/* HERO */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Home &gt; Contact</p>
      </div>

      {/* GET IN TOUCH */}
      <section className="contact-info">
        <h2>Get In Touch</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <div className="info-cards">
          <div className="info-card">
            <h4>Address</h4>
            <p>549 Sulphur Springs Road<br />Greenville, IL 60515</p>
          </div>

          <div className="info-card">
            <h4>Email Address</h4>
            <p>support@torado.com<br />info@torado.com</p>
          </div>

          <div className="info-card">
            <h4>Phone</h4>
            <p>+91 123 456 7890<br />+86 163 451 7894</p>
          </div>

          <div className="info-card">
            <h4>Fax</h4>
            <p>+1 212 999 8888<br />+44 1 222 8888</p>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form">
        <h2>Send Us A Message</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} />
            <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
            <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          </div>

          <textarea
            name="message"
            placeholder="Write Your Message"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit">Send Your Message</button>
        </form>
      </section>
    </div>
  );
}
