import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaRegHeart, FaHeart, FaPlus, FaEye, FaShoppingCart, FaTimes } from 'react-icons/fa';
import './products.css';

const products = ({ addToCart, toggleWishlist, wishlist = [] }) => {
  const navigate = useNavigate();
  const [localProducts, setLocalProducts] = useState([
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      title: 'باقة الورد الجوري الفاخرة',
      description: 'باقة من الورد الجوري الطازج بتصميم أنيق وجذاب',
      price: 199,
      oldPrice: 249,
      rating: 4.9,
      liked: false,
      category: 'باقات ورد',
      quantity: 1,
      details: 'باقة فاخرة من الورد الجوري الطازج المستورد، تم اختيارها بعناية لتكون هدية مثالية لمناسباتك الخاصة. الباقة مصممة بأناقة وتأتي مع تغليف هدايا مميز.'
    },
    {
      id: 2,
      image: 'https://tse2.mm.bing.net/th/id/OIP.J0-tyZ4BR3dzTqmTGVlxGwHaIm?w=1240&h=1440&rs=1&pid=ImgDetMain&o=7&rm=3',
      title: 'باقة زهور الأوركيد النادرة',
      description: 'زهور الأوركيد النادرة بمظهرها الفريد والأنيق',
      price: 320,
      oldPrice: 399,
      rating: 4.8,
      liked: false,
      category: 'زهور نادرة',
      quantity: 1,
      details: 'باقة مميزة من زهور الأوركيد النادرة ذات المظهر الفريد والأنيق. هذه الزهور معروفة بجمالها الأخاذ وقدرتها على البقاء طازجة لفترات طويلة.'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      title: 'باقة زهور الربيع المتنوعة',
      description: 'مزيج جميل من زهور الربيع بألوانها الزاهية',
      price: 179,
      oldPrice: 229,
      rating: 4.7,
      liked: false,
      category: 'باقات متنوعة',
      quantity: 1,
      details: 'باقة متنوعة من أجمل زهور الربيع بألوانها الزاهية والجذابة. تشمل الباقة مجموعة من الزهور الموسمية التي تم اختيارها بعناية لتتناسق مع بعضها بشكل رائع.'
    },
    {
      id: 4,
      image: 'https://tse3.mm.bing.net/th/id/OIP.uhC6r0Yu4x03hWquiHZ_ogHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      title: 'باقة ورد Tulipan الساحرة',
      description: 'باقة من زهور التوليب الساحرة بألوانها المبهجة',
      price: 159,
      oldPrice: 199,
      rating: 4.6,
      liked: false,
      category: 'باقات ورد',
      quantity: 1,
      details: 'باقة ساحرة من زهور التوليب الجميلة بألوانها المبهجة والجذابة. هذه الزهور معروفة بأناقتها وبساطتها وتناسب جميع المناسبات والاحتفالات.'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      title: 'باقة زهور الأقحوان البيضاء',
      description: 'زهور الأقحوان البيضاء النقية برمزية الجمال والبراءة',
      price: 139,
      oldPrice: 179,
      rating: 4.8,
      liked: false,
      category: 'زهور بيضاء',
      quantity: 1,
      details: 'باقة نقية من زهور الأقحوان البيضاء التي ترمز إلى الجمال والبراءة والنقاء. هذه الباقة مثالية لحفلات الزفاف والمناسبات الرومانسية الخاصة.'
    },
    {
      id: 6,
      image: 'https://tse2.mm.bing.net/th/id/OIP.bVF43QnEvWeJJsW70qzb_wHaHa?w=1440&h=1440&rs=1&pid=ImgDetMain&o=7&rm=3',
      title: 'باقة الورد الأحمر الكلاسيكية',
      description: 'الباقة الكلاسيكية من الورد الأحمر لتعبير عن الحب',
      price: 229,
      oldPrice: 299,
      rating: 4.9,
      liked: false,
      category: 'باقات ورد',
      quantity: 1,
      details: 'الباقة الكلاسيكية من الورد الأحمر، الخيار الأمثل للتعبير عن مشاعر الحب والعاطفة. هذه الباقة تتميز بجمالها الخالد ورومانسيتها التي لا تضاهى.'
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      title: 'باقة زهور Lavender العطرية',
      description: 'زهور اللافندر العطرية ذات الرائحة الزكية والمهدئة',
      price: 189,
      oldPrice: 239,
      rating: 4.7,
      liked: false,
      category: 'زهور عطرية',
      quantity: 1,
      details: 'باقة عطرية من زهور اللافندر الجميلة ذات الرائحة الزكية والمهدئة. هذه الزهور لا تتميز بجمالها فقط بل برائحتها الفواحة التي تملأ المكان بهجة وسكينة.'
    },
    {
      id: 8,
      image: 'https://th.bing.com/th/id/R.6678922c71a2bb273a105c5820100074?rik=vp2muAAkAT1LiA&riu=http%3a%2f%2fi-exc.ccm2.net%2fiex%2f1280%2f1247837904%2f760240.jpg&ehk=uIy3jgqRaoRgV2Qo2uCvv1xWX7Cp1GjUfWfGE%2bVuThI%3d&risl=&pid=ImgRaw&r=0',
      title: 'باقة زهور للأعراس والمناسبات',
      description: 'باقة فاخرة مصممة خصيصاً لحفلات الزفاف والمناسبات',
      price: 350,
      oldPrice: 450,
      rating: 5.0,
      liked: false,
      category: 'باقات فاخرة',
      quantity: 1,
      details: 'باقة فاخرة ومتميزة مصممة خصيصاً لحفلات الزفاف والمناسبات الخاصة. هذه الباقة تجمع بين أجود أنواع الزهور وتصميم مبتكر يضفي لمسة من الفخامة والأناقة.'
    },
  ]);
  
  const [selectedImage, setSelectedImage] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);

  useEffect(() => {
    // تحديث حالة الإعجاب بناءً على قائمة المفضلة عند التحميل
    if (wishlist && wishlist.length > 0) {
      setLocalProducts(prevProducts =>
        prevProducts.map(product => ({
          ...product,
          liked: wishlist.some(item => item.id === product.id)
        }))
      );
    }
  }, [wishlist]);

  const goToProductDetails = (product) => {
    navigate('/Cat', { state: { product } });
  };


  const handleToggleWishlist = (product) => {
    const updatedProducts = localProducts.map(item =>
      item.id === product.id ? { ...item, liked: !item.liked } : item
    );
    
    setLocalProducts(updatedProducts);
    
    if (toggleWishlist) {
      toggleWishlist(product);
    }

    // إذا كان المنتج أصبح مفضلاً، الانتقال إلى صفحة Cat بعد تأخير بسيط
    
  };

  const handleAddToCart = (product) => {
    if (addToCart) {
      const productToAdd = {
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        quantity: product.quantity || 1
      };
      addToCart(productToAdd);
      
      const addBtn = document.querySelector(`.add-btn-${product.id}`);
      if (addBtn) {
        addBtn.classList.add('added');
        setTimeout(() => {
          addBtn.classList.remove('added');
        }, 1500);
      }
    }
  };

  const handleViewImage = (product) => {
    setSelectedImage(product.image);
    setShowImageModal(true);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
    setSelectedImage(null);
  };

  const formatPrice = (price) => {
    return price.toLocaleString('ar-EG') + ' ج.م';
  };

  return (
    <section className="flower-shop">
      <div className="flower-header">
        <div className="flower-header-content">
          <h2 className="flower-title">ورودنا تروي قصة حب</h2>
          <p className="flower-subtitle">اكتشف أجمل الباقات والعطور التي تعبر عن مشاعرك بأرقى الطرق</p>
        </div>
      </div>

      <div className="flower-products-grid">
        {localProducts.map((product) => (
          <div key={product.id} className="flower-product-card">
            <div className="flower-badge">{product.category}</div>
            <div className="flower-image-container">
              <img src={product.image} alt={product.title} className="flower-product-image" />
              <div className="flower-overlay">
                <div className="flower-actions">
                  <button 
                    className={`flower-action-btn flower-wishlist-btn ${product.liked ? 'active' : ''}`}
                    onClick={() => handleToggleWishlist(product)}
                  >
                    {product.liked ? <FaHeart color="#e63946" /> : <FaRegHeart />}
                  </button>
                  <button 
                    className="flower-action-btn flower-view-btn"
                    onClick={() => handleViewImage(product)}
                  >
                    <FaEye />
                  </button>
                </div>
                <button 
                  className="flower-purchase-btn" 
                  onClick={() => goToProductDetails(product)}
                >
                  <FaShoppingCart className="purchase-icon" />
                  <span>إتمام الشراء</span>
                </button>
              </div>
            </div>
            
            <div className="flower-card-content">
              <div className="flower-product-meta">
                <div className="flower-product-rating">
                  <FaStar className="flower-star-icon" />
                  <span>{product.rating}</span>
                </div>
              </div>
              
              <h3 className="flower-product-title">{product.title}</h3>
              <p className="flower-product-description">{product.description}</p>
              
              <div className="flower-product-footer">
                <div className="flower-price-container">
                  <span className="flower-current-price">{formatPrice(product.price)}</span>
                  <span className="flower-old-price">{formatPrice(product.oldPrice)}</span>
                </div>
                <button 
                  className={`flower-add-btn add-btn-${product.id}`}
                  onClick={() => handleAddToCart(product)}
                >
                  <FaPlus />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* نافذة عرض الصورة */}
      {showImageModal && (
        <div className="image-modal-overlay" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeImageModal}>
              <FaTimes />
            </button>
            <img src={selectedImage} alt="عرض الصورة" className="modal-image" />
          </div>
        </div>
      )}
    </section>
  );
};

export default products;