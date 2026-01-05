import React, { useState } from "react";
import enquiryService from "../services/enquiryService";
import "../styles/contact.css";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    enquiryService.saveEnquiry(form)
      .then(() => {
        alert("Contact submitted successfully");
        setForm({ name:"", email:"", phone:"", message:"" });
      })
      .catch(() => alert("Error submitting contact"));
  };

  return (
    <section className="contact-section">

      {/* LEFT 50% CONTENT */}
      <div className="contact-left">
        <h2>Why are you waiting?</h2>
        <p>
          Reach out today for premium hotels and properties.
          Our team is ready to assist you with the best options.
        </p>
      </div>

      {/* RIGHT 50% FORM */}
      <div className="contact-right">
        <form className="contact-form" onSubmit={handleSubmit}>

          <h3>📞 Contact Us</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Enter your message"
            value={form.message}
            onChange={handleChange}
            rows="4"
            required
          />

          <button type="submit">Send Message</button>
        </form>
      </div>

    </section>
  );
}

export default Contact;
