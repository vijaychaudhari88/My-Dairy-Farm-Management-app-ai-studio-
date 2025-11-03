import React from 'react';

interface PageLayoutProps {
  title: string;
  // FIX: Made children optional to resolve a typing issue where TypeScript incorrectly reports the prop as missing.
  children?: React.ReactNode;
}

export default function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <div className="p-4 h-full flex flex-col">
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      {children}
    </div>
  );
}