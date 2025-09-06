import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CategoryFilter.css';

const CategoryFilter = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    {
      image: "https://realflowers.ae/wp-content/uploads/2015/07/special-bouquet.png",
      title: "باقات ورد طبيعي فاخرة",
      subtitle: "اكتشف تشكيلتنا الحصرية من الورود الطبيعية ذات الجودة العالية",
      buttonText: "تسوق الآن",
      category: "ورد طبيعي",
      color: "#e91e63"
    },
    {
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7",
      title: "ورود صناعية دائمة الجمال",
      subtitle: "استمتع بجمال الورود التي لا تذبل مع تشكيلتنا المميزة",
      buttonText: "اكتشف الورود الصناعية",
      category: "ورد صناعي",
      color: "#4caf50"
    },
    {
      image: "https://i.pinimg.com/originals/23/ac/b5/23acb5f26e4f2ee4c0094d7849b90bbb.jpg",
      title: "هدايا وورود بتصاميم فريدة",
      subtitle: "قدم هدايا مميزة تجمع بين جمال الورود وأناقة التغليف",
      buttonText: "شاهد الهدايا",
      category: "هدايا وورد",
      color: "#2196f3"
    },
    {
      image: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07",
      title: "باقات مناسبات خاصة",
      subtitle: "خصص باقاتنا الفاخرة لمناسباتك الخاصة والأعياد",
      buttonText: "استكشف الباقات",
      category: "باقات مناسبات",
      color: "#9c27b0"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToShop = (category) => {
    navigate('/hos', { state: { category } });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="flower-hero-section">
      <div className="flower-hero-slides">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`flower-hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div 
              className="flower-slide-background" 
              style={{ backgroundImage: `url(${slide.image})` }}
            ></div>
            
            <div className="flower-overlay"></div>
            
            <div className="flower-slide-container">
              <div className="flower-slide-content">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <button 
                  onClick={() => goToShop(slide.category)} 
                  className="flower-hero-btn"
                  style={{ backgroundColor: slide.color }}
                >
                  {slide.buttonText}
                  <span className="flower-btn-icon">→</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flower-slide-controls">
        <button className="flower-control-btn prev" onClick={prevSlide}>
          ‹
        </button>
        <div className="flower-slide-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`flower-indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
        <button className="flower-control-btn next" onClick={nextSlide}>
          ›
        </button>
      </div>

     
    </div>
  );
};

export default CategoryFilter;