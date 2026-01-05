import "../styles/about.css";

function About() {
  return (
    <div className="about-only-container">
      <div className="contact-card">
        <div className="contact-avatar">🏡</div>

        <div className="contact-name">Narayan Avhad</div>
        <div className="contact-role">Full Stack Java Developer</div>

        <div className="contact-info">
          <span>Email:</span> narayan@example.com
        </div>

        <div className="contact-info">
          <span>Phone:</span> +91 9XXXXXXXXX
        </div>

        <div className="contact-info">
          <span>Location:</span> Maharashtra, India
        </div>
      </div>
    </div>
  );
}

export default About;
