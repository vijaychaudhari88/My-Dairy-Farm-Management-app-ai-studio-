import React from 'react';
import { Link } from 'react-router-dom';
import { Notification } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { formatDate } from '../../utils/formatters';
import { Bell } from 'lucide-react';

interface NotificationItemProps {
  notification: Notification;
  animalName: string;
  onMarkAsRead: () => void;
  onClose: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, animalName, onMarkAsRead, onClose }) => {
  const { t } = useTranslation();

  const handleLinkClick = () => {
    if (!notification.isRead) {
      onMarkAsRead();
    }
    onClose();
  };
  
  return (
    <li className={`p-4 flex items-start gap-3 transition-colors ${!notification.isRead ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-white dark:bg-gray-900'}`}>
        <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${!notification.isRead ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-gray-100 dark:bg-gray-700'}`}>
            <Bell size={16} className={`${!notification.isRead ? 'text-blue-600' : 'text-gray-500 dark:text-gray-400'}`}/>
        </div>
        <div className="flex-1">
            <p className="text-sm text-gray-800 dark:text-gray-200">
                <Link to={`/animals/${notification.animalId}`} onClick={handleLinkClick} className="font-bold text-blue-600 hover:underline">{animalName}</Link>
                : {t(notification.type as any) || notification.type} - {notification.message}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{formatDate(notification.date)}</p>
        </div>
        {!notification.isRead && (
            <button onClick={onMarkAsRead} className="mt-1 flex-shrink-0 p-1 text-xs text-blue-600 hover:text-blue-800 dark:hover:text-blue-400">
                {t('markAsRead')}
            </button>
        )}
    </li>
  );
};

export default NotificationItem;
