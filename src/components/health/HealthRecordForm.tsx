import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { HealthEventType, HealthRecord } from '../../types';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { validateRequired } from '../../utils/validations';

export type HealthRecordFormData = {
    eventType: HealthEventType;
    eventDate: string;
    notes: string;
    vaccineName: string;
    dosage: string;
    dewormerName: string;
    symptoms: string;
    diagnosis: string;
    treatmentAdministered: string;
    veterinarian: string;
    method: string;
};

interface HealthRecordFormProps {
  onSave: (data: Partial<HealthRecordFormData>) => void;
  onCancel: () => void;
  initialData?: HealthRecord;
}

export default function HealthRecordForm({ onSave, onCancel, initialData }: HealthRecordFormProps) {
  const { t } = useTranslation();

  const [formData, setFormData] = useState<Partial<HealthRecordFormData>>({
    eventType: initialData?.eventType || 'Vaccination',
    eventDate: initialData?.eventDate || new Date().toISOString().split('T')[0],
    notes: initialData?.notes || '',
    vaccineName: initialData?.vaccinationDetails?.vaccineName || '',
    dosage: initialData?.vaccinationDetails?.dosage || initialData?.dewormingDetails?.dosage || '',
    dewormerName: initialData?.dewormingDetails?.dewormerName || '',
    symptoms: initialData?.treatmentDetails?.symptoms || '',
    diagnosis: initialData?.treatmentDetails?.diagnosis || '',
    treatmentAdministered: initialData?.treatmentDetails?.treatmentAdministered || '',
    veterinarian: initialData?.treatmentDetails?.veterinarian || '',
    method: initialData?.dehorningDetails?.method || '',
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
    const dateValidation = validateRequired(formData.eventDate);
    if(!dateValidation.isValid) {
        setErrors({ eventDate: "Event date is required." });
        return;
    }
    
    // Add more validation based on eventType
    if (formData.eventType === 'Vaccination' && !validateRequired(formData.vaccineName).isValid) {
        setErrors({ vaccineName: "Vaccine name is required." });
        return;
    }
    if (formData.eventType === 'Treatment' && !validateRequired(formData.treatmentAdministered).isValid) {
        setErrors({ treatmentAdministered: "Treatment is required." });
        return;
    }

    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Select
        label={t('eventType')}
        name="eventType"
        value={formData.eventType}
        onChange={handleChange}
        options={[
          { value: 'Vaccination', label: t('vaccination') },
          { value: 'Deworming', label: t('deworming') },
          { value: 'Treatment', label: t('treatment') },
          { value: 'Dehorning', label: t('dehorning') },
        ]}
      />
      <Input
        label={t('eventDate')}
        name="eventDate"
        type="date"
        value={formData.eventDate}
        onChange={handleChange}
        error={errors.eventDate}
        required
      />
      
      {formData.eventType === 'Vaccination' && (
        <>
            <Input label={t('vaccineName')} name="vaccineName" value={formData.vaccineName || ''} onChange={handleChange} error={errors.vaccineName} required />
            <Input label={t('dosage')} name="dosage" value={formData.dosage || ''} onChange={handleChange} info={t('optional')} />
        </>
      )}
      {formData.eventType === 'Deworming' && (
        <>
            <Input label={t('dewormerName')} name="dewormerName" value={formData.dewormerName || ''} onChange={handleChange} error={errors.dewormerName} />
            <Input label={t('dosage')} name="dosage" value={formData.dosage || ''} onChange={handleChange} info={t('optional')} />
        </>
      )}
      {formData.eventType === 'Treatment' && (
        <>
            <Input label={t('symptoms')} name="symptoms" value={formData.symptoms || ''} onChange={handleChange} info={t('optional')} />
            <Input label={t('diagnosis')} name="diagnosis" value={formData.diagnosis || ''} onChange={handleChange} info={t('optional')} />
            <Input label={t('treatmentAdministered')} name="treatmentAdministered" value={formData.treatmentAdministered || ''} onChange={handleChange} error={errors.treatmentAdministered} required />
            <Input label={t('veterinarian')} name="veterinarian" value={formData.veterinarian || ''} onChange={handleChange} info={t('optional')} />
        </>
      )}
      {formData.eventType === 'Dehorning' && (
        <>
            <Input label={t('dehorningMethod')} name="method" value={formData.method || ''} onChange={handleChange} error={errors.method} />
        </>
      )}

      <div className="mt-4">
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('notes')}</label>
        <textarea
            id="notes"
            name="notes"
            value={formData.notes || ''}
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