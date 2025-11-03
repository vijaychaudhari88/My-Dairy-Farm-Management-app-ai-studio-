import React from 'react';
import { Menu, Search, Sparkles, Bell } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { useData } from '../../contexts/DataContext';

interface HeaderProps {
  onMenuClick: () => void;
  onSearchClick: () => void;
  onAiAssistantClick: () => void;
  onTasksClick: () => void;
}

export default function Header({ onMenuClick, onSearchClick, onAiAssistantClick, onTasksClick }: HeaderProps) {
  const { t } = useTranslation();
  const { tasks } = useData();

  const pendingTaskCount = tasks.filter(t => t.status === 'pending').length;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-card border-b border-border">
      <div className="flex items-center justify-between h-14 px-4">
        <button onClick={onMenuClick} className="p-2 -ml-2 rounded-lg hover:bg-secondary" aria-label={t('openMenu')}>
          <Menu className="w-6 h-6 text-foreground/80" />
        </button>
        
        <h1 className="text-xl font-bold text-primary">
          {t('appName')}
        </h1>
        
        <div className="flex items-center gap-1">
          <button onClick={onSearchClick} className="p-2 rounded-lg hover:bg-secondary" aria-label={t('search')}>
            <Search className="w-5 h-5 text-foreground/80" />
          </button>
          <button onClick={onAiAssistantClick} className="p-2 rounded-lg hover:bg-secondary" aria-label={t('aiAssistant')}>
            <Sparkles className="w-5 h-5 text-foreground/80" />
          </button>
          <button onClick={onTasksClick} className="relative p-2 rounded-lg hover:bg-secondary" aria-label={t('tasksReminders')}>
            <Bell className="w-5 h-5 text-foreground/80" />
            {pendingTaskCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-danger-foreground text-xs font-bold">
                {pendingTaskCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}