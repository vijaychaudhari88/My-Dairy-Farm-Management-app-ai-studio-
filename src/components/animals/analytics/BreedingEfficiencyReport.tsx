import React, { useMemo } from 'react';
import { Animal, BreedingRecord } from '../../../types';
import Card from '../../common/Card';
import { useTranslation } from '../../../hooks/useTranslation';
import { calculateBreedingEfficiency } from '../../../utils/analytics';
import { Activity, Calendar } from 'lucide-react';

interface BreedingEfficiencyReportProps {
  animal: Animal;
  breedingRecords: BreedingRecord[];
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <div className="mr-4 text-blue-600 dark:text-blue-400">{icon}</div>
      <div>
        <p className="text-xl font-bold text-gray-800 dark:text-gray-100">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      </div>
    </div>
);

const BreedingEfficiencyReport: React.FC<BreedingEfficiencyReportProps> = ({ animal, breedingRecords }) => {
  const { t } = useTranslation();

  const stats = useMemo(() => {
    return calculateBreedingEfficiency(breedingRecords);
  }, [breedingRecords]);

  if (!stats.averageCalvingInterval && !stats.averageDaysOpen) {
    return null; // Don't render the card if there's no data at all
  }

  return (
    <Card>
      <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">{t('breedingEfficiency')}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.averageCalvingInterval ? (
            <StatCard 
                icon={<Calendar size={28} />}
                label={t('avgCalvingInterval')}
                value={`${stats.averageCalvingInterval} ${t('days')}`}
            />
        ) : (
             <StatCard 
                icon={<Calendar size={28} />}
                label={t('avgCalvingInterval')}
                value={`N/A`}
            />
        )}
        {stats.averageDaysOpen ? (
            <StatCard 
                icon={<Activity size={28} />}
                label={t('avgDaysOpen')}
                value={`${stats.averageDaysOpen} ${t('days')}`}
            />
        ) : (
            <StatCard 
                icon={<Activity size={28} />}
                label={t('avgDaysOpen')}
                value={`N/A`}
            />
        )}
      </div>
    </Card>
  );
};

export default BreedingEfficiencyReport;