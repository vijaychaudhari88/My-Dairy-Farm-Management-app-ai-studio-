import React from 'react';
import { BreedingRecord } from '../../types';
import Card from '../common/Card';
import { useTranslation } from '../../hooks/useTranslation';
import { formatDate } from '../../utils/formatters';
import { Heart, Syringe, Baby } from 'lucide-react';
import RecordActionsDropdown from '../common/RecordActionsDropdown';

interface BreedingRecordCardProps {
  record: BreedingRecord;
  onEdit?: () => void;
  onDelete?: () => void;
}

const eventIcons: { [key in BreedingRecord['eventType']]: React.ReactNode } = {
  Heat: <Heart className="w-5 h-5 text-red-500" />,
  AI: <Syringe className="w-5 h-5 text-blue-500" />,
  Calving: <Baby className="w-5 h-5 text-green-500" />,
};

const eventLabels: { [key in BreedingRecord['eventType']]: keyof ReturnType<typeof useTranslation>['t'] } = {
    Heat: 'heat',
    AI: 'ai',
    Calving: 'calving',
};

const BreedingRecordCard: React.FC<BreedingRecordCardProps> = ({ record, onEdit, onDelete }) => {
  const { t } = useTranslation();

  const renderDetails = () => {
    switch (record.eventType) {
      case 'AI':
        return (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {t('sireId')}: {record.aiDetails?.sireId || 'N/A'}, {t('strawId')}: {record.aiDetails?.strawId || 'N/A'}
          </p>
        );
      case 'Calving':
        const outcome = record.calvingDetails?.outcome === 'Live' ? t('live') : t('stillborn');
        const gender = record.calvingDetails?.calfGender === 'Male' ? t('male') : t('female');
        const ease = {
            'Easy': t('easy'),
            'Difficult': t('difficult'),
            'Assisted': t('assisted')
        }[record.calvingDetails?.ease || 'Easy'];

        return (
            <p className="text-xs text-gray-500 dark:text-gray-400">
                {outcome} - {record.calvingDetails?.calfCount} {gender} ({ease})
            </p>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
        {eventIcons[record.eventType]}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h4 className="font-bold text-gray-800 dark:text-gray-100">{t(eventLabels[record.eventType])}</h4>
          <span className="text-sm text-gray-600 dark:text-gray-300">{formatDate(record.eventDate)}</span>
        </div>
        {renderDetails()}
        {record.notes && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 italic">"{record.notes}"</p>}
      </div>
      {onEdit && onDelete && (
        <RecordActionsDropdown onEdit={onEdit} onDelete={onDelete} />
      )}
    </Card>
  );
};

export default BreedingRecordCard;