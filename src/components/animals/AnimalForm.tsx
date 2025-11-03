import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { Animal, Species, Gender } from '../../types';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { validateAnimalName, validateRequired } from '../../utils/validations';
import ImageUploader from '../common/ImageUploader';

interface AnimalFormProps {
  onSave: (animalData: {
    name: string;
    tagNumber: string | null;
    species: Species;
    gender: Gender;
    breed: string | null;
    dateOfBirth: string | null;
    photo: string | null;
  }) => void;
  onCancel: () => void;
  animal?: Animal;
}

export default function AnimalForm({ onSave, onCancel, animal }: AnimalFormProps) {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    name: animal?.name || '',
    tagNumber: animal?.tagNumber || '',
    species: animal?.species || 'Cow',
    gender: animal?.gender || 'Female',
    breed: animal?.breed || '',
    dateOfBirth: animal?.dateOfBirth || '',
    photo: animal?.photo || null,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const handleImageSelect = (base64: string | null) => {
    setFormData(prev => ({ ...prev, photo: base64 }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nameValidation = validateAnimalName(formData.name, animal?.id);
    const requiredNameValidation = validateRequired(formData.name);

    if (!requiredNameValidation.isValid) {
      setErrors(prev => ({...prev, name: requiredNameValidation.message || ''}));
      return;
    }
    if (!nameValidation.isValid) {
        setErrors(prev => ({ ...prev, name: nameValidation.message || '' }));
        return;
    }

    onSave({
      name: formData.name,
      tagNumber: formData.tagNumber || null,
      species: formData.species as Species,
      gender: formData.gender as Gender,
      breed: formData.breed || null,
      dateOfBirth: formData.dateOfBirth || null,
      photo: formData.photo,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <ImageUploader initialImage={formData.photo} onImageSelected={handleImageSelect} />
      <Input
        label={t('animalName')}
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
      />
      <Input
        label={t('tagNumber')}
        name="tagNumber"
        value={formData.tagNumber}
        onChange={handleChange}
        info="Optional"
      />
      <Select
        label={t('species')}
        name="species"
        value={formData.species}
        onChange={handleChange}
        options={[
          { value: 'Cow', label: t('cow') },
          { value: 'Buffalo', label: t('buffalo') },
        ]}
      />
      <Select
        label={t('gender')}
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        options={[
          { value: 'Female', label: t('female') },
          { value: 'Male', label: t('male') },
        ]}
      />
      <Input
        label={t('breed')}
        name="breed"
        value={formData.breed}
        onChange={handleChange}
        info="e.g. Gir, Murrah. Optional."
      />
      <Input
        label={t('dateOfBirth')}
        name="dateOfBirth"
        type="date"
        value={formData.dateOfBirth}
        onChange={handleChange}
        info="Optional"
      />
      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="secondary" onClick={onCancel}>{t('cancel')}</Button>
        <Button type="submit">{t('save')}</Button>
      </div>
    </form>
  );
}
