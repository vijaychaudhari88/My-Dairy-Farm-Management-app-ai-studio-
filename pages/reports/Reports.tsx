import React, { useState, useMemo } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import HerdSummaryReport from '../../components/reports/HerdSummaryReport';
import MilkProductionReport from '../../components/reports/MilkProductionReport';
import FinancialReport from '../../components/reports/FinancialReport';
import { useData } from '../../contexts/DataContext';

type DateRange = '30d' | '90d' | '365d';

const DateRangeButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
            isActive
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-foreground hover:bg-secondary border border-border'
        }`}
    >
        {label}
    </button>
);

export default function Reports() {
  const { t } = useTranslation();
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const { animals, milkRecords, financialTransactions } = useData();
  
  const filteredData = useMemo(() => {
    const now = new Date();
    let daysToSubtract = 30;
    if (dateRange === '90d') daysToSubtract = 90;
    if (dateRange === '365d') daysToSubtract = 365;
    
    // Create a new date object for calculation to avoid mutating 'now'
    const startDate = new Date(new Date().setDate(now.getDate() - daysToSubtract)).getTime();

    const filteredMilkRecords = milkRecords.filter(r => new Date(r.date).getTime() >= startDate);
    const filteredFinancialTransactions = financialTransactions.filter(t => new Date(t.date).getTime() >= startDate);

    return { milkRecords: filteredMilkRecords, financialTransactions: filteredFinancialTransactions };
  }, [dateRange, milkRecords, financialTransactions]);
  
  return (
    <PageLayout title={t('reportsAnalytics')}>
      <div className="flex justify-center my-4 space-x-2">
        <DateRangeButton label={t('last30Days')} isActive={dateRange === '30d'} onClick={() => setDateRange('30d')} />
        <DateRangeButton label={t('last90Days')} isActive={dateRange === '90d'} onClick={() => setDateRange('90d')} />
        <DateRangeButton label={t('thisYear')} isActive={dateRange === '365d'} onClick={() => setDateRange('365d')} />
      </div>

      <div className="space-y-6">
        <HerdSummaryReport animals={animals} />
        <MilkProductionReport milkRecords={filteredData.milkRecords} />
        <FinancialReport transactions={filteredData.financialTransactions} />
      </div>
    </PageLayout>
  );
}
