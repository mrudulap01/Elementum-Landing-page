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
      {/* Design Elements */}
      <div className={styles.abstractShape}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 0C77.6142 0 100 22.3858 100 50C100 77.6142 77.6142 100 50 100C22.3858 100 0 77.6142 0 50C0 22.3858 22.3858 0 50 0Z" fill="#fbcfe8" />
        </svg>
      </div>
      
      {/* Left side scribble */}
      <div className={styles.scribbleLeft}>
        <svg width="120" height="300" viewBox="0 0 120 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-10 20 C 60 50, 100 120, 20 180 C -40 240, 80 280, 50 320" stroke="#111111" strokeWidth="2.5" fill="none" />
          <path d="M-30 50 C 40 80, 120 150, 40 210 C -20 270, 60 310, 30 350" stroke="#fca5a5" strokeWidth="2.5" fill="none" />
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

        <motion.div className={styles.avatarContainer} variants={containerVariants}>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av1}`}></motion.div>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av2}`}></motion.div>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av3}`}></motion.div>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av4}`}></motion.div>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av5}`}></motion.div>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av6}`}></motion.div>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av7}`}></motion.div>
          <motion.div variants={itemVariants} className={`${styles.avatar} ${styles.av8}`}></motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
