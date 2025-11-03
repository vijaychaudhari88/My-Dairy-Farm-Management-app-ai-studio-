import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { X, Bell, Trash2 } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { setItem } from '../../utils/localStorage';
import NotificationItem from './NotificationItem';
import Button from '../common/Button';
import { Notification } from '../../types';

interface NotificationsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationsOverlay({ isOpen, onClose }: NotificationsOverlayProps) {
  const { t } = useTranslation();
  const { notifications, animals, refreshData } = useData();
  
  const animalMap = new Map(animals.map(a => [a.id, a.name]));

  const sortedNotifications = [...notifications].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleMarkAsRead = (notificationId: string) => {
    const updatedNotifications = notifications.map(n => 
      n.id === notificationId ? { ...n, isRead: true } : n
    );
    setItem('notifications', updatedNotifications);
    refreshData();
  };

  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map(n => ({ ...n, isRead: true }));
    setItem('notifications', updatedNotifications);
    refreshData();
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white dark:bg-gray-900 flex flex-col" role="dialog" aria-modal="true">
      <header className="flex items-center justify-between p-4 border-b dark:border-gray-700">
        <div className="flex items-center gap-2">
            <Bell className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t('notifications')}</h2>
        </div>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" aria-label={t('closeMenu')}>
          <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </button>
      </header>
      
      <main className="flex-1 overflow-y-auto">
        {sortedNotifications.length > 0 ? (
          <>
            <div className="p-2 text-right">
              <Button onClick={handleMarkAllAsRead} variant="secondary" size="sm">
                {t('markAllAsRead')}
              </Button>
            </div>
            <ul className="divide-y dark:divide-gray-700">
              {sortedNotifications.map(notification => (
                <NotificationItem 
                  key={notification.id} 
                  notification={notification}
                  animalName={animalMap.get(notification.animalId) || 'Unknown'}
                  onMarkAsRead={() => handleMarkAsRead(notification.id)}
                  onClose={onClose}
                />
              ))}
            </ul>
          </>
        ) : (
          <div className="text-center py-16 px-4">
            <Bell size={48} className="mx-auto text-gray-400 dark:text-gray-500" />
            <h2 className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-200">{t('noNotificationsTitle')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">{t('noNotificationsMessage')}</p>
          </div>
        )}
      </main>
    </div>
  );
}
