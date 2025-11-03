import React, { useState, useMemo } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { validateRequired } from '../../utils/validations';
import { useData } from '../../contexts/DataContext';

export type TaskFormData = {
    title: string;
    dueDate: string;
    animalId: string;
};

interface TaskFormProps {
  onSave: (data: TaskFormData) => void;
  onCancel: () => void;
}

export default function TaskForm({ onSave, onCancel }: TaskFormProps) {
  const { t } = useTranslation();
  const { animals } = useData();

  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    dueDate: new Date().toISOString().split('T')[0],
    animalId: 'none',
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const animalOptions = useMemo(() => {
    const activeAnimals = animals
      .filter(a => a.status === 'Active')
      .map(a => ({ value: a.id, label: a.name }));
    return [{ value: 'none', label: t('noAnimalLinked') }, ...activeAnimals];
  }, [animals, t]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const titleValidation = validateRequired(formData.title);
    const dateValidation = validateRequired(formData.dueDate);

    let hasErrors = false;
    const newErrors: { [key: string]: string } = {};

    if (!titleValidation.isValid) {
        newErrors.title = "Title is required.";
        hasErrors = true;
    }
    if (!dateValidation.isValid) {
        newErrors.dueDate = "Due date is required.";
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
        label={t('taskTitle')}
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
        required
      />
      <Input
        label={t('dueDate')}
        name="dueDate"
        type="date"
        value={formData.dueDate}
        onChange={handleChange}
        error={errors.dueDate}
        required
      />
      <Select
        label={t('linkToAnimal')}
        name="animalId"
        value={formData.animalId}
        onChange={handleChange}
        options={animalOptions}
      />
      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="secondary" onClick={onCancel}>{t('cancel')}</Button>
        <Button type="submit">{t('save')}</Button>
      </div>
    </form>
  );
}
