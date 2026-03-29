import './Hero.css';

const Hero = () => {
  return (
    <section 
      className="hero" 
      style={{ backgroundImage: `linear-gradient(rgba(17, 17, 17, 0.7), rgba(17, 17, 17, 0.9)), url('/images/premium_castle_shopfront_1774700953257.png')` }}
    >
      <div className="container hero-container">
        <div className="hero-content">
          <div className="trust-badge">
            <span className="star">⭐</span> 5.0 Rating | Loved by Local Foodies
          </div>
          <h1 className="hero-title">Delicious Food. Pocket-Friendly Prices.</h1>
          <p className="hero-subtitle">
            Your favorite food spot near Sandip University – fast, fresh, and affordable.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary btn-large">Order Now</a>
            <a href="#contact" className="btn btn-secondary btn-large">Visit Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
