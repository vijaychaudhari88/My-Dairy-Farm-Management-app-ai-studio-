import React, { useMemo } from 'react';
import { FinancialTransaction } from '../../types';
import Card from '../common/Card';
import BarChart from '../common/BarChart';
import { useTranslation } from '../../hooks/useTranslation';
import { formatCurrency } from '../../utils/formatters';

interface FinancialReportProps {
  transactions: FinancialTransaction[];
}

const FinancialReport: React.FC<FinancialReportProps> = ({ transactions }) => {
  const { t } = useTranslation();

  const reportData = useMemo(() => {
    const aggregated: { [key: string]: { income: number; expense: number } } = {};
    
    transactions.forEach(t => {
      const date = new Date(t.date).toLocaleDateString('en-CA'); // YYYY-MM-DD
      if (!aggregated[date]) {
        aggregated[date] = { income: 0, expense: 0 };
      }
      if (t.type === 'Income') {
        aggregated[date].income += t.amount;
      } else {
        aggregated[date].expense += t.amount;
      }
    });

    const sortedDates = Object.keys(aggregated).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    const chartData = sortedDates.map(date => {
        const shortLabel = new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
        return {
            label: shortLabel,
            values: [
                { value: aggregated[date].income, color: '#16a34a' },
                { value: aggregated[date].expense, color: '#dc2626' }
            ]
        };
    });
    
    const totals = transactions.reduce((acc, t) => {
        if (t.type === 'Income') acc.income += t.amount;
        else acc.expense += t.amount;
        return acc;
    }, { income: 0, expense: 0 });

    return { chartData, totals };

  }, [transactions]);

  return (
    <Card>
      <h3 className="text-lg font-bold text-gray-800 mb-4">{t('financialReport')}</h3>
      {transactions.length > 0 ? (
        <>
            <div className="grid grid-cols-3 gap-4 text-center mb-4">
                <div>
                    <h4 className="text-sm text-gray-500">{t('totalIncome')}</h4>
                    <p className="text-xl font-bold text-green-600">{formatCurrency(reportData.totals.income)}</p>
                </div>
                <div>
                    <h4 className="text-sm text-gray-500">{t('totalExpenses')}</h4>
                    <p className="text-xl font-bold text-red-600">{formatCurrency(reportData.totals.expense)}</p>
                </div>
                <div>
                    <h4 className="text-sm text-gray-500">{t('netProfit')}</h4>
                    <p className="text-xl font-bold text-blue-600">{formatCurrency(reportData.totals.income - reportData.totals.expense)}</p>
                </div>
            </div>
            <BarChart data={reportData.chartData} />
             <div className="flex justify-center items-center mt-2 text-xs">
                <div className="flex items-center mr-4">
                    <span className="w-3 h-3 bg-green-600 rounded-sm mr-1"></span>
                    <span>{t('income')}</span>
                </div>
                <div className="flex items-center">
                    <span className="w-3 h-3 bg-red-600 rounded-sm mr-1"></span>
                    <span>{t('expenses')}</span>
                </div>
            </div>
        </>
      ) : (
        <p className="text-center text-gray-500 py-8">{t('noDataForPeriod')}</p>
      )}
    </Card>
  );
};

export default FinancialReport;