import React, { useState } from 'react';
import './Twasl.css';

const Twasl = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا يمكنك إضافة منطق إرسال النموذج
    console.log('تم إرسال النموذج:', formData);
    alert('شكراً لتواصلكم معنا! سنرد عليكم في أقرب وقت.');
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="section-header">
          <h2>تواصل <span>معنا</span></h2>
          <p>يسعدنا تواصلكم معنا، نحن هنا لخدمتكم على مدار الساعة</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>معلومات التواصل</h3>
            
            <div className="info-item">
              <div className="info-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="info-text">
                <h4>عنوان المتجر</h4>
                <p>شارع الورود، عمارة ١٢٣، الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <i className="fas fa-phone"></i>
              </div>
              <div className="info-text">
                <h4>هاتفنا</h4>
                <p>+966 12 345 6789</p>
                <p>+966 98 765 4321</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="info-text">
                <h4>البريد الإلكتروني</h4>
                <p>info@rose-store.com</p>
                <p>support@rose-store.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="info-text">
                <h4>ساعات العمل</h4>
                <p>السبت إلى الخميس: 8 صباحاً - 10 مساءً</p>
                <p>الجمعة: 4 مساءً - 11 مساءً</p>
              </div>
            </div>
            
            <div className="social-media">
              <h4>تابعونا على وسائل التواصل</h4>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social-icon">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="social-icon">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="social-icon">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="#" className="social-icon">
                  <i className="fab fa-snapchat-ghost"></i>
                </a>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h3>أرسل لنا رسالة</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name" 
                  placeholder="الاسم الكامل" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
                <i className="fas fa-user"></i>
              </div>
              
              <div className="form-group">
                <input 
                  type="email" 
                  name="email" 
                  placeholder="البريد الإلكتروني" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
                <i className="fas fa-envelope"></i>
              </div>
              
              <div className="form-group">
                <input 
                  type="tel" 
                  name="phone" 
                  placeholder="رقم الهاتف" 
                  value={formData.phone}
                  onChange={handleChange}
                  required 
                />
                <i className="fas fa-phone"></i>
              </div>
              
              <div className="form-group">
                <textarea 
                  name="message" 
                  placeholder="رسالتك..." 
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <i className="fas fa-comment"></i>
              </div>
              
              <button type="submit" className="submit-btn">
                <i className="fas fa-paper-plane"></i>
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
        
        <div className="map-container">
          <h3>موقعنا على الخريطة</h3>
          <div className="map-placeholder">
            <i className="fas fa-map-marked-alt"></i>
            <p>خريطة تفاعلية توضح موقع متجرنا</p>
            <button className="map-btn">عرض الخريطة الكاملة</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Twasl;