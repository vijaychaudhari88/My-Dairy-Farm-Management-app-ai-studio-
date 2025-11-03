import React, { useState, useMemo } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import { FinancialTransaction, TransactionType } from '../../types';
import FinancialSummaryCard from '../../components/finance/FinancialSummaryCard';
import Button from '../../components/common/Button';
import { PlusCircle } from 'lucide-react';
import AddTransactionModal from '../../components/finance/AddTransactionModal';
import TransactionCard from '../../components/finance/TransactionCard';
import { useData } from '../../contexts/DataContext';
import VirtualizedList from '../../components/common/VirtualizedList';
import ConfirmationModal from '../../components/common/ConfirmationModal';
import EditTransactionModal from '../../components/finance/EditTransactionModal';

const TabButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex-1 p-3 text-sm font-semibold border-b-2 transition-colors ${
            isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
        }`}
    >
        {label}
    </button>
);

export default function FinanceDashboard() {
  const { t } = useTranslation();
  const { financialTransactions, deleteRecord } = useData();
  const [activeTab, setActiveTab] = useState<TransactionType>('Income');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<TransactionType>('Income');

  const [transactionToEdit, setTransactionToEdit] = useState<FinancialTransaction | null>(null);
  const [transactionToDelete, setTransactionToDelete] = useState<FinancialTransaction | null>(null);

  const handleConfirmDelete = () => {
    if (transactionToDelete) {
      deleteRecord('financialTransactions', transactionToDelete.id);
      setTransactionToDelete(null);
    }
  };

  const openModal = (type: TransactionType) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const { totalIncome, totalExpenses } = useMemo(() => {
    return financialTransactions.reduce((acc, t) => {
        if (t.type === 'Income') {
            acc.totalIncome += t.amount;
        } else {
            acc.totalExpenses += t.amount;
        }
        return acc;
    }, { totalIncome: 0, totalExpenses: 0 });
  }, [financialTransactions]);

  const filteredTransactions = useMemo(() => {
    return financialTransactions
        .filter(t => t.type === activeTab)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [financialTransactions, activeTab]);

  return (
    <PageLayout title={t('financeDashboardTitle')}>
      <div className="mt-4">
        <FinancialSummaryCard totalIncome={totalIncome} totalExpenses={totalExpenses} />
      </div>

      <div className="flex justify-end gap-2 my-4">
        <Button onClick={() => openModal('Income')} icon={<PlusCircle size={16} />}>
            {t('addIncome')}
        </Button>
        <Button onClick={() => openModal('Expense')} variant="secondary" icon={<PlusCircle size={16} />}>
            {t('addExpense')}
        </Button>
      </div>

      <div className="border-b border-border">
        <div className="flex">
            <TabButton label={t('income')} isActive={activeTab === 'Income'} onClick={() => setActiveTab('Income')} />
            <TabButton label={t('expenses')} isActive={activeTab === 'Expense'} onClick={() => setActiveTab('Expense')} />
        </div>
      </div>

      <div className="flex-1 mt-4 min-h-0">
        {filteredTransactions.length > 0 ? (
            <VirtualizedList
              items={filteredTransactions}
              itemHeight={90}
              renderItem={(transaction) => (
                <div className="px-0.5 py-2">
                  <TransactionCard 
                    transaction={transaction}
                    onEdit={() => setTransactionToEdit(transaction)}
                    onDelete={() => setTransactionToDelete(transaction)}
                  />
                </div>
              )}
            />
        ) : (
            <div className="text-center py-16">
                <h2 className="text-xl font-semibold text-foreground/90">{t('noTransactionsFound')}</h2>
                <p className="text-muted-foreground mt-2">{t('addFirstTransaction')}</p>
            </div>
        )}
      </div>

      {isModalOpen && (
        <AddTransactionModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            transactionType={modalType}
        />
      )}
      {transactionToEdit && (
        <EditTransactionModal
          isOpen={true}
          onClose={() => setTransactionToEdit(null)}
          transaction={transactionToEdit}
        />
      )}
      <ConfirmationModal
        isOpen={!!transactionToDelete}
        onClose={() => setTransactionToDelete(null)}
        onConfirm={handleConfirmDelete}
        title={t('deleteConfirmationTitle')}
        message={t('deleteRecordConfirmationMessage')}
      />
    </PageLayout>
  );
}