import React from 'react';
import { motion } from 'framer-motion';
import styles from './ContentSection.module.css';

const ContentSection = ({
  heading = "Tomorrow should be better than today",
  description = "We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.",
  linkText = "Read more",
  imageSrc = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  reverse = false,
  variant = 1 // 1 for first section, 2 for second section
}) => {
  return (
    <motion.section 
      className={`${styles.section} ${reverse ? styles.reverse : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className={styles.textContent}>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.description}>{description}</p>
        {linkText && (
          <a href="#more" className={styles.link}>
            {linkText}
            <span className={styles.linkArrow}>→</span>
          </a>
        )}
      </div>

      <div className={styles.imageContent}>
        
        {/* Soft layered background blob (Only on variant 1) */}
        {variant === 1 && (
          <div className={styles.layeredCircleBg}></div>
        )}
        
        {/* Red Triangles - Positioned differently based on variant */}
        <svg className={`${styles.floatingTriangle} ${variant === 1 ? styles.triVar1 : styles.triVar2}`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,10 90,90 10,90" fill="#ff7675" />
        </svg>

        {/* Floating purple shape (Only on variant 2) */}
        {variant === 2 && (
          <div className={styles.purpleShape}></div>
        )}

        {/* Localized Image Glow */}
        <div className={variant === 1 ? styles.localGlowPink : styles.localGlowPurple}></div>
        
        <div 
          className={styles.circularImage} 
          style={{ backgroundImage: `url(${imageSrc})` }}
        />
      </div>
    </motion.section>
  );
};

export default ContentSection;
