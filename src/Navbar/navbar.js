import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaShoppingCart, FaHeart, FaTimes, FaBars, FaLeaf, FaSearch } from 'react-icons/fa';
import './navbar.css';

const Navbar = ({ cart, wishlist, removeFromCart, updateQuantity, removeFromWishlist }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [totalCart, setTotalCart] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalCart(total);
  }, [cart]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsCartOpen(false);
    setIsWishlistOpen(false);
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
    setIsWishlistOpen(false);
    setIsMenuOpen(false);
  };

  const toggleWishlist = () => {
    setIsWishlistOpen(!isWishlistOpen);
    setIsCartOpen(false);
    setIsMenuOpen(false);
  };

  // دالة لإغلاق جميع القوائم الجانبية
  const closeAllSidebars = () => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsWishlistOpen(false);
  };

  return (
    <>
      <div className="flower-announcement-bar">
        <div className="announcement-content">
          <span>🌸 توصيل مجاني للطلبات فوق 200 جنيه - اطلب الآن! 🌸</span>
        </div>
      </div>
      
      <nav className={`flower-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-main">
            <div className="nav-left">
              <div className="navbar-hamburger" onClick={toggleMenu}>
                {isMenuOpen ? <FaTimes /> : <FaBars />}
              </div>
              
              <div className="navbar-logo">
                <Link to="/">
                  <FaLeaf className="logo-icon" />
                  <span>مملكة الورود</span>
                </Link>
              </div>

              <div className="navbar-links">
                <div className="nav-item">
                  <Link to="/">الصفحة الرئيسية</Link>
                </div>

                <div className="nav-item">
                  <Link to="/Hos">المتجر</Link> 
                </div>

                <div className="nav-item">
                  <Link to="/Contact">من نحن</Link>
                </div>

                <div className="nav-item">
                  <Link to="/Twasl">تواصل معنا</Link>
                </div>
              </div>
            </div>

            <div className="nav-center">
              <div className="search-box">
                <input 
                  type="text" 
                  placeholder="ابحث عن الورود والهدايا..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="search-btn">
                  <FaSearch />
                </button>
              </div>
            </div>

            <div className="nav-right">
              {/* التعديل هنا: تغيير المسار إلى /auth بدلاً من /UserAuth */}
              <Link 
  to="/auth" 
  className="navbar-user"
  onClick={closeAllSidebars}
  style={{ color: '#1f1d1dff' }} // إضافة نمط مباشر
>
  <FaUser />
</Link>
              
              <div className="navbar-wishlist" onClick={toggleWishlist}>
                <FaHeart />
                {wishlist.length > 0 && <span className="icon-badge">{wishlist.length}</span>}
              </div>
              
              <div className="navbar-cart" onClick={toggleCart}>
                <FaShoppingCart />
                {cart.length > 0 && <span className="icon-badge">{cart.length}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* سلة التسوق */}
        <div className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
          <div className="sidebar-header">
            <h3>سلة التسوق</h3>
            <button onClick={toggleCart} className="close-sidebar">
              <FaTimes />
            </button>
          </div>
          <div className="sidebar-content">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon">🌹</div>
                <p>سلة التسوق فارغة</p>
                <Link to="/Hos" className="browse-btn" onClick={toggleCart}>تصفح المنتجات</Link>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={`${item.id}-${item.color}-${item.size}`} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-item-image" />
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>{item.price.toLocaleString()} ريال</p>
                        {item.color && <p>اللون: {item.color}</p>}
                        {item.size && <p>المقاس: {item.size}</p>}
                        <div className="quantity-controls">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            +
                          </button>
                        </div>
                      </div>
                      <button 
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>المجموع:</span>
                    <span>{totalCart.toLocaleString()} ريال</span>
                  </div>
                  <Link to="/checkout" className="checkout-btn" onClick={toggleCart}>إتمام الشراء</Link>
                </div>
              </>
            )}
          </div>
        </div>

        {/* المفضلة */}
        <div className={`wishlist-sidebar ${isWishlistOpen ? 'active' : ''}`}>
          <div className="sidebar-header">
            <h3>المفضلة</h3>
            <button onClick={toggleWishlist} className="close-sidebar">
              <FaTimes />
            </button>
          </div>
          <div className="sidebar-content">
            {wishlist.length === 0 ? (
              <div className="empty-wishlist">
                <div className="empty-icon">💐</div>
                <p>لا يوجد منتجات في المفضلة</p>
                <Link to="/Hos" className="browse-btn" onClick={toggleWishlist}>تصفح المنتجات</Link>
              </div>
            ) : (
              <div className="wishlist-items">
                {wishlist.map(item => (
                  <div key={item.id} className="wishlist-item">
                    <img src={item.image} alt={item.name} className="wishlist-item-image" />
                    <div className="wishlist-item-details">
                      <h4>{item.name}</h4>
                      <p>{item.price.toLocaleString()} ريال</p>
                      <button 
                        className="remove-wishlist-item"
                        onClick={() => removeFromWishlist(item.id)}
                      >
                        إزالة من المفضلة
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* القائمة الجانبية للجوال */}
        <div className={`mobile-sidebar ${isMenuOpen ? 'active' : ''}`}>
          <div className="sidebar-header">
            <div className="user-welcome">
              <FaUser />
              <span>مرحباً بك في مملكة الورود</span>
            </div>
            <button className="close-sidebar" onClick={toggleMenu}>
              <FaTimes />
            </button>
          </div>
          <div className="sidebar-content">
            <div className="mobile-nav">
              <Link to="/" onClick={toggleMenu}>الصفحة الرئيسية</Link>
              <Link to="/Hos" onClick={toggleMenu}>المتجر</Link>
              <Link to="/Contact" onClick={toggleMenu}>من نحن</Link>
              <Link to="/Twasl" onClick={toggleMenu}>تواصل معنا</Link>
              {/* التعديل هنا: تغيير المسار إلى /auth بدلاً من /UserAuth */}
              <Link to="/auth" onClick={toggleMenu}>تسجيل الدخول / تسجيل جديد</Link>
            </div>
          </div>
        </div>

        {(isMenuOpen || isCartOpen || isWishlistOpen) && (
          <div className="overlay" onClick={() => {
            setIsMenuOpen(false);
            setIsCartOpen(false);
            setIsWishlistOpen(false);
          }}></div>
        )}
      </nav>
    </>
  );
};

export default Navbar;