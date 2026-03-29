import { useState } from 'react';
import './Menu.css';
import burgerImg from '../assets/menu_burger_1774541940487.png';
import coffeeImg from '../assets/menu_cold_coffee_1774541864503.png';

const Menu = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const menuItems = [
    { id: 1, name: "Classic Cheese Burger", category: "Fast Food", description: "Juicy patty with fresh lettuce, tomato, and our secret sauce.", price: "₹80", image: burgerImg, highlight: false },
    { id: 2, name: "Castle Special Cold Coffee", category: "Beverages", description: "Our signature blend, rich and creamy. A must-try!", price: "₹60", image: coffeeImg, highlight: true },
    { id: 3, name: "Student Combo Meal", category: "Meals", description: "A fulfilling meal consisting of burger, fries, and a drink.", price: "₹150", image: burgerImg, highlight: false },
    
    // Fast Food
    { id: 4, name: "Manchurian", category: "Fast Food", description: "Crispy veggie balls in a spicy, tangy, and sweet sauce.", price: "₹80", image: '/images/manchurian_1774701906195.png', highlight: false },
    { id: 5, name: "Chicken Noodles", category: "Fast Food", description: "Stir-fried noodles with tender chicken bites and fresh veggies.", price: "₹110", image: '/images/chicken_noodles_1774701926930.png', highlight: false },
    { id: 6, name: "Hakka Noodles", category: "Fast Food", description: "Classic Indo-Chinese style tossed noodles with vegetables.", price: "₹90", image: '/images/hakka_noodles_1774701953257.png', highlight: false },
    { id: 7, name: "Chicken Rice", category: "Fast Food", description: "Flavorful fried rice with succulent chicken pieces.", price: "₹120", image: '/images/chicken_rice_1774701975241.png', highlight: false },
    { id: 8, name: "Chinese Bhel", category: "Fast Food", description: "Crispy noodles tossed with veggies and spicy schezwan sauce.", price: "₹60", image: '/images/chinese_bhel_1774701995894.png', highlight: false },
    { id: 9, name: "Chicken Biryani", category: "Fast Food", description: "Aromatic basmati rice cooked with marinated chicken and spices.", price: "₹150", image: '/images/chicken_biryani_1774702018498.png', highlight: true },
    { id: 10, name: "Veg Biryani", category: "Fast Food", description: "Fragrant rice layered with mixed vegetables and rich spices.", price: "₹120", image: '/images/veg_biryani_1774702036198.png', highlight: false },
    
    // Snacks
    { id: 11, name: "Chicken Lollipop", category: "Snacks", description: "Crispy, spicy, and perfectly fried chicken wings.", price: "₹130", image: '/images/chicken_lollipop_1774702062657.png', highlight: true },
    { id: 12, name: "Shawarma", category: "Snacks", description: "Middle-Eastern street food favorite wrapped in soft pita.", price: "₹80", image: '/images/shawarma_1774702082465.png', highlight: false },
    { id: 13, name: "Samosa", category: "Snacks", description: "Crispy pastry filled with spiced potato filling.", price: "₹20", image: '/images/samosa_1774702107307.png', highlight: false },
    { id: 14, name: "Panipuri", category: "Snacks", description: "Crunchy hollow puris filled with spicy and sweet flavored water.", price: "₹30", image: '/images/panipuri_1774702126323.png', highlight: true },
    { id: 15, name: "Vadapav", category: "Snacks", description: "Mumbai's favorite street side hearty potato slider.", price: "₹25", image: '/images/vadapav_1774702150491.png', highlight: false },
    { id: 16, name: "Pav Vada", category: "Snacks", description: "Spicy potato filling inside a soft pav bun.", price: "₹30", image: '/images/pav_vada_1774702171439.png', highlight: false },
    
    // Meals
    { id: 17, name: "Meals Thali", category: "Meals", description: "A complete wholesome traditional Indian meal.", price: "₹120", image: '/images/meals_thali_1774702195003.png', highlight: true },
    { id: 18, name: "Dosa", category: "Meals", description: "Crispy South Indian crepe served with sambar and chutney.", price: "₹50", image: '/images/dosa_ai_gen_1774752418737.png', highlight: false },
    { id: 19, name: "Idli", category: "Meals", description: "Soft and fluffy steamed rice cakes with sides.", price: "₹40", image: '/images/idli_ai_gen_1774752453481.png', highlight: false },
    { id: 20, name: "Wada", category: "Meals", description: "Crispy deep-fried savory lentil doughnuts.", price: "₹45", image: '/images/wada_ai_gen_1774752399437.png', highlight: false },
    { id: 21, name: "Bonda", category: "Meals", description: "Deep-fried potato snack with a crispy outer layer.", price: "₹30", image: '/images/bonda_ai_gen_1774752438985.png', highlight: false }
  ];

  const categories = ['All', 'Fast Food', 'Snacks', 'Beverages', 'Meals'];
  const filteredItems = activeCategory === 'All' ? menuItems : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <h2 className="section-title">Explore Our Favorites</h2>
        <div className="menu-categories">
          {categories.map(cat => (
             <button 
               key={cat} 
               className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
               onClick={() => setActiveCategory(cat)}
             >
               {cat}
             </button>
          ))}
        </div>
        
        <div className="menu-grid">
          {filteredItems.map(item => (
            <div className={`menu-card ${item.highlight ? 'highlight-card' : ''}`} key={item.id}>
              {item.highlight && <div className="card-badge">⭐ Best Seller</div>}
              <div className="card-img-wrapper">
                <img src={item.image} alt={item.name} className="menu-card-img" />
                <div className="price-tag">{item.price}</div>
              </div>
              <div className="menu-card-content">
                <span className="category-tag">{item.category}</span>
                <h3 className="menu-card-title">{item.name}</h3>
                <p className="menu-card-desc">{item.description}</p>
                <button className="btn btn-primary add-to-cart" onClick={() => onAddToCart(item)}>Add to Order</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
