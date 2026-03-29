import './Navbar.css';

const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
          <a href="#" className="logo">
            Castle <span className="logo-accent">Food</span>
          </a>
          <span style={{fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', background: '#ecfdf5', color: '#059669', padding: '4px 8px', borderRadius: '12px', fontWeight: '600'}}>
            🔒 End-to-End Encrypted
          </span>
        </div>
        
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        
        <button onClick={onCartClick} className="btn btn-primary nav-cta">Cart ({cartCount})</button>
      </div>
    </nav>
  );
};

export default Navbar;
