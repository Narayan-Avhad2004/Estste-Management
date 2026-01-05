import "../styles/Dashboard.css";
import "../styles/Reviews.css";

import properties from "../data/propertiesData";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      {/* HERO */}
      <div className="dashboard-hero">
        <div className="hero-content">
          <h1>Find Your Dream Home</h1>
          <p>
            “Real estate cannot be lost or stolen, nor can it be carried away.
            Purchased with common sense, paid for in full, and managed with
            reasonable care, it is about the safest investment in the world.”
          </p>
        </div>
      </div>

      {/* ONGOING PROJECTS */}
      <div className="section">
        <h2>Ongoing Projects</h2>

        <div className="ongoing-project">
          <div className="ongoing-left">
            <img
              src="https://images.unsplash.com/photo-1501183638710-841dd1904471"
              alt="Green Valley Residency"
            />
          </div>
          <div className="ongoing-right">
            <h3>Green Valley Residency</h3>
            <p className="ongoing-location">📍 Pune, Maharashtra</p>
            <p className="ongoing-description">
              A premium residential project offering eco-friendly construction,
              modern layouts, landscaped gardens, and world-class amenities.
            </p>
            <span className="ongoing-status">Under Construction</span>
          </div>
        </div>

        <div className="ongoing-project reverse">
          <div className="ongoing-left">
            <img
              src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4"
              alt="Skyline Heights"
            />
          </div>
          <div className="ongoing-right">
            <h3>Skyline Heights</h3>
            <p className="ongoing-location">📍 Mumbai, Maharashtra</p>
            <p className="ongoing-description">
              Luxury high-rise apartments with smart-home features, rooftop
              amenities, and excellent city connectivity.
            </p>
            <span className="ongoing-status">Phase 2 In Progress</span>
          </div>
        </div>
      </div>

      {/* LATEST PROPERTIES */}
      <div className="section">
        <h2>Latest Houses & Bungalows</h2>

        <div className="dashboard-grid">
          {properties.slice(0, 6).map((p) => (
            <div
              key={p.id}
              className="dashboard-card"
              onClick={() => navigate(`/properties/${p.id}`)}
            >
              <img src={p.images[0]} alt={p.title} />
              <div className="dashboard-card-content">
                <h3>{p.title}</h3>
                <p>{p.location}</p>
                <p className="dashboard-price">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CLIENT REVIEWS */}
      <div className="section">
        <h2>Client Reviews</h2>

        <div className="review-row">
          {/* Review 1 */}
          <div className="review-profile-card">
            <div className="review-avatar">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Rahul Sharma"
              />
            </div>
            <h3>Rahul Sharma</h3>
            <p className="review-role">Home Buyer</p>
            <p className="review-info">
              Excellent experience from property selection to final
              documentation. Everything was transparent and smooth.
            </p>
            <div className="review-stars">★★★★★</div>
          </div>

          {/* Review 2 */}
          <div className="review-profile-card">
            <div className="review-avatar">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Anita Verma"
              />
            </div>
            <h3>Anita Verma</h3>
            <p className="review-role">Apartment Owner</p>
            <p className="review-info">
              Very professional service with great guidance. I found my dream
              home without any hassle.
            </p>
            <div className="review-stars">★★★★★</div>
          </div>

          {/* Review 3 */}
          <div className="review-profile-card">
            <div className="review-avatar">
              <img
                src="https://randomuser.me/api/portraits/men/65.jpg"
                alt="Suresh Patil"
              />
            </div>
            <h3>Suresh Patil</h3>
            <p className="review-role">Property Investor</p>
            <p className="review-info">
              Smooth process and excellent support. Highly recommended for
              anyone looking to invest in real estate.
            </p>
            <div className="review-stars">★★★★☆</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
