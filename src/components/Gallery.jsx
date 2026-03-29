import './Gallery.css';
import burgerImg from '../assets/menu_burger_1774541940487.png';
import coffeeImg from '../assets/menu_cold_coffee_1774541864503.png';

const Gallery = () => {
  const images = [
    { id: 1, src: '/images/premium_castle_shopfront_1774700953257.png', alt: "Castle Food Night Exterior", category: "Night Vibe - Premium", colSpan: 2 },
    { id: 2, src: coffeeImg, alt: "Castle Signature Cold Coffee", category: "Beverages", colSpan: 1 },
    { id: 3, src: '/images/premium_castle_banner_1774700971198.png', alt: "Castle Food Banner", category: "Premium Branding", colSpan: 1 },
    { id: 4, src: burgerImg, alt: "Delicious Messy Burger", category: "Gourmet Burgers", colSpan: 2 }
  ];

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <h2 className="section-title">A Glimpse of Castle Food</h2>
        
        <div className="gallery-grid">
          {images.map(img => (
            <div className={`gallery-item col-span-${img.colSpan}`} key={img.id}>
              <img src={img.src} alt={img.alt} className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-category">{img.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
