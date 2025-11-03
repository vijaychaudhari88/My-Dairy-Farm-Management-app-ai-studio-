import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { Animal, Species, Gender } from '../../types';
import Modal from '../common/Modal';
import AnimalForm from './AnimalForm';
import { useData } from '../../contexts/DataContext';

interface EditAnimalModalProps {
  isOpen: boolean;
  onClose: () => void;
  animal: Animal;
  // FIX: Add onAnimalUpdated callback prop to fix type error in AnimalDetails.tsx
  onAnimalUpdated: () => void;
}

export default function EditAnimalModal({ isOpen, onClose, animal, onAnimalUpdated }: EditAnimalModalProps) {
  const { t } = useTranslation();
  const { updateRecord } = useData();

  const handleSave = (
    animalData: {
      name: string;
      tagNumber: string | null;
      species: Species;
      gender: Gender;
      breed: string | null;
      dateOfBirth: string | null;
      photo: string | null;
    }
  ) => {
    const updatedAnimal: Animal = {
      ...animal,
      ...animalData,
    };
    
    updateRecord('animals', updatedAnimal);
    // FIX: Call the onAnimalUpdated callback to allow the parent component to refresh.
    onAnimalUpdated();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('editAnimalTitle')}>
      <AnimalForm onSave={handleSave} onCancel={onClose} animal={animal} />
    </Modal>
  );
}