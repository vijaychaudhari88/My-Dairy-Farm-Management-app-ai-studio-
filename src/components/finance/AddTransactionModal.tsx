import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { TransactionType } from '../../types';
import Modal from '../common/Modal';
import TransactionForm, { TransactionFormData } from './TransactionForm';
import { useData } from '../../contexts/DataContext';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactionType: TransactionType;
}

export default function AddTransactionModal({ isOpen, onClose, transactionType }: AddTransactionModalProps) {
  const { t } = useTranslation();
  const { addRecord } = useData();

  const handleSave = (data: TransactionFormData) => {
    addRecord('financialTransactions', {
      type: transactionType,
      category: data.category,
      amount: parseFloat(data.amount),
      date: data.date,
      notes: data.notes || null,
      animalId: data.animalId === 'none' ? null : data.animalId,
    });
    onClose();
  };
  
  const title = transactionType === 'Income' ? t('addIncome') : t('addExpense');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <TransactionForm onSave={handleSave} onCancel={onClose} transactionType={transactionType} />
    </Modal>
  );
}
