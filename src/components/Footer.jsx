import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="final-cta-section">
        <div className="container final-cta-container">
          <h2 className="cta-headline">Hungry? Let’s Fix That.</h2>
          <div className="cta-buttons">
            <a href="#menu" className="btn btn-primary btn-large">Order Now</a>
            <a href="tel:+918688145058" className="btn btn-secondary btn-large">Call Us</a>
          </div>
        </div>
      </div>
      
      <div className="main-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">
              Castle <span className="logo-accent">Food</span>
            </a>
            <p className="footer-tagline">
              Your favorite everyday food spot near Sandip University. Taste + comfort without spending much.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Instagram" className="social-icon">📷 Instagram</a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#menu">Our Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h3>Get In Touch</h3>
            <ul>
              <li>📍 Near Sandip University, Nashik</li>
              <li>📞 +91 86881 45058</li>
              <li>⏰ Open Daily: Morning to Night</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Castle Food. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
