import { useState } from 'react';
import './App.css';

const RAKHI_PRODUCTS = [
  { id: 1,  name: 'Elegant Pearl Rakhi',         image: '/image-1.jpeg',    price: 20 },
  { id: 2,  name: 'Royal Beaded Rakhi',           image: '/image-2.jpeg',    price: 30 },
  { id: 3,  name: 'Classic Thread Rakhi',         image: '/image-2.1.jpeg',  price: 30 },
  { id: 4,  name: 'Traditional Thread Rakhi',     image: '/image-3.0.jpeg',  price: 35 },
  { id: 5,  name: 'Floral Thread Rakhi',          image: '/image-3.1.jpeg',  price: 40 },
  { id: 6,  name: 'Heritage Thread Rakhi',        image: '/image-3.2.jpeg',  price: 40 },
  { id: 7,  name: 'Designer Crystal Rakhi',       image: '/image-4.0.jpeg',  price: 50 },
  { id: 8,  name: 'Crystal Charm Rakhi',          image: '/image-4.2.jpeg',  price: 50 },
  { id: 9,  name: 'Golden Swastik Rakhi',         image: '/image-5.0.jpeg',  price: 60 },
  { id: 10, name: 'Golden Om Rakhi',              image: '/image-5.1.jpeg',  price: 60 },
  { id: 11, name: 'Silver Om Rakhi',              image: '/image-6.0.jpeg',  price: 70 },
  { id: 12, name: 'Silver Peacock Rakhi',         image: '/image-6.1.jpeg',  price: 70 },
  { id: 13, name: 'Kids Cartoon Rakhi',           image: '/image-7.jpeg',    price: 80 },
  { id: 14, name: 'Premium Kundan Rakhi',         image: '/image-8.0.jpeg',  price: 100 },
  { id: 15, name: 'Kundan Stone Rakhi',           image: '/image-8.1.jpeg',  price: 100 },
  { id: 16, name: 'Royal Kundan Rakhi',           image: '/image-8.2.jpeg',  price: 100 },
  { id: 17, name: 'Diamond Studded Rakhi',        image: '/image-9.0.jpeg',  price: 120 },
  { id: 18, name: 'Diamond Zari Rakhi',           image: '/image-9.1.jpeg',  price: 120 },
  { id: 19, name: 'Handcrafted Floral Rakhi',     image: '/image-10.0.jpeg', price: 130 },
  { id: 20, name: 'Floral Bead Rakhi',            image: '/image-10.1.jpeg', price: 130 },
];

function App() {
  const [cart, setCart] = useState({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'cart'
  const updateQuantity = (id, delta) => {
    setCart((prevCart) => {
      const currentQty = prevCart[id] || 0;
      const newQty = Math.max(0, currentQty + delta);
      const newCart = { ...prevCart, [id]: newQty };
      if (newQty === 0) {
        delete newCart[id];
      }
      return newCart;
    });
  };

  const addToCart = (product) => {
    updateQuantity(product.id, 1);
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => {
      const newCart = { ...prevCart };
      delete newCart[id];
      return newCart;
    });
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  };

  const getSubtotal = () => {
    let total = 0;
    Object.entries(cart).forEach(([id, qty]) => {
      const product = RAKHI_PRODUCTS.find(p => p.id === parseInt(id));
      if (product) {
        total += product.price * qty;
      }
    });
    return total;
  };

  const handleBuyNowCart = () => {
    const totalItems = getTotalItems();
    if (totalItems === 0) {
      alert("Please add at least one Rakhi to your order.");
      return;
    }

    let orderDetails = "Hello! I would like to place an order for the following Rakhis:\n\n";
    
    Object.entries(cart).forEach(([id, qty]) => {
      const product = RAKHI_PRODUCTS.find(p => p.id === parseInt(id));
      if (product) {
        orderDetails += `- ${product.name} (Qty: ${qty}) - ₹${product.price * qty}\n`;
      }
    });

    orderDetails += `\nSubtotal: ₹${getSubtotal()}`;
    orderDetails += `\n*Total Amount: ₹${getSubtotal()}* (+ Delivery charges applicable)\n`;
    orderDetails += "\nPlease let me know the payment details. Thank you!";

    openWhatsApp(orderDetails);
  };

  const openWhatsApp = (text) => {
    const phoneNumber = "7816014913"; 
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo" onClick={() => navigateTo('home')}>
            Rakhi<span>Store</span>
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={(e) => { e.preventDefault(); navigateTo('home'); }}>Home</a>
            <a href="#cart" onClick={(e) => { e.preventDefault(); navigateTo('cart'); }} className="cart-nav-link">
              Cart {getTotalItems() > 0 && <span className="cart-badge">{getTotalItems()}</span>}
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); navigateTo('contact'); }}>Contact</a>
          </div>

          <div className="hamburger" onClick={toggleMenu}>
            <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
          </div>
        </div>
      </nav>

      {currentView === 'home' ? (
        <div className="app-container" id="home">
          <header className="header" id="collection">
            <h1>Premium Rakhi Collection</h1>
            <p>Celebrate the bond of love with our handpicked elegant Rakhis</p>
          </header>

          <main className="product-grid">
            {RAKHI_PRODUCTS.map((product) => (
              <div key={product.id} className="product-card">
                <div 
                  className="image-container" 
                  onClick={() => setPreviewImage(product.image)}
                  title="Click to preview"
                >
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <div className="product-info">
                  <h2>{product.name}</h2>
                  <div className="price">₹{product.price}</div>
                  
                  <div className="action-row">
                    <div className="quantity-controls">
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(product.id, -1)}
                        disabled={!cart[product.id]}
                      >
                        −
                      </button>
                      <span className="qty-display">{cart[product.id] || 0}</span>
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(product.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button className="card-buy-btn" onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </main>

          {getTotalItems() > 0 && (
            <div className="floating-cart" onClick={() => navigateTo('cart')} style={{cursor: 'pointer'}}>
              <div className="cart-info">
                <span>{getTotalItems()} Items</span>
                <span className="cart-total">| ₹{getSubtotal()}</span>
              </div>
              <button className="buy-now-btn" onClick={(e) => { e.stopPropagation(); navigateTo('cart'); }}>
                View Cart
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              </button>
            </div>
          )}
        </div>
      ) : currentView === 'cart' ? (
        <div className="app-container" id="cart-page">
          <header className="header">
            <h1>Your Shopping Cart</h1>
            <p>Review your selected Rakhis and proceed to order</p>
          </header>
          
          {getTotalItems() === 0 ? (
            <div className="empty-cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '1rem'}}><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added any Rakhis yet.</p>
              <button onClick={() => navigateTo('home')} className="card-buy-btn" style={{maxWidth: '250px', margin: '2rem auto'}}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="cart-content">
              <div className="cart-items">
                {Object.entries(cart).map(([id, qty]) => {
                  const product = RAKHI_PRODUCTS.find(p => p.id === parseInt(id));
                  if (!product) return null;
                  return (
                    <div key={id} className="cart-item">
                      <img src={product.image} alt={product.name} className="cart-item-image" />
                      <div className="cart-item-details">
                        <h3>{product.name}</h3>
                        <div className="price">₹{product.price}</div>
                      </div>
                      <div className="quantity-controls cart-qty-controls">
                        <button className="qty-btn" onClick={() => updateQuantity(product.id, -1)}>−</button>
                        <span className="qty-display">{qty}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(product.id, 1)}>+</button>
                      </div>
                      <div className="item-total">
                        ₹{product.price * qty}
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(product.id)} title="Remove item">×</button>
                    </div>
                  );
                })}
              </div>
              
              <div className="cart-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>₹{getSubtotal()}</span>
                </div>

                <div className="delivery-note">
                  🚚 Delivery charges applicable
                </div>

                <div className="summary-row total-row">
                  <span>Items Total:</span>
                  <span>₹{getSubtotal()}</span>
                </div>
                <button className="buy-now-btn checkout-btn" onClick={handleBuyNowCart}>
                  Buy Now on WhatsApp
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="app-container" id="contact-page">
          <header className="header">
            <h1>Contact Us</h1>
            <p>Get in touch with us directly for Enquiries & Orders</p>
          </header>
          
          <div className="contact-card-container">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h2>For Enquiries & Orders</h2>
              <p className="contact-instruction">Please reach out to us at:</p>
              <a href="tel:+917816014913" className="contact-number">+91 78160 14913</a>
              
              <div className="contact-actions">
                <a href="tel:+917816014913" className="contact-action-btn call-btn">
                  📞 Call Now
                </a>
                <a href="https://wa.me/7816014913" target="_blank" rel="noopener noreferrer" className="contact-action-btn whatsapp-btn">
                  💬 WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo" onClick={() => navigateTo('home')}>
            Rakhi<span>Store</span>
          </div>
          <p className="footer-tagline">Celebrating bonds of love and protection with our elegant, handcrafted Rakhis.</p>
          <div className="footer-contact-info">
            <p>📞 +91 78160 14913 | ✉️ support@rakhistore.com</p>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 RakhiStore. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="modal-overlay" onClick={() => setPreviewImage(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setPreviewImage(null)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <img src={previewImage} alt="Preview" />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
