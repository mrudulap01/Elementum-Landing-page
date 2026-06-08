import React from 'react';
import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <motion.footer 
      className={styles.footer}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Column 1 */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Company</h3>
            <ul className={styles.linkList}>
              <li><a href="#home">Home</a></li>
              <li><a href="#studio">Studio</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Terms & Policies</h3>
            <ul className={styles.linkList}>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
              <li><a href="#explore">Explore</a></li>
              <li><a href="#accessibility">Accessibility</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Follow Us</h3>
            <ul className={styles.linkList}>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#linkedin">LinkedIn</a></li>
              <li><a href="#youtube">Youtube</a></li>
              <li><a href="#twitter">Twitter</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Contact Information</h3>
            <ul className={styles.linkList}>
              <li><a href="mailto:hello@elementum.agency">hello@elementum.agency</a></li>
              <li>+1 (555) 123-4567</li>
              <li>123 Creative Studio St.<br/>New York, NY 10001</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>©2023 Elementum. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
