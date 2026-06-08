import React, { useRef } from 'react';
import styles from './MiddleSectionWrapper.module.css';

const MiddleSectionWrapper = ({ children }) => {
  const containerRef = useRef(null);

  return (
    <div className={styles.wrapper} ref={containerRef}>
      {/* Massive ambient background glows */}
      <div className={styles.glowPink}></div>
      <div className={styles.glowPurple}></div>

      {/* Content rendered on top */}
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default MiddleSectionWrapper;
