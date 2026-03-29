import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const features = [
    { id: 1, icon: "🏷️", title: "Affordable Pricing", text: "Low prices that fit perfectly in your student budget." },
    { id: 2, icon: "⚡", title: "Fast Service", text: "Quick prep times so you're not kept waiting." },
    { id: 3, icon: "😋", title: "Great Taste", text: "Quality ingredients prepared by experienced cooks." },
    { id: 4, icon: "🛋️", title: "Comfortable Ambience", text: "A welcoming space to eat, chat, and relax." },
    { id: 5, icon: "🎓", title: "Student-Friendly", text: "Special combo deals and discounts for local students." }
  ];

  return (
    <section id="features" className="section why-section">
      <div className="container">
        <h2 className="section-title">Why Choose Castle Food?</h2>
        <div className="features-grid">
          {features.map(feature => (
            <div className="feature-card" key={feature.id}>
              <div className="feature-icon-large">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
