import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { BreedingRecord } from '../../types';
import Modal from '../common/Modal';
import BreedingRecordForm, { BreedingRecordFormData } from './BreedingRecordForm';
import { useData } from '../../contexts/DataContext';

interface EditBreedingRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: BreedingRecord;
}

export default function EditBreedingRecordModal({ isOpen, onClose, record }: EditBreedingRecordModalProps) {
  const { t } = useTranslation();
  const { updateRecord } = useData();

  const handleSave = (data: BreedingRecordFormData) => {
    const updatedRecord: BreedingRecord = {
      ...record,
      eventType: data.eventType,
      eventDate: data.eventDate,
      notes: data.notes || null,
    };

    if (data.eventType === 'AI') {
        updatedRecord.aiDetails = {
            sireId: data.sireId || null,
            strawId: data.strawId || null,
        };
    } else {
        delete updatedRecord.aiDetails;
    }

    if (data.eventType === 'Calving') {
        updatedRecord.calvingDetails = {
            outcome: data.outcome,
            calfGender: data.calfGender,
            calfCount: data.calfCount,
            ease: data.ease,
        };
    } else {
        delete updatedRecord.calvingDetails;
    }

    updateRecord('breedingRecords', updatedRecord);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('editBreedingRecordTitle')}>
      <BreedingRecordForm onSave={handleSave} onCancel={onClose} initialData={record} />
    </Modal>
  );
}
