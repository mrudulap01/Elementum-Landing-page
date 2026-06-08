import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const highlightVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "backOut" }
    }
  };

  return (
    <section className={styles.heroSection}>
      {/* Left side organic line */}
      <div className={styles.scribbleLeft}>
        <svg width="200" height="400" viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-30 50 C 60 100, 160 200, 40 280 C -40 340, 80 380, 50 420" stroke="#fbcfe8" strokeWidth="3" fill="none" />
        </svg>
      </div>

      <motion.div 
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className={styles.headline} variants={itemVariants}>
          The <span className={styles.underlineYellow}>thinkers</span> and<br />
          doers were <motion.span variants={highlightVariants} className={styles.highlightPink}>changing</motion.span><br />
          the <motion.span variants={highlightVariants} className={styles.highlightGreen}>status</motion.span> Quo with
        </motion.h1>
        
        <motion.p className={styles.subtext} variants={itemVariants}>
          We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you <span className={styles.underline}>refuse to play things safe.</span>
        </motion.p>

      </motion.div>

      {/* Avatars spanning full width, outside the constrained content box */}
      <motion.div className={styles.avatarContainer} variants={containerVariants} initial="hidden" animate="visible">
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av1}`}></motion.div>
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av2}`}></motion.div>
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av3}`}></motion.div>
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av4}`}></motion.div>
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av5}`}></motion.div>
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av6}`}></motion.div>
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av7}`}></motion.div>
        <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av8}`}></motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
