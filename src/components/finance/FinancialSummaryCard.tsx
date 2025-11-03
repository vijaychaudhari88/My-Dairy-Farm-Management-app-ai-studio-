import React from 'react';
import Card from '../common/Card';
import { useTranslation } from '../../hooks/useTranslation';
import { formatCurrency } from '../../utils/formatters';
import { ArrowUpCircle, ArrowDownCircle, Banknote } from 'lucide-react';

interface FinancialSummaryCardProps {
  totalIncome: number;
  totalExpenses: number;
}

export default function FinancialSummaryCard({ totalIncome, totalExpenses }: FinancialSummaryCardProps) {
  const { t } = useTranslation();
  const netProfit = totalIncome - totalExpenses;

  return (
    <Card>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div>
          <div className="flex items-center justify-center text-green-600">
            <ArrowUpCircle className="w-5 h-5 mr-2" />
            <h4 className="text-sm font-semibold uppercase text-gray-500">{t('totalIncome')}</h4>
          </div>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="border-t md:border-t-0 md:border-l md:border-r border-gray-200 py-4 md:py-0">
          <div className="flex items-center justify-center text-red-600">
            <ArrowDownCircle className="w-5 h-5 mr-2" />
            <h4 className="text-sm font-semibold uppercase text-gray-500">{t('totalExpenses')}</h4>
          </div>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(totalExpenses)}</p>
        </div>
        <div>
          <div className="flex items-center justify-center text-blue-600">
            <Banknote className="w-5 h-5 mr-2" />
            <h4 className="text-sm font-semibold uppercase text-gray-500">{t('netProfit')}</h4>
          </div>
          <p className={`text-2xl font-bold ${netProfit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
            {formatCurrency(netProfit)}
          </p>
        </div>
      </div>
    </Card>
  );
}