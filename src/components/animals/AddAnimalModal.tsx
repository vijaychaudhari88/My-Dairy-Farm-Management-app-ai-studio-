import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { Species, Gender } from '../../types';
import Modal from '../common/Modal';
import AnimalForm from './AnimalForm';
import { useData } from '../../contexts/DataContext';

interface AddAnimalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddAnimalModal({ isOpen, onClose }: AddAnimalModalProps) {
  const { t } = useTranslation();
  const { addRecord } = useData();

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
    addRecord('animals', {
      ...animalData,
      status: 'Active',
      hasBeenPregnant: false,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('addAnimalTitle')}>
      <AnimalForm onSave={handleSave} onCancel={onClose} />
    </Modal>
  );
}
