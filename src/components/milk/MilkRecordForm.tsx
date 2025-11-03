import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { TimeOfDay, MilkRecord } from '../../types';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { validateRequired } from '../../utils/validations';

export type MilkRecordFormData = {
    date: string;
    timeOfDay: TimeOfDay;
    quantityInLiters: string; // Use string for form state
    notes: string;
};

interface MilkRecordFormProps {
  onSave: (data: MilkRecordFormData) => void;
  onCancel: () => void;
  initialData?: MilkRecord;
}

export default function MilkRecordForm({ onSave, onCancel, initialData }: MilkRecordFormProps) {
  const { t } = useTranslation();

  const [formData, setFormData] = useState<MilkRecordFormData>({
    date: initialData?.date || new Date().toISOString().split('T')[0],
    timeOfDay: initialData?.timeOfDay || 'AM',
    quantityInLiters: initialData?.quantityInLiters.toString() || '',
    notes: initialData?.notes || '',
  });
  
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
    if(!dateValidation.isValid) {
        setErrors(prev => ({...prev, date: "Date is required."}));
        return;
    }

    const quantityValidation = validateRequired(formData.quantityInLiters);
    if (!quantityValidation.isValid || isNaN(parseFloat(formData.quantityInLiters)) || parseFloat(formData.quantityInLiters) <= 0) {
        setErrors(prev => ({...prev, quantityInLiters: "A valid positive quantity is required."}));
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
        label={t('timeOfDay')}
        name="timeOfDay"
        value={formData.timeOfDay}
        onChange={handleChange}
        options={[
          { value: 'AM', label: t('am') },
          { value: 'Noon', label: t('noon') },
          { value: 'PM', label: t('pm') },
        ]}
      />
      <Input
        label={t('quantityInLiters')}
        name="quantityInLiters"
        type="number"
        step="0.01"
        value={formData.quantityInLiters}
        onChange={handleChange}
        error={errors.quantityInLiters}
        required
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