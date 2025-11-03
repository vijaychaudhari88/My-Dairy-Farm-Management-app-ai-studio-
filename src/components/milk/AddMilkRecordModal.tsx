import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import Modal from '../common/Modal';
import MilkRecordForm, { MilkRecordFormData } from './MilkRecordForm';
import { useData } from '../../contexts/DataContext';

interface AddMilkRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  animalId: string;
  // FIX: Add optional onRecordAdded callback to fix type error in AnimalDetails.tsx
  onRecordAdded?: () => void;
}

export default function AddMilkRecordModal({ isOpen, onClose, animalId, onRecordAdded }: AddMilkRecordModalProps) {
  const { t } = useTranslation();
  const { addRecord } = useData();

  const handleSave = (data: MilkRecordFormData) => {
    addRecord('milkRecords', {
      animalId,
      date: data.date,
      timeOfDay: data.timeOfDay,
      quantityInLiters: parseFloat(data.quantityInLiters),
      notes: data.notes || null,
    });
    // FIX: Call the onRecordAdded callback if it exists.
    onRecordAdded?.();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('addMilkRecordTitle')}>
      <MilkRecordForm onSave={handleSave} onCancel={onClose} />
    </Modal>
  );
}