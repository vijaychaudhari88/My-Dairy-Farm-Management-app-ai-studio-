import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { BreedingRecord } from '../../types';
import Modal from '../common/Modal';
import BreedingRecordForm, { BreedingRecordFormData } from './BreedingRecordForm';
import { useData } from '../../contexts/DataContext';

interface AddBreedingRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  animalId: string;
  // FIX: Add optional onRecordAdded callback to fix type error in AnimalDetails.tsx
  onRecordAdded?: () => void;
}

export default function AddBreedingRecordModal({ isOpen, onClose, animalId, onRecordAdded }: AddBreedingRecordModalProps) {
  const { t } = useTranslation();
  const { addRecord } = useData();

  const handleSave = (data: BreedingRecordFormData) => {
    const newRecordData: Omit<BreedingRecord, 'id' | 'createdAt' | 'updatedAt'> = {
      animalId,
      eventType: data.eventType,
      eventDate: data.eventDate,
      notes: data.notes || null,
    };

    if (data.eventType === 'AI') {
        newRecordData.aiDetails = {
            sireId: data.sireId || null,
            strawId: data.strawId || null,
        };
    }

    if (data.eventType === 'Calving') {
        newRecordData.calvingDetails = {
            outcome: data.outcome,
            calfGender: data.calfGender,
            calfCount: data.calfCount,
            ease: data.ease,
        };
    }

    addRecord('breedingRecords', newRecordData);
    // FIX: Call the onRecordAdded callback if it exists.
    onRecordAdded?.();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('addBreedingRecordTitle')}>
      <BreedingRecordForm onSave={handleSave} onCancel={onClose} />
    </Modal>
  );
}