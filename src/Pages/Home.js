import React, { useRef } from 'react';
import './Home.css';
import { FaTruck, FaHeadset, FaGlobeAfrica, FaExchangeAlt, FaCrown, FaGem, FaHeart, FaGift, FaAward } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';

const Home = () => {
  // إنشاء مرجع للكشف عن ظهور القسم في viewport
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  // تعريف الحركات للعناصر بسرعات أبطأ
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 40 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: 40 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const subtitleVariants = {
    hidden: { 
      opacity: 0, 
      y: 30 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        delay: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const services = [
    {
      icon: <FaTruck className="service-icon" />,
      title: "الشحن لجميع المحافظات والبلدان العربية",
      description: "خدمة شحن سريعة وآمنة لكل أنحاء الوطن العربي"
    },
    {
      icon: <FaHeadset className="service-icon" />,
      title: "دعم 24/7",
      description: "فريق دعم فني متاح على مدار الساعة لمساعدتك"
    },
    {
      icon: <FaGlobeAfrica className="service-icon" />,
      title: "جميع أنحاء الجمهورية",
      description: "توصيل لكل المحافظات والقرى بدون استثناء"
    },
    {
      icon: <FaExchangeAlt className="service-icon" />,
      title: "14 يوم استبدال واسترجاع",
      description: "ضمان استبدال أو استرجاع خلال أسبوعين من الشراء"
    },
    {
      icon: <FaGift className="service-icon" />,
      title: "تغليف هدايا فاخر",
      description: "تغليف مميز وملكي مناسب لأرقى الهدايا والمناسبات"
    },
    {
      icon: <FaHeart className="service-icon" />,
      title: "خدمة مخصصة",
      description: "تصميم باقات وتنسيقات خاصة حسب طلبك"
    }
  ];

  return (
    <section className="flower-services-section" ref={sectionRef}>
      <div className="flower-container">
        <motion.h2 
          className="flower-section-title"
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          خدماتنا <span className="flower-accent">الفاخرة</span>
        </motion.h2>
        
        <motion.p 
          className="flower-section-subtitle"
          variants={subtitleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          نقدم لكم تجربة تسوق استثنائية تليق بذوقكم الرفيع
        </motion.p>
        
        <motion.div 
          className="flower-services-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="flower-service-card"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                transition: { duration: 0.4 } 
              }}
            >
              <div className="flower-icon-container">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="flower-card-border"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Home;