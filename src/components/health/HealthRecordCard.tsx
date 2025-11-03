import React from 'react';
import { HealthRecord } from '../../types';
import Card from '../common/Card';
import { useTranslation } from '../../hooks/useTranslation';
import { formatDate } from '../../utils/formatters';
import { Shield, Pill, Activity, Scissors } from 'lucide-react';
import RecordActionsDropdown from '../common/RecordActionsDropdown';

interface HealthRecordCardProps {
  record: HealthRecord;
  onEdit?: () => void;
  onDelete?: () => void;
}

const eventIcons: { [key in HealthRecord['eventType']]: React.ReactNode } = {
  Vaccination: <Shield className="w-5 h-5 text-blue-500" />,
  Deworming: <Pill className="w-5 h-5 text-purple-500" />,
  Treatment: <Activity className="w-5 h-5 text-red-500" />,
  Dehorning: <Scissors className="w-5 h-5 text-yellow-600" />,
};

const eventLabels: { [key in HealthRecord['eventType']]: keyof ReturnType<typeof useTranslation>['t'] } = {
    Vaccination: 'vaccination',
    Deworming: 'deworming',
    Treatment: 'treatment',
    Dehorning: 'dehorning',
};

const HealthRecordCard: React.FC<HealthRecordCardProps> = ({ record, onEdit, onDelete }) => {
  const { t } = useTranslation();

  const renderDetails = () => {
    switch (record.eventType) {
      case 'Vaccination':
        return <p className="text-xs text-gray-500 dark:text-gray-400">{t('vaccineName')}: {record.vaccinationDetails?.vaccineName} ({record.vaccinationDetails?.dosage || 'N/A'})</p>;
      case 'Deworming':
        return <p className="text-xs text-gray-500 dark:text-gray-400">{t('dewormerName')}: {record.dewormingDetails?.dewormerName} ({record.dewormingDetails?.dosage || 'N/A'})</p>;
      case 'Treatment':
        return <p className="text-xs text-gray-500 dark:text-gray-400">{t('diagnosis')}: {record.treatmentDetails?.diagnosis || 'N/A'}</p>;
      case 'Dehorning':
        return <p className="text-xs text-gray-500 dark:text-gray-400">{t('dehorningMethod')}: {record.dehorningDetails?.method || 'N/A'}</p>;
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

export default HealthRecordCard;