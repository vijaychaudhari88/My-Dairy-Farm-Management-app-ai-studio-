import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Beef, Calendar, DollarSign, Menu as MoreIcon } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

export default function BottomNav() {
  const { t } = useTranslation();
  const commonStyle = "flex flex-col items-center justify-center flex-1 py-2 text-muted-foreground hover:text-primary transition-colors";
  const activeStyle = "text-primary";

  const navItems = [
    { to: "/", icon: Home, label: t('navHome') },
    { to: "/animals", icon: Beef, label: t('navAnimals') },
    { to: "/events", icon: Calendar, label: t('navEvents') },
    { to: "/finance", icon: DollarSign, label: t('navFinance') },
    { to: "/more", icon: MoreIcon, label: t('navMore') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border">
      <div className="flex justify-around h-16">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `${commonStyle} ${isActive ? activeStyle : ''}`}
          >
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}