import React from 'react';
import { Link } from 'react-router-dom';
import { BreedingRecord, HealthRecord } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { formatDate } from '../../utils/formatters';
import { Heart, Activity, Syringe, Baby, Shield, Pill, Scissors } from 'lucide-react';

type CombinedEvent = (BreedingRecord & { type: 'breeding' }) | (HealthRecord & { type: 'health' });

interface RecentActivityItemProps {
  event: CombinedEvent;
  animalName: string;
}

const eventConfig = {
    Heat: { icon: <Heart size={16} />, labelKey: 'heat' },
    AI: { icon: <Syringe size={16} />, labelKey: 'ai' },
    Calving: { icon: <Baby size={16} />, labelKey: 'calving' },
    Vaccination: { icon: <Shield size={16} />, labelKey: 'vaccination' },
    Deworming: { icon: <Pill size={16} />, labelKey: 'deworming' },
    Treatment: { icon: <Activity size={16} />, labelKey: 'treatment' },
    Dehorning: { icon: <Scissors size={16} />, labelKey: 'dehorning' },
};

const RecentActivityItem: React.FC<RecentActivityItemProps> = ({ event, animalName }) => {
  const { t } = useTranslation();
  const config = eventConfig[event.eventType];

  return (
    <li className="px-4 py-3 hover:bg-gray-50 transition-colors">
      <Link to={`/animals/${event.animalId}`} className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3 text-gray-600">
            {config.icon}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">
              {t(config.labelKey as any)}: <span className="font-bold text-blue-600">{animalName}</span>
            </p>
            <p className="text-xs text-gray-500">{formatDate(event.type === 'breeding' ? event.eventDate : event.eventDate)}</p>
          </div>
        </div>
      </Link>
    </li>
  );
};

export default RecentActivityItem;
