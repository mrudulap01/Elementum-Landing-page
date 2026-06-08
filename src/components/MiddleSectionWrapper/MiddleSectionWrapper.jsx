import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './MiddleSectionWrapper.module.css';

const MiddleSectionWrapper = ({ children }) => {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={styles.wrapper} ref={containerRef}>
      {/* Massive ambient background glows */}
      <div className={styles.glowPink}></div>
      <div className={styles.glowPurple}></div>

      {/* The continuous organic SVG line spanning all sections */}
      <div className={styles.svgContainer}>
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="lineShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#fca5a5" floodOpacity="0.3" />
            </filter>
          </defs>
          <motion.path 
            d="M 85,5 
               C 85,35 15,20 15,50 
               C 15,80 80,65 50,100" 
            stroke="#fca5a5" 
            strokeWidth="0.4" 
            strokeLinecap="round"
            fill="none"
            filter="url(#lineShadow)"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: shouldReduceMotion ? 1 : 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 2.5, ease: "easeOut" }}
          />
        </svg>
      </div>

      {/* Content rendered on top */}
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default MiddleSectionWrapper;
