import React, { useMemo } from 'react';
import { FinancialTransaction, Animal } from '../../types';
import Card from '../common/Card';
import { useTranslation } from '../../hooks/useTranslation';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { Beef } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import RecordActionsDropdown from '../common/RecordActionsDropdown';

interface TransactionCardProps {
  transaction: FinancialTransaction;
  onEdit?: () => void;
  onDelete?: () => void;
}

const TransactionCard: React.FC<TransactionCardProps> = ({ transaction, onEdit, onDelete }) => {
  const { t } = useTranslation();
  const { animals } = useData();

  const animalName = useMemo(() => {
    if (!transaction.animalId) return null;
    return animals.find(a => a.id === transaction.animalId)?.name || null;
  }, [transaction.animalId, animals]);

  const isIncome = transaction.type === 'Income';
  const borderColor = isIncome ? 'border-green-500' : 'border-red-500';
  const amountColor = isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';

  return (
    <Card className={`border-l-4 ${borderColor} dark:border-l-4`}>
      <div className="flex justify-between items-start">
        <div className='flex-1'>
          <h4 className="font-bold text-gray-800 dark:text-gray-100">{transaction.category}</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(transaction.date)}</p>
          {animalName && (
            <div className="flex items-center text-xs text-blue-600 dark:text-blue-400 mt-1">
              <Beef size={12} className="mr-1" />
              <span>{animalName}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <p className={`text-lg font-bold ${amountColor}`}>{formatCurrency(transaction.amount)}</p>
          {onEdit && onDelete && (
            <RecordActionsDropdown onEdit={onEdit} onDelete={onDelete} />
          )}
        </div>
      </div>
      {transaction.notes && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 italic">"{transaction.notes}"</p>}
    </Card>
  );
};

export default TransactionCard;