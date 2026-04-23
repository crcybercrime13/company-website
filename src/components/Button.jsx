/**
 * Reusable Button Component
 * Supporting multiple variants: primary (gradient), secondary (badge), outline, white, and danger.
 */
import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }) => {
  const baseStyles = 'px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 active:scale-95 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary-gradient text-white hover:shadow-xl hover:-translate-y-0.5',
    secondary: 'bg-primary-badge text-primary hover:bg-primary hover:text-white',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    white: 'bg-white text-text-heading hover:bg-surface-section shadow-md',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
