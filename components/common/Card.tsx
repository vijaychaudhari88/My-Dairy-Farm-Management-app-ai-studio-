import React from 'react';

interface CardProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className = '', onClick }: CardProps) {
  const clickableStyles = onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : '';
  
  return (
    <div
      className={`bg-card rounded-lg shadow border border-border p-4 ${clickableStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}