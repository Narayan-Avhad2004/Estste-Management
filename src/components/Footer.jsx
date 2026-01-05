import React from "react";
import "../styles/footer.css";
import { FaEnvelope, FaPhoneAlt, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="scroll-footer">
      <div className="footer-card">
        <h3>Narayan Avhad</h3>
        <p className="role">Full Stack Java Developer</p>

        <div className="footer-icons">
          <span><FaEnvelope /> narayan@example.com</span>
          <span><FaPhoneAlt /> +91 9XXXXXXXXX</span>
          <span><FaGithub /> github.com/narayanavhad</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
