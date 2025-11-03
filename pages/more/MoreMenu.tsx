import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import { BarChart2, Settings, HelpCircle } from 'lucide-react';
import MoreMenuItem from '../../components/more/MoreMenuItem';

export default function MoreMenu() {
  const { t } = useTranslation();
  
  const menuItems = [
    { to: "/reports", icon: <BarChart2 size={24} className="text-blue-600" />, label: t('reportsAnalytics') },
    { to: "/settings", icon: <Settings size={24} className="text-blue-600" />, label: t('settings') },
    { to: "/help", icon: <HelpCircle size={24} className="text-blue-600" />, label: t('helpSupport') },
  ];

  return (
    <PageLayout title={t('moreTitle')}>
      <div className="mt-4 -mx-4">
        <div className="bg-white border-t border-b border-gray-200">
            {menuItems.map(item => (
                <MoreMenuItem
                    key={item.to}
                    to={item.to}
                    icon={item.icon}
                    label={item.label}
                />
            ))}
        </div>
      </div>
    </PageLayout>
  );
}
