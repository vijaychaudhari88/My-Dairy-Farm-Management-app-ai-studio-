import React, { useMemo } from 'react';
import { MilkRecord } from '../../types';
import Card from '../common/Card';
import BarChart from '../common/BarChart';
import { useTranslation } from '../../hooks/useTranslation';

interface MilkProductionReportProps {
  milkRecords: MilkRecord[];
}

const MilkProductionReport: React.FC<MilkProductionReportProps> = ({ milkRecords }) => {
  const { t } = useTranslation();

  const reportData = useMemo(() => {
    const aggregated: { [key: string]: number } = {};
    
    milkRecords.forEach(record => {
      const date = new Date(record.date).toLocaleDateString('en-CA'); // YYYY-MM-DD
      aggregated[date] = (aggregated[date] || 0) + record.quantityInLiters;
    });

    const sortedDates = Object.keys(aggregated).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    const chartData = sortedDates.map(date => {
        const shortLabel = new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
        return {
            label: shortLabel,
            value: aggregated[date]
        };
    });

    const totalProduction = milkRecords.reduce((sum, r) => sum + r.quantityInLiters, 0);
    const avgDaily = sortedDates.length > 0 ? totalProduction / sortedDates.length : 0;
    
    return { chartData, totalProduction, avgDaily };
  }, [milkRecords]);

  return (
    <Card>
      <h3 className="text-lg font-bold text-gray-800 mb-4">{t('milkProductionReport')}</h3>
      {milkRecords.length > 0 ? (
        <>
            <div className="grid grid-cols-2 gap-4 text-center mb-4">
                <div>
                    <h4 className="text-sm text-gray-500">{t('totalProduction')}</h4>
                    <p className="text-xl font-bold text-blue-600">{reportData.totalProduction.toFixed(2)} L</p>
                </div>
                <div>
                    <h4 className="text-sm text-gray-500">{t('avgDaily')}</h4>
                    <p className="text-xl font-bold text-blue-600">{reportData.avgDaily.toFixed(2)} L</p>
                </div>
            </div>
            <BarChart data={reportData.chartData} yAxisLabel="Liters" />
        </>
      ) : (
        <p className="text-center text-gray-500 py-8">{t('noDataForPeriod')}</p>
      )}
    </Card>
  );
};

export default MilkProductionReport;