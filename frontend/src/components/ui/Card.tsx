import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  glowOnHover?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  glowOnHover = true,
  ...props 
}) => {
  return (
    <motion.div
      whileHover={glowOnHover ? { scale: 1.02 } : undefined}
      className={`glass rounded-xl p-6 transition-all duration-300 ${
        glowOnHover ? 'hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] hover:border-accent/30' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
