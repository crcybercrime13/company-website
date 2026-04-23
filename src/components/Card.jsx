/**
 * Reusable Card Component
 * Uses Framer Motion for subtle hover animations and Tailwind for consistent surface styling.
 */
import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={`bg-surface-card rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-surface-section overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
