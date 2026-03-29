import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleAddToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if(existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleClearCart = () => setCartItems([]);
  
  const cartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <>
      <Navbar cartCount={cartCount} onCartClick={() => setIsCheckoutOpen(true)} />
      <main>
        <Hero />
        <About />
        <Menu onAddToCart={handleAddToCart} />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      {/* WhatsApp Floating Contact */}
      <a href="https://wa.me/918688145058" target="_blank" rel="noopener noreferrer" className="floating-cta">
        <span>💬</span> WhatsApp Us
      </a>

      {/* Floating Cart Button */}
      {cartItems.length > 0 && !isCheckoutOpen && (
        <div 
          style={{
            position: 'fixed', bottom: '90px', right: '30px', 
            backgroundColor: 'var(--secondary-color)', color: 'white', 
            padding: '15px 25px', borderRadius: '50px', cursor: 'pointer',
            boxShadow: 'var(--shadow-lg)', zIndex: 999, fontWeight: 'bold'
          }}
          onClick={() => setIsCheckoutOpen(true)}
        >
          🛒 View Cart ({cartCount})
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal 
          cartItems={cartItems} 
          onClose={() => setIsCheckoutOpen(false)}
          onClearCart={handleClearCart}
        />
      )}
      
      <Analytics />
    </>
  );
}

export default App;
