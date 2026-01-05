import "../styles/Reviews.css";

function Reviews() {
  return (
    <div className="reviews-page">
      <h1 className="reviews-title">What Our Clients Say</h1>

      <div className="reviews-grid">
        {/* Review 1 */}
        <div className="review-card">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Client"
          />
          <h3>Rahul Sharma</h3>
          <p className="review-text">
            I had an excellent experience buying my home through this platform.
            The process was smooth, transparent, and well managed from start to
            finish.
          </p>
          <div className="stars">★★★★★</div>
        </div>

        {/* Review 2 */}
        <div className="review-card">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Client"
          />
          <h3>Anita Verma</h3>
          <p className="review-text">
            Very professional service and great property options. The team was
            supportive and helped me choose the perfect home for my family.
          </p>
          <div className="stars">★★★★★</div>
        </div>

        {/* Review 3 */}
        <div className="review-card">
          <img
            src="https://randomuser.me/api/portraits/men/65.jpg"
            alt="Client"
          />
          <h3>Suresh Patil</h3>
          <p className="review-text">
            Amazing experience! From property visits to final documentation,
            everything was handled efficiently. Highly recommended.
          </p>
          <div className="stars">★★★★☆</div>
        </div>
      </div>
    </div>
  );
}

export default Reviews;
