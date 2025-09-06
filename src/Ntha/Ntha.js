import React from 'react';
import './Ntha.css';
import { FaFacebook, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope, FaHeart, FaLeaf } from 'react-icons/fa';

const Ntha = () => {
  return (
    <footer className="flower-footer">
      <div className="flower-footer-container">
        {/* القسم العلوي */}
        <div className="flower-footer-top">
          <div className="flower-footer-about">
            <div className="flower-logo">
              <FaLeaf className="leaf-icon" />
              <h3>ورودنا</h3>
            </div>
            <p>
              نقدم أجمل الباقات والورود الفاخرة التي تعبر عن مشاعركم بأرقى الطرق، بجودة عالية وتصميمات مبتكرة
            </p>
            <div className="flower-social-icons">
              <a href="#" className="flower-social-link"><FaFacebook /></a>
              <a href="#" className="flower-social-link"><FaInstagram /></a>
              <a href="#" className="flower-social-link"><FaTwitter /></a>
            </div>
          </div>

          <div className="flower-footer-links">
            <h3>روابط سريعة</h3>
            <ul>
              <li><a href="/"><span className="flower-link-icon">→</span> الرئيسية</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> باقات ورد طبيعي</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> باقات ورد صناعي</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> هدايا تكميلية</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> العروض الخاصة</a></li>
            </ul>
          </div>

          <div className="flower-footer-categories">
            <h3>تصنيفات المنتجات</h3>
            <ul>
              <li><a href="/hos"><span className="flower-link-icon">→</span> باقات زفاف</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> باقات خطوبة</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> باقات أعياد الميلاد</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> باقات مناسبات</a></li>
              <li><a href="/hos"><span className="flower-link-icon">→</span> باقات تعزية</a></li>
            </ul>
          </div>

          <div className="flower-footer-branches">
            <h3>فروعنا</h3>
            <div className="flower-branches-list">
              <div className="flower-branch-item">
                <FaMapMarkerAlt className="branch-icon" />
                <span>القاهرة: 5 شارع حورس متفرع من شارع الأهرام - روكسي - مصر الجديدة</span>
              </div>
              <div className="flower-branch-item">
                <FaMapMarkerAlt className="branch-icon" />
                <span>طنطا: 9 حسان بن ثابت أمام كوافير فرح وبجوار محل كارينا</span>
              </div>
              <div className="flower-branch-item">
                <FaMapMarkerAlt className="branch-icon" />
                <span>المحلة الكبرى: شارع شكري القوتلي - أمام كنتاكي</span>
              </div>
              <div className="flower-branch-item">
                <FaMapMarkerAlt className="branch-icon" />
                <span>المنصورة: توشكي أمام ستاد جامعة المنصورة بجوار جيم profit</span>
              </div>
              <div className="flower-branch-item">
                <FaMapMarkerAlt className="branch-icon" />
                <span>الفرع الرئيسي القاهرة: عباس العقاد - 8 شارع عبد العظيم الغلمي</span>
              </div>
            </div>
          </div>
        </div>

        {/* الخط الفاصل */}
        <div className="flower-divider"></div>

        {/* القسم السفلي */}
        <div className="flower-footer-bottom">
          <p>© {new Date().getFullYear()} متجر ورودنا. جميع الحقوق محفوظة</p>
          <div className="flower-contact-info">
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>+20 123 456 7890</span>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span>info@worodna.com</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Ntha;