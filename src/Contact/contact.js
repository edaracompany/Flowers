import React from 'react';
import './contact.css';

const Contact = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="section-header">
          <h2>من <span>نحن</span></h2>
          <p>نحن متجر الورود الذي يحول مناسباتكم إلى ذكريات لا تنسى</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>قصتنا ورسالتنا</h3>
            <p>
              منذ تأسيسنا في عام 2010، ونحن نعمل بشغف لتقديم أجمل الورود وأعلى 
              جودة لعملائنا الكرام. نعتقد أن الورود ليست مجرد نباتات، بل هي 
              رسائل حب وتقدير تعبر عن المشاعر بأجمل طريقة.
            </p>
            <p>
              نحرص على اختيار أفضل أنواع الورود من حول العالم، ونقدمها 
              بترتيبات فنية مبتكرة تناسب جميع المناسبات. فريقنا من خبراء 
              الزهور يعمل بدقة وعناية لضمان رضاكم الكامل.
            </p>
            
            <div className="stats-container">
              <div className="stat">
                <div className="stat-icon">
                  <i className="fas fa-shopping-cart"></i>
                </div>
                <h4>+5000</h4>
                <p>باقة ورد مباعة</p>
              </div>
              <div className="stat">
                <div className="stat-icon">
                  <i className="fas fa-heart"></i>
                </div>
                <h4>+1200</h4>
                <p>عميل سعيد</p>
              </div>
              <div className="stat">
                <div className="stat-icon">
                  <i className="fas fa-award"></i>
                </div>
                <h4>+5</h4>
                <p>جوائز تميز</p>
              </div>
            </div>
            
            <button className="cta-button">
              <i className="fas fa-phone-alt"></i>
              اتصل بنا الآن
            </button>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder">
              <div className="rose-animation">
                <div className="rose">
                  <div className="petals">
                    <div className="petal p1"></div>
                    <div className="petal p2"></div>
                    <div className="petal p3"></div>
                    <div className="petal p4"></div>
                    <div className="petal p5"></div>
                    <div className="petal p6"></div>
                  </div>
                  <div className="stem"></div>
                  <div className="leaf l1"></div>
                  <div className="leaf l2"></div>
                </div>
              </div>
              <div className="floating-roses">
                <div className="small-rose"></div>
                <div className="small-rose"></div>
                <div className="small-rose"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;