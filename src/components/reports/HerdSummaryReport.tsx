import React, { useMemo } from 'react';
import { Animal } from '../../types';
import Card from '../common/Card';
import { useTranslation } from '../../hooks/useTranslation';
import { Users, Drumstick, Venus, Mars } from 'lucide-react';

interface HerdSummaryReportProps {
  animals: Animal[];
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: number }> = ({ icon, label, value }) => (
  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
    <div className="mr-3 text-blue-600">{icon}</div>
    <div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  </div>
);

const HerdSummaryReport: React.FC<HerdSummaryReportProps> = ({ animals }) => {
  const { t } = useTranslation();

  const summary = useMemo(() => {
    return {
      total: animals.length,
      cows: animals.filter(a => a.species === 'Cow').length,
      buffaloes: animals.filter(a => a.species === 'Buffalo').length,
      males: animals.filter(a => a.gender === 'Male').length,
      females: animals.filter(a => a.gender === 'Female').length,
    };
  }, [animals]);

  return (
    <Card>
      <h3 className="text-lg font-bold text-gray-800 mb-4">{t('herdSummary')}</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard icon={<Users size={24} />} label={t('totalAnimals')} value={summary.total} />
        <StatCard icon={<Drumstick size={24} />} label={t('cows')} value={summary.cows} />
        <StatCard icon={<Drumstick size={24} />} label={t('buffaloes')} value={summary.buffaloes} />
        <StatCard icon={<Mars size={24} />} label={t('males')} value={summary.males} />
        <StatCard icon={<Venus size={24} />} label={t('females')} value={summary.females} />
      </div>
    </Card>
  );
};

export default HerdSummaryReport;