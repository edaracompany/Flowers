import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaHeart, FaRegHeart, FaFilter, FaSearch, FaStar, FaLeaf } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import './Hos.css';


const Hos = ({ addToCart, toggleWishlist, cart, wishlist, category: propCategory }) => {
  const navigate = useNavigate();
  const { category: paramCategory } = useParams();
  
  // تحديد الفئة بناءً على المعامل أو البارامتر في الرابط
  const initialCategory = propCategory || paramCategory || 'الكل';
  // بيانات منتجات الورود (جميع الفئات)
  const allProducts = [
    // ورد طبيعي - أحمر
    { 
      id: 101, 
      name: 'باقة ورد طبيعي فاخرة', 
      category: 'ورد طبيعي', 
      color: 'أحمر',
      price: 350, 
      liked: false, 
      image: 'https://www.fnp.ae/images/pr/x/v20200306160254/romantic-bunch-of-roses_2.jpg',
      availableSizes: ['صغيرة', 'متوسطة', 'كبيرة'],
      premium: true,
      season: 'جميع الفصول'
    },
    
    // ورد طبيعي - وردي
    { 
      id: 102, 
      name: 'باقة ورد جوري', 
      category: 'ورد طبيعي', 
      color: 'وردي',
      price: 250, 
      liked: false, 
      image: 'https://i2.fnp.ae/images/pr/x/v20230121175653/50-dark-pink-roses-bouquet_2.jpg',
      availableSizes: ['صغيرة', 'متوسطة'],
      premium: false,
      season: 'ربيع'
    },
    
    // ورد طبيعي - أبيض
    { 
      id: 103, 
      name: 'باقة ورد أبيض نقي', 
      category: 'ورد طبيعي', 
      color: 'أبيض',
      price: 300, 
      liked: false, 
      image: 'https://cdn.shopify.com/s/files/1/0684/7433/9577/files/white-rose-bouquet-for-ramadan_2_e469d302-d93e-42ea-83e3-26fa64f5527c.jpg?v=1711802746',
      availableSizes: ['صغيرة', 'متوسطة', 'كبيرة'],
      premium: true,
      season: 'جميع الفصول'
    },
    // ورد طبيعي - أصفر
    { 
      id: 104, 
      name: 'باقة ورد أصفر مشرق', 
      category: 'ورد طبيعي', 
      color: 'أصفر',
      price: 280, 
      liked: false, 
      image: 'https://dicentra.ua/assets/images/products/4831/2fe754cde6fa89408933753533e9a17c7e2cd186.jpg',
      availableSizes: ['صغيرة', 'متوسطة'],
      premium: false,
      season: 'صيف'
    },
    
    // ورد صناعي - أزرق
    { 
      id: 201, 
      name: 'باقة ورد صناعي فاخرة', 
      category: 'ورد صناعي', 
      color: 'أزرق',
      price: 180, 
      liked: false, 
      image: 'https://www.tuttamilano.it/img/vetrina/18513/b1732a01-ca09-43ed-9c92-1491792a5d42.jpg',
      availableSizes: ['صغيرة', 'متوسطة', 'كبيرة'],
      premium: false,
      season: 'دائم'
    },
    
    // هدايا وورد - أحمر
    { 
      id: 301, 
      name: 'باقة ورد مع شوكولاتة', 
      category: 'هدايا وورد', 
      color: 'أحمر',
      price: 450, 
      liked: false, 
      image: 'https://www.fnp.ae/images/pr/x/v20230915171511/20-red-roses-hand-bouquet-and-chocolates_1.jpg',
      availableSizes: ['صغيرة', 'متوسطة', 'كبيرة'],
      premium: true,
      season: 'جميع الفصول'
    },
    
    // اكسسوارات ورد - شفاف
    { 
      id: 401, 
      name: 'مزهرية زجاجية فاخرة', 
      category: 'اكسسوارات ورد', 
      color: 'شفاف',
      price: 320, 
      liked: false, 
      image: 'https://i.pinimg.com/originals/12/21/fc/1221fc4dc2e2050774f43fbd48b89382.jpg',
      availableSizes: ['صغيرة', 'متوسطة', 'كبيرة'],
      premium: false,
      season: 'دائم'
    },
    
    // باقات مناسبات - أبيض
    { 
      id: 501, 
      name: 'باقة زفاف فاخرة', 
      category: 'باقات مناسبات', 
      color: 'أبيض',
      price: 890, 
      liked: false, 
      image: 'https://i.pinimg.com/originals/cd/18/e9/cd18e9bb59f58eb932dbca6097cf0e3c.jpg',
      availableSizes: ['كبيرة'],
      premium: true,
      season: 'جميع الفصول'
    },
    
    // ورد مجفف - طبيعي
    { 
      id: 601, 
      name: 'باقة ورد مجفف أنيقة', 
      category: 'ورد مجفف', 
      color: 'طبيعي',
      price: 290, 
      liked: false, 
      image: 'https://floristpv.com/wp-content/uploads/IMG-6504-823x1024.jpg',
      availableSizes: ['صغيرة', 'متوسطة'],
      premium: false,
      season: 'دائم'
    }
  ];

  const [products, setProducts] = useState(allProducts);
  const [priceRange, setPriceRange] = useState([180, 890]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedColor, setSelectedColor] = useState('الكل');
  const [sortOption, setSortOption] = useState('default');
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  // التصنيفات الفريدة
  const categories = ['الكل', ...new Set(allProducts.map(product => product.category))];
  
  // الألوان الفريدة (6 ألوان رئيسية)
  const colors = ['الكل', 'أحمر', 'وردي', 'أبيض', 'أصفر', 'أزرق', 'طبيعي'];

  // عند تغيير المعامل category، قم بتحديث الفئة المحددة
  useEffect(() => {
    if (propCategory) {
      setSelectedCategory(propCategory);
    } else if (paramCategory) {
      setSelectedCategory(paramCategory);
    }
  }, [propCategory, paramCategory]);

  // تصفية المنتجات حسب السعر والفئة واللون والبحث
  useEffect(() => {
    let filtered = allProducts.filter(
      product => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    if (selectedCategory !== 'الكل') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (selectedColor !== 'الكل') {
      filtered = filtered.filter(product => product.color === selectedColor);
    }

    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // ترتيب المنتجات
    if (sortOption === 'lowToHigh') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'highToLow') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'premium') {
      filtered.sort((a, b) => b.premium - a.premium);
    }

    setProducts(filtered);
    setCurrentPage(1);
  }, [priceRange, selectedCategory, selectedColor, sortOption, allProducts, searchQuery]);

  // إضافة/إزالة من المفضلة
  const handleToggleWishlist = (productId) => {
    const updatedProducts = products.map(product => 
      product.id === productId ? { ...product, liked: !product.liked } : product
    );
    setProducts(updatedProducts);
    
    const product = allProducts.find(p => p.id === productId);
    toggleWishlist(product);
  };

// الترقيم الصفحي
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(products.length / itemsPerPage);

 // تغيير الصفحة
  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    // التمرير إلى أعلى الصفحة عند تغيير الصفحة
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // دالة الانتقال لصفحة المنتج
  const goToProductDetails = (product) => {
    navigate('/cat', { 
      state: { 
        product: {
          id: product.id,
          title: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          oldPrice: Math.round(product.price * 1.2),
          details: `باقة ${product.name} عالية الجودة من ${product.category}. مناسبة للمناسبات الخاصة والهدايا.`,
          colors: [getColorCode(product.color)],
          rating: 4.5
        }
      } 
    });
  };

  // دالة للحصول على لون CSS من اسم اللون
  const getColorCode = (colorName) => {
    const colorMap = {
      'أحمر': '#ff0000',
      'وردي': '#ff69b4',
      'أبيض': '#ffffff',
      'أصفر': '#ffff00',
      'أزرق': '#0000ff',
      'أخضر': '#008000',
      'كريمي': '#fffdd0',
      'ذهبي': '#ffd700',
      'فضي': '#c0c0c0',
      'طبيعي': '#8b4513',
      'شفاف': 'rgba(255,255,255,0.7)',
      'أسود': '#000000'
    };
    return colorMap[colorName] || '#cccccc';
  };

  return (
    <div className="flower-store-container">
      <div className="flower-store-header">
        <div className="flower-header-content">
          <h1>
            <FaLeaf className="leaf-icon" />
            {selectedCategory === 'الكل' && selectedColor === 'الكل' 
              ? 'متجر الورود الملكي' 
              : `${selectedCategory !== 'الكل' ? selectedCategory : ''} ${selectedColor !== 'الكل' ? selectedColor : ''}`}
            <FaLeaf className="leaf-icon" />
          </h1>
          <p className="flower-subtitle">اكتشف تشكيلتنا الحصرية من الورود والهدايا</p>
        </div>
        
        <div className="flower-search-bar">
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="ابحث عن ورد أو هدية..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flower-search-input"
            />
          </div>
        </div>
        
        <div className="flower-filter-controls">
          <div className="flower-filter-section">
            <FaFilter className="flower-filter-icon" />
            <span>الفرز:</span>
            <select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="flower-sort-select"
            >
              <option value="default">الترتيب الافتراضي</option>
              <option value="lowToHigh">أدنى سعر</option>
              <option value="highToLow">أعلى سعر</option>
              <option value="premium">الأكثر تميزاً</option>
            </select>
          </div>
          
          <div className="flower-filter-section">
            <span>نطاق السعر:</span>
            <div className="price-range-container">
              <input
                type="range"
                min="180"
                max="890"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                className="flower-price-slider"
              />
              <span className="price-range-value">EGP{priceRange[0].toLocaleString()} - EGP{priceRange[1].toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flower-filter-section">
            <span>العرض:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(parseInt(e.target.value))}
              className="flower-items-per-page"
            >
              <option value={9}>9</option>
              <option value={12}>12</option>
              <option value={18}>18</option>
              <option value={24}>24</option>
            </select>
            <span>لكل صفحة</span>
          </div>
        </div>
      </div>

      <div className="flower-store-content">
        <div className="flower-categories-sidebar">
          <h3>الألوان</h3>
          <div className="color-filters">
            {colors.map((color, index) => (
              <div 
                key={index}
                className={`color-filter-item ${selectedColor === color ? 'active' : ''}`}
                onClick={() => setSelectedColor(color)}
              >
                <div 
                  className="color-circle-large"
                  style={{ backgroundColor: color === 'الكل' ? 'var(--primary-pink)' : getColorCode(color) }}
                ></div>
                <span>{color}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flower-products-list">
          <div className="flower-products-grid">
            {currentItems.map((product) => (
              <div key={product.id} className="flower-product-card">
                
                <div className="product-badge">جديد</div>
                {product.premium && <div className="flower-premium-badge">متميز</div>}
                
                <div className="flower-product-image-container">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="flower-product-image"
                  />
                  <div className="flower-product-actions">
                    <button 
                      className="flower-wishlist-btn"
                      onClick={() => handleToggleWishlist(product.id)}
                    >
                      {product.liked ? <FaHeart color="#e91e63" /> : <FaRegHeart />}
                    </button>
                  </div>
                  <button 
                    className="flower-add-to-cart-btn" 
                    onClick={() => goToProductDetails(product)}
                  >
                    إتمام الشراء
                  </button>
                </div>
                <div className="flower-product-details">
                  <h3 className="flower-product-title">{product.name}</h3>
                  <p className="flower-product-category">{product.category}</p>
                  
                  {/* لون المنتج */}
                  <div className="flower-color-options">
                    <span className="color-label">اللون:</span>
                    <div className="color-circles">
                      <div 
                        className="color-circle"
                        style={{ backgroundColor: getColorCode(product.color) }}
                        title={product.color}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flower-product-price">EGP{product.price.toLocaleString()}</div>
                  <div className="flower-product-rating">
                    <FaStar className="flower-star-icon" />
                    <FaStar className="flower-star-icon" />
                    <FaStar className="flower-star-icon" />
                    <FaStar className="flower-star-icon" />
                    <FaStar className="flower-star-icon" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {products.length === 0 && (
            <div className="flower-no-products">
              <h3>لا توجد منتجات تطابق معايير البحث</h3>
              <p>جرب تغيير الفلتر أو اختيار قسم آخر</p>
            </div>
          )}

          {products.length > 0 && (
            <>
              <div className="flower-pagination">
                <button
                  onClick={() => paginate(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="pagination-arrow"
                >
                  &#8249;
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={currentPage === number ? 'flower-active' : ''}
                  >
                    {number}
                  </button>
                ))}
                
                <button
                  onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="pagination-arrow"
                >
                  &#8250;
                </button>
              </div>

              <div className="flower-showing-results">
                عرض {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, products.length)} من أصل {products.length} نتيجة
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hos;