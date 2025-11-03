import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from '../../hooks/useTranslation';
import { X, Home, Beef, Calendar, DollarSign, BarChart2, Settings, HelpCircle, Droplet, Activity, Heart, Bell } from 'lucide-react';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HamburgerMenu({ isOpen, onClose }: HamburgerMenuProps) {
  const { t } = useTranslation();

  const menuItems = [
    { to: "/", icon: Home, label: t('navHome') },
    { to: "/tasks", icon: Bell, label: t('tasksReminders') },
    { to: "/animals", icon: Beef, label: t('allAnimals') },
    { to: "/breeding", icon: Heart, label: t('breedingRecords') },
    { to: "/health", icon: Activity, label: t('healthRecords') },
    { to: "/milk", icon: Droplet, label: t('milkProduction') },
    { to: "/finance", icon: DollarSign, label: t('financial') },
    { to: "/reports", icon: BarChart2, label: t('reportsAnalytics') },
    { to: "/settings", icon: Settings, label: t('settings') },
    { to: "/help", icon: HelpCircle, label: t('helpSupport') },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 w-72 bg-white dark:bg-gray-800 shadow-xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t('menuTitle')}</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" aria-label={t('closeMenu')}>
            <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
        <nav className="p-2">
          <ul>
            {menuItems.map(item => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) => `flex items-center gap-3 p-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-semibold' : ''}`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
