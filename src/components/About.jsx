import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container about-container">
        <div className="about-image-wrapper">
          <img src="/images/premium_castle_day_exterior_1774700990687.png" alt="Castle Food Exterior" className="about-image" style={{boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}} />
          <div className="experience-badge">
            <span className="badge-number">#1</span>
            <span className="badge-text">Student Choice</span>
          </div>
        </div>
        <div className="about-content">
          <h2 className="section-title text-left">Why Everyone Loves Castle Food</h2>
          <p className="about-description">
            We are more than just a restaurant; we are your everyday food spot. We believe that great taste and comfort shouldn't cost you a fortune.
          </p>
          <ul className="about-features">
            <li>
              <span className="feature-icon">✨</span>
              <div>
                <strong>Fresh, tasty meals made daily</strong>
                <p>We source the best local ingredients to serve you hot and delicious food.</p>
              </div>
            </li>
            <li>
              <span className="feature-icon">💰</span>
              <div>
                <strong>Affordable pricing for students</strong>
                <p>Pocket-friendly menus without compromising on the portion or quality.</p>
              </div>
            </li>
            <li>
              <span className="feature-icon">🏃</span>
              <div>
                <strong>Friendly service & quick delivery</strong>
                <p>Fast Service so you can get back to your day with a smile.</p>
              </div>
            </li>
            <li>
              <span className="feature-icon">🛋️</span>
              <div>
                <strong>Comfortable dine-in experience</strong>
                <p>A cozy spot near Sandip University to hang out with your friends.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
