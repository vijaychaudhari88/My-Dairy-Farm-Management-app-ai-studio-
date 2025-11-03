import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { BreedingEventType, BreedingRecord, CalvingEase } from '../../types';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { validateRequired } from '../../utils/validations';

export type BreedingRecordFormData = {
    eventType: BreedingEventType;
    eventDate: string;
    notes: string;
    sireId: string;
    strawId: string;
    outcome: 'Live' | 'Stillborn';
    calfGender: 'Male' | 'Female';
    calfCount: number;
    ease: CalvingEase;
};

interface BreedingRecordFormProps {
  onSave: (data: BreedingRecordFormData) => void;
  onCancel: () => void;
  initialData?: BreedingRecord;
}

export default function BreedingRecordForm({ onSave, onCancel, initialData }: BreedingRecordFormProps) {
  const { t } = useTranslation();

  const [formData, setFormData] = useState<BreedingRecordFormData>({
    eventType: initialData?.eventType || 'Heat',
    eventDate: initialData?.eventDate || new Date().toISOString().split('T')[0],
    notes: initialData?.notes || '',
    sireId: initialData?.aiDetails?.sireId || '',
    strawId: initialData?.aiDetails?.strawId || '',
    outcome: initialData?.calvingDetails?.outcome || 'Live',
    calfGender: initialData?.calvingDetails?.calfGender || 'Female',
    calfCount: initialData?.calvingDetails?.calfCount || 1,
    ease: initialData?.calvingDetails?.ease || 'Easy',
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'calfCount' ? parseInt(value, 10) : value }));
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
          { value: 'Heat', label: t('heat') },
          { value: 'AI', label: t('ai') },
          { value: 'Calving', label: t('calving') },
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
      
      {formData.eventType === 'AI' && (
        <>
            <Input label={t('sireId')} name="sireId" value={formData.sireId} onChange={handleChange} info={t('optional')} />
            <Input label={t('strawId')} name="strawId" value={formData.strawId} onChange={handleChange} info={t('optional')} />
        </>
      )}

      {formData.eventType === 'Calving' && (
        <>
            <Select 
                label={t('calvingOutcome')} 
                name="outcome" value={formData.outcome} 
                onChange={handleChange} 
                options={[{value: 'Live', label: t('live')}, {value: 'Stillborn', label: t('stillborn')}]} 
            />
            <Select 
                label={t('calfGender')} 
                name="calfGender" value={formData.calfGender} 
                onChange={handleChange} 
                options={[{value: 'Female', label: t('female')}, {value: 'Male', label: t('male')}]} 
            />
            <Input 
                label={t('calfCount')} 
                name="calfCount" 
                type="number" 
                value={String(formData.calfCount)} 
                onChange={handleChange} 
                min="1" 
            />
            <Select 
                label={t('calvingEase')} 
                name="ease" 
                value={formData.ease} 
                onChange={handleChange} 
                options={[{value: 'Easy', label: t('easy')}, {value: 'Difficult', label: t('difficult')}, {value: 'Assisted', label: t('assisted')}]}
            />
        </>
      )}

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