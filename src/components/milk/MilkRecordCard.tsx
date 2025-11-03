import React from 'react';
import { MilkRecord } from '../../types';
import Card from '../common/Card';
import { useTranslation } from '../../hooks/useTranslation';
import { formatDate } from '../../utils/formatters';
import { Droplet } from 'lucide-react';
import RecordActionsDropdown from '../common/RecordActionsDropdown';

interface MilkRecordCardProps {
  record: MilkRecord;
  onEdit?: () => void;
  onDelete?: () => void;
}

const MilkRecordCard: React.FC<MilkRecordCardProps> = ({ record, onEdit, onDelete }) => {
  const { t } = useTranslation();

  const timeOfDayLabels = {
    AM: t('am'),
    Noon: t('noon'),
    PM: t('pm'),
  };

  return (
    <Card className="flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
        <Droplet className="w-5 h-5 text-blue-500" />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h4 className="font-bold text-gray-800 dark:text-gray-100">{record.quantityInLiters.toFixed(2)} Liters</h4>
          <span className="text-sm text-gray-600 dark:text-gray-300">{formatDate(record.date)}</span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{timeOfDayLabels[record.timeOfDay]}</p>
        {record.notes && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 italic">"{record.notes}"</p>}
      </div>
      {onEdit && onDelete && (
        <RecordActionsDropdown onEdit={onEdit} onDelete={onDelete} />
      )}
    </Card>
  );
};

export default MilkRecordCard;