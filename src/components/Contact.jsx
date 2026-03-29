import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-container">
        <div className="contact-info">
          <h2 className="section-title text-left">Visit Us</h2>
          <p className="contact-desc">
            Hungry? Let’s Fix That. Drop by for a quick bite or give us a call to order!
          </p>
          
          <div className="info-block">
            <span className="icon">📍</span>
            <div>
              <strong>Address</strong>
              <p>Near Sandip University, Trambakeshwar Rd, Mahiravni, Nashik, Maharashtra 422213</p>
            </div>
          </div>
          
          <div className="info-block">
            <span className="icon">📞</span>
            <div>
              <strong>Phone</strong>
              <p><a href="tel:+918688145058" className="phone-link">+91 86881 45058</a></p>
            </div>
          </div>
          
          <div className="info-block">
            <span className="icon">⏰</span>
            <div>
              <strong>Working Hours</strong>
              <p>Open Daily<br/>Morning to Night</p>
            </div>
          </div>
          
          <div className="contact-buttons">
            <a href="tel:+918688145058" className="btn btn-primary">Call Us</a>
            <a href="https://maps.google.com/?q=Sandip+University+Nashik" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Get Directions</a>
          </div>
        </div>
        
        <div className="contact-map">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14995.155871239274!2d73.652132!3d19.957581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddedb2e6aa0001%3A0xe1047db331d279e8!2sSandip%20University!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Castle Food Location Map"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
