import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './Services.module.css';

const servicesData = [
  {
    id: 1,
    category: "Office of multiple interest content",
    service: "Collaborative & partnership"
  },
  {
    id: 2,
    category: "The hanger US Air force digital experimental",
    service: "We talk about our weight"
  },
  {
    id: 3,
    category: "Delta faucet content, social, digital",
    service: "Piloting digital confidence",
    hasBadge: true
  }
];

const Services = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.section 
      className={styles.servicesSection}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className={styles.heading}>
        What we <span className="highlightGreen">can</span> <span className="underlineYellow">offer you!</span>
      </h2>
      
      {/* Decorative purple geometric shapes */}
      <div className={styles.geoShape1}></div>
      <div className={styles.geoShape2}></div>
      
      <motion.div 
        className={styles.servicesList}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {servicesData.map((item) => (
          <motion.div key={item.id} className={styles.serviceRow} variants={itemVariants}>
            <div className={styles.categoryWrap}>
              <span className={styles.category}>{item.category}</span>
            </div>
            
            <div className={styles.serviceWrap}>
              <h3 className={styles.serviceTitle}>
                {item.service}
                {item.hasBadge && (
                  <div className={styles.serviceBadge}>
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="50" cy="50" r="50" fill="#fef08a" />
                      <path d="M50 0 A50 50 0 0 1 100 50 L50 50 Z" fill="#111111" />
                      <path d="M100 50 A50 50 0 0 1 50 100 L50 50 Z" fill="#ff7675" />
                    </svg>
                  </div>
                )}
              </h3>
            </div>
            
            <div className={styles.arrowWrap}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.arrowIcon}>
                <path d="M5 12H19" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Services;
