import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { TransactionType, Animal, IncomeCategory, ExpenseCategory, FinancialTransaction } from '../../types';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { validateRequired } from '../../utils/validations';
import { useData } from '../../contexts/DataContext';

export type TransactionFormData = {
    date: string;
    category: IncomeCategory | ExpenseCategory;
    amount: string;
    animalId: string;
    notes: string;
};

interface TransactionFormProps {
  onSave: (data: TransactionFormData) => void;
  onCancel: () => void;
  transactionType: TransactionType;
  initialData?: FinancialTransaction;
}

export default function TransactionForm({ onSave, onCancel, transactionType, initialData }: TransactionFormProps) {
  const { t } = useTranslation();
  const { animals } = useData();
  
  const incomeCategories: { value: IncomeCategory, label: string }[] = [
    { value: 'Milk Sale', label: t('milkSale') },
    { value: 'Animal Sale', label: t('animalSale') },
    { value: 'Other', label: t('other') },
  ];

  const expenseCategories: { value: ExpenseCategory, label: string }[] = [
    { value: 'Feed', label: t('feed') },
    { value: 'Veterinary', label: t('veterinary') },
    { value: 'Equipment', label: t('equipment') },
    { value: 'Labor', label: t('labor') },
    { value: 'Other', label: t('other') },
  ];
  
  const categories = transactionType === 'Income' ? incomeCategories : expenseCategories;
  
  const [formData, setFormData] = useState<TransactionFormData>({
    date: initialData?.date || new Date().toISOString().split('T')[0],
    category: initialData?.category || categories[0].value,
    amount: initialData?.amount.toString() || '',
    animalId: initialData?.animalId || 'none',
    notes: initialData?.notes || '',
  });

  const animalOptions = useMemo(() => {
    const activeAnimals = animals
      .filter(a => a.status === 'Active')
      .map(a => ({ value: a.id, label: a.name }));
    return [{ value: 'none', label: t('noAnimalLinked') }, ...activeAnimals];
  }, [animals, t]);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dateValidation = validateRequired(formData.date);
    const amountValidation = validateRequired(formData.amount);
    
    let hasErrors = false;
    const newErrors: { [key: string]: string } = {};

    if (!dateValidation.isValid) {
        newErrors.date = "Date is required.";
        hasErrors = true;
    }
    if (!amountValidation.isValid || isNaN(parseFloat(formData.amount)) || parseFloat(formData.amount) <= 0) {
        newErrors.amount = "A valid positive amount is required.";
        hasErrors = true;
    }

    if (hasErrors) {
        setErrors(newErrors);
        return;
    }
    
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input
        label={t('eventDate')}
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        error={errors.date}
        required
      />
      <Select
        label={t('category')}
        name="category"
        value={formData.category}
        onChange={handleChange}
        options={categories}
      />
      <Input
        label={t('amount')}
        name="amount"
        type="number"
        step="0.01"
        value={formData.amount}
        onChange={handleChange}
        error={errors.amount}
        required
      />
      <Select
        label={t('linkToAnimal')}
        name="animalId"
        value={formData.animalId}
        onChange={handleChange}
        options={animalOptions}
      />
      <div className="mt-4">
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('notes')}</label>
        <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800"
            placeholder={`${t('optional')}...`}
        />
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="secondary" onClick={onCancel}>{t('cancel')}</Button>
        <Button type="submit">{t('save')}</Button>
      </div>
    </form>
  );
}