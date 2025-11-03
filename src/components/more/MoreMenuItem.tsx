import React from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface MoreMenuItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const MoreMenuItem: React.FC<MoreMenuItemProps> = ({ to, icon, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `flex items-center p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 ${isActive ? 'bg-blue-50' : ''}`}
    >
      <div className="flex-shrink-0 mr-4">
        {icon}
      </div>
      <div className="flex-1">
        <span className="text-base font-medium text-gray-800">{label}</span>
      </div>
      <div className="text-gray-400">
        <ChevronRight size={20} />
      </div>
    </NavLink>
  );
};

export default MoreMenuItem;
