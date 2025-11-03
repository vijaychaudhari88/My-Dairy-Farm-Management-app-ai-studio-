import React from 'react';
import Card from '../common/Card';
import { formatCurrency } from '../../utils/formatters';

interface DashboardSummaryCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  isCurrency?: boolean;
}

const DashboardSummaryCard: React.FC<DashboardSummaryCardProps> = ({ icon, label, value, isCurrency = false }) => {
  const displayValue = isCurrency ? formatCurrency(Number(value)) : value;

  return (
    <Card className="flex items-center p-4">
      <div className="p-3 bg-blue-100 rounded-full text-blue-600 mr-4">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{displayValue}</p>
      </div>
    </Card>
  );
};

export default DashboardSummaryCard;
