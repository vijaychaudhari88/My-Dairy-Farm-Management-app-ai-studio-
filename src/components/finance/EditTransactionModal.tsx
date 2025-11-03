import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { FinancialTransaction } from '../../types';
import Modal from '../common/Modal';
import TransactionForm, { TransactionFormData } from './TransactionForm';
import { useData } from '../../contexts/DataContext';

interface EditTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: FinancialTransaction;
}

export default function EditTransactionModal({ isOpen, onClose, transaction }: EditTransactionModalProps) {
  const { t } = useTranslation();
  const { updateRecord } = useData();

  const handleSave = (data: TransactionFormData) => {
    const updatedTransaction: FinancialTransaction = {
      ...transaction,
      category: data.category,
      amount: parseFloat(data.amount),
      date: data.date,
      notes: data.notes || null,
      animalId: data.animalId === 'none' ? null : data.animalId,
    };

    updateRecord('financialTransactions', updatedTransaction);
    onClose();
  };
  
  const title = t('editTransactionTitle');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <TransactionForm onSave={handleSave} onCancel={onClose} transactionType={transaction.type} initialData={transaction} />
    </Modal>
  );
}
