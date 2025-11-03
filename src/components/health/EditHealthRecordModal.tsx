import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { HealthRecord } from '../../types';
import Modal from '../common/Modal';
import HealthRecordForm, { HealthRecordFormData } from './HealthRecordForm';
import { useData } from '../../contexts/DataContext';

interface EditHealthRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: HealthRecord;
}

export default function EditHealthRecordModal({ isOpen, onClose, record }: EditHealthRecordModalProps) {
  const { t } = useTranslation();
  const { updateRecord } = useData();

  const handleSave = (data: Partial<HealthRecordFormData>) => {
    const updatedRecord: HealthRecord = {
      ...record,
      eventType: data.eventType!,
      eventDate: data.eventDate!,
      notes: data.notes || null,
    };
    
    // Clear all details first
    delete updatedRecord.vaccinationDetails;
    delete updatedRecord.dewormingDetails;
    delete updatedRecord.treatmentDetails;
    delete updatedRecord.dehorningDetails;

    switch (data.eventType) {
      case 'Vaccination':
        updatedRecord.vaccinationDetails = { vaccineName: data.vaccineName!, dosage: data.dosage || null };
        break;
      case 'Deworming':
        updatedRecord.dewormingDetails = { dewormerName: data.dewormerName!, dosage: data.dosage || null };
        break;
      case 'Treatment':
        updatedRecord.treatmentDetails = {
          symptoms: data.symptoms || null,
          diagnosis: data.diagnosis || null,
          treatmentAdministered: data.treatmentAdministered!,
          veterinarian: data.veterinarian || null,
        };
        break;
      case 'Dehorning':
        updatedRecord.dehorningDetails = { method: data.method! };
        break;
    }

    updateRecord('healthRecords', updatedRecord);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('editHealthRecordTitle')}>
      <HealthRecordForm onSave={handleSave} onCancel={onClose} initialData={record} />
    </Modal>
  );
}
