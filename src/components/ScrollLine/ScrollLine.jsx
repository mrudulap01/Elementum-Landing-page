import React from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';

const ScrollLine = () => {
  const shouldReduceMotion = useReducedMotion();
  
  // Track scroll over the entire page natively with no spring lag
  const { scrollYProgress } = useScroll(); 

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }}>
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 
          This path traces through the entire layout. 
          y goes from 0 to 100, mapping exactly to page scroll.
          It meanders left and right to connect sections naturally.
        */}
        <motion.path 
          d="
            M 50,0 
            C 90,10 80,20 20,30 
            C -20,40 100,50 80,60 
            C 60,70 10,80 50,100
          " 
          stroke="#ff7675" 
          strokeWidth="0.2" 
          strokeLinecap="round"
          fill="none"
          style={{ pathLength: shouldReduceMotion ? 1 : scrollYProgress }}
        />
      </svg>
    </div>
  );
};

export default ScrollLine;
