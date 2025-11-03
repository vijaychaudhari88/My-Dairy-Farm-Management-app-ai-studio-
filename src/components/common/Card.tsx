import React from 'react';

interface CardProps {
  // FIX: Made children optional to fix error in AnimalCard.tsx
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className = '', onClick }: CardProps) {
  const clickableStyles = onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : '';
  
  return (
    <div
      className={`bg-white rounded-lg shadow border border-gray-200 p-4 ${clickableStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}