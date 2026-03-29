import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    { id: 1, name: "Rahul S.", text: "Amazing food quality and service! Always my go-to place after classes.", rating: 5 },
    { id: 2, name: "Priya M.", text: "Cold coffee is my favorite here ❤️. Great atmosphere and comfortable seating.", rating: 5 },
    { id: 3, name: "Amit K.", text: "Best budget place near college! Taste + comfort without spending much.", rating: 5 }
  ];

  return (
    <section className="section testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        
        <div className="testimonials-grid">
          {reviews.map(review => (
            <div className="testimonial-card" key={review.id}>
              <div className="stars">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <p className="testimonial-text">"{review.text}"</p>
              <h4 className="testimonial-author">- {review.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
