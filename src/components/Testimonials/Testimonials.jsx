import React from 'react';
import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';

const Testimonials = () => {
  return (
    <motion.section 
      className={styles.testimonialsSection}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className={styles.heading}>
        <span className="highlightGreen">What</span> our customer says <span className="underlineYellow">About Us</span>
      </h2>

      <div className={styles.curvedBgPath}>
        <svg width="600" height="200" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 100C150 -50 450 250 600 100" stroke="#fef08a" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      <div className={styles.cardContainer}>
        {/* Decorative user images positioned absolutely around the card */}
        <div className={`${styles.userImage} ${styles.img1}`}></div>
        <div className={`${styles.userImage} ${styles.img2}`}></div>
        <div className={`${styles.userImage} ${styles.img3}`}></div>
        <div className={`${styles.userImage} ${styles.img4}`}></div>
        <div className={`${styles.userImage} ${styles.img5}`}></div>
        <div className={`${styles.userImage} ${styles.img6}`}></div>

        <div className={styles.testimonialCard}>
          <div className={styles.quoteContent}>
            <svg className={styles.quoteStart} width="80" height="80" viewBox="0 0 24 24" fill="#cbd5e1" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.017 21L16.439 16.5C14.819 16.5 13.5 15.18 13.5 13.5C13.5 11.82 14.819 10.5 16.439 10.5C18.059 10.5 19.378 11.82 19.378 13.5C19.378 16.5 17.069 21 14.017 21ZM5.517 21L7.939 16.5C6.319 16.5 5 15.18 5 13.5C5 11.82 6.319 10.5 7.939 10.5C9.559 10.5 10.878 11.82 10.878 13.5C10.878 16.5 8.569 21 5.517 21Z" />
            </svg>
            
            <p className={styles.testimonialText}>
              Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch.
            </p>

            <svg className={styles.quoteEnd} width="80" height="80" viewBox="0 0 24 24" fill="#cbd5e1" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.017 21L16.439 16.5C14.819 16.5 13.5 15.18 13.5 13.5C13.5 11.82 14.819 10.5 16.439 10.5C18.059 10.5 19.378 11.82 19.378 13.5C19.378 16.5 17.069 21 14.017 21ZM5.517 21L7.939 16.5C6.319 16.5 5 15.18 5 13.5C5 11.82 6.319 10.5 7.939 10.5C9.559 10.5 10.878 11.82 10.878 13.5C10.878 16.5 8.569 21 5.517 21Z" />
            </svg>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Testimonials;
