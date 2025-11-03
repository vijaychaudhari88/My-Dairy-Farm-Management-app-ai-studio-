import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { HealthRecord } from '../../types';
import Modal from '../common/Modal';
import HealthRecordForm, { HealthRecordFormData } from './HealthRecordForm';
import { useData } from '../../contexts/DataContext';

interface AddHealthRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  animalId: string;
  // FIX: Add optional onRecordAdded callback to fix type error in AnimalDetails.tsx
  onRecordAdded?: () => void;
}

export default function AddHealthRecordModal({ isOpen, onClose, animalId, onRecordAdded }: AddHealthRecordModalProps) {
  const { t } = useTranslation();
  const { addRecord } = useData();

  const handleSave = (data: Partial<HealthRecordFormData>) => {
    const newRecordData: Omit<HealthRecord, 'id' | 'createdAt' | 'updatedAt'> = {
      animalId,
      eventType: data.eventType!,
      eventDate: data.eventDate!,
      notes: data.notes || null,
    };

    switch (data.eventType) {
      case 'Vaccination':
        newRecordData.vaccinationDetails = { vaccineName: data.vaccineName!, dosage: data.dosage || null };
        break;
      case 'Deworming':
        newRecordData.dewormingDetails = { dewormerName: data.dewormerName!, dosage: data.dosage || null };
        break;
      case 'Treatment':
        newRecordData.treatmentDetails = {
          symptoms: data.symptoms || null,
          diagnosis: data.diagnosis || null,
          treatmentAdministered: data.treatmentAdministered!,
          veterinarian: data.veterinarian || null,
        };
        break;
      case 'Dehorning':
        newRecordData.dehorningDetails = { method: data.method! };
        break;
    }

    addRecord('healthRecords', newRecordData);
    // FIX: Call the onRecordAdded callback if it exists.
    onRecordAdded?.();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('addHealthRecordTitle')}>
      <HealthRecordForm onSave={handleSave} onCancel={onClose} />
    </Modal>
  );
}