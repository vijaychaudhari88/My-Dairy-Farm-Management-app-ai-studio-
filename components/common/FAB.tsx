import React from 'react';
import { Plus } from 'lucide-react';

interface FABProps {
  onOpen: () => void;
}

export default function FAB({ onOpen }: FABProps) {
  return (
    <button
      onClick={onOpen}
      className="fixed bottom-20 right-4 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center z-30 hover:bg-blue-700 active:bg-blue-800 transition-transform duration-200 ease-in-out transform hover:scale-110 active:scale-100"
      aria-label="Quick Actions"
    >
      <Plus className="w-8 h-8" />
    </button>
  );
}