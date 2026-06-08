import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  // Smooth spring physics for interpolation matching a high-end agency feel
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device supports fine pointer (mouse/trackpad)
    const checkIsDesktop = () => {
      setIsDesktop(window.matchMedia('(pointer: fine)').matches);
    };
    
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);

    const moveCursor = (e) => {
      // Center the 20px cursor precisely on the mouse pointer
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      // Detect if we are hovering an interactive element
      const isInteractive = target.closest('button') || 
                            target.closest('a') || 
                            target.closest('input') || 
                            target.closest('[role="button"]') ||
                            target.closest('.avatar') ||
                            target.closest('.serviceRow') ||
                            window.getComputedStyle(target).cursor === 'pointer';
                            
      setIsHovered(!!isInteractive);
    };

    if (isDesktop) {
      window.addEventListener('mousemove', moveCursor);
      window.addEventListener('mouseover', handleMouseOver);
      document.body.classList.add('custom-cursor-active');
    }

    return () => {
      window.removeEventListener('resize', checkIsDesktop);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [cursorX, cursorY, isDesktop]);

  if (!isDesktop) return null;

  return (
    <motion.div
      className={styles.cursor}
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
      animate={{
        scale: isHovered ? 2.5 : 1,
        backgroundColor: isHovered ? 'rgba(0, 0, 0, 0.05)' : 'rgba(17, 17, 17, 0.4)',
        borderColor: isHovered ? 'rgba(17, 17, 17, 0.2)' : 'rgba(17, 17, 17, 0)',
        borderWidth: isHovered ? '1px' : '0px',
        borderStyle: 'solid'
      }}
      transition={{ type: "tween", ease: "backOut", duration: 0.3 }}
    />
  );
};

export default CustomCursor;
