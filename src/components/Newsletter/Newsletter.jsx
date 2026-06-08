import React from 'react';
import { motion } from 'framer-motion';
import styles from './Newsletter.module.css';

const Newsletter = () => {
  return (
    <motion.section 
      className={styles.newsletterSection}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className={styles.container}>
        {/* Decorative abstract line graphics */}
        <div className={styles.decorationTop}>
          <svg width="200" height="150" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 0 C 30 50, 60 100, 70 150" stroke="#fca5a5" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M80 0 C 70 50, 100 100, 110 150" stroke="#fca5a5" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M120 0 C 110 50, 140 100, 150 150" stroke="#fca5a5" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        
        <div className={styles.purpleHalfCircle}></div>

        <div className={styles.content}>
          <h2 className={styles.heading}>Subscribe to our newsletter</h2>
          <p className={styles.subheading}>To make your stay special and even more memorable</p>
          <button className={styles.subscribeBtn}>Subscribe Now</button>
        </div>
      </div>
    </motion.section>
  );
};

export default Newsletter;
