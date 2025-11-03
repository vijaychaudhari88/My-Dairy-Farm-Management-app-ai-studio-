import React, { useState, useMemo } from 'react';
import { Animal, MilkRecord, BreedingRecord } from '../../../types';
import Card from '../../common/Card';
import LineChart from '../../common/LineChart';
import { useTranslation } from '../../../hooks/useTranslation';
import { getLactationCycles, LactationCycle } from '../../../utils/analytics';
import Select from '../../common/Select';
import { formatDate } from '../../../utils/formatters';

interface LactationCurveReportProps {
  animal: Animal;
  milkRecords: MilkRecord[];
  breedingRecords: BreedingRecord[];
}

const StatCard: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{value}</p>
    </div>
);

const LactationCurveReport: React.FC<LactationCurveReportProps> = ({ animal, milkRecords, breedingRecords }) => {
  const { t } = useTranslation();
  const [selectedCycleIndex, setSelectedCycleIndex] = useState(0);

  const lactationCycles = useMemo(() => {
    return getLactationCycles(milkRecords, breedingRecords);
  }, [milkRecords, breedingRecords]);

  const selectedCycle = lactationCycles[selectedCycleIndex];
  
  const chartData = selectedCycle ? selectedCycle.data.map(d => ({ x: d.daysInMilk, y: d.quantity })) : [];

  const cycleOptions = lactationCycles.map((cycle, index) => ({
    value: index.toString(),
    label: `${t('lactation')} ${cycle.lactationNumber} (${t('starts')} ${formatDate(cycle.startDate)})`
  }));
  
  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{t('lactationCurve')}</h3>
        {lactationCycles.length > 1 && (
          <div className="mt-2 sm:mt-0 sm:w-60">
            <Select 
                label=""
                value={selectedCycleIndex.toString()}
                onChange={(e) => setSelectedCycleIndex(parseInt(e.target.value, 10))}
                options={cycleOptions}
            />
          </div>
        )}
      </div>
      {selectedCycle ? (
        <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
               <StatCard label={t('totalYield')} value={`${selectedCycle.totalYield.toFixed(2)} L`} />
               <StatCard label={t('peakYield')} value={`${selectedCycle.peakYield.toFixed(2)} L`} />
               <StatCard label={t('daysInMilk')} value={selectedCycle.data[selectedCycle.data.length - 1].daysInMilk.toString()} />
               <StatCard label={t('starts')} value={formatDate(selectedCycle.startDate)} />
            </div>
            <LineChart 
                data={chartData}
                yAxisLabel={`${t('quantityInLiters')}`}
                xAxisLabel={`${t('daysInMilk')}`}
            />
        </>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">{t('noLactationData')}</p>
      )}
    </Card>
  );
};

export default LactationCurveReport;