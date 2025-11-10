
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20 dark:border-slate-700/50 overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;