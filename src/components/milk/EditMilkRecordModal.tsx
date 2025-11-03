import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { MilkRecord } from '../../types';
import Modal from '../common/Modal';
import MilkRecordForm, { MilkRecordFormData } from './MilkRecordForm';
import { useData } from '../../contexts/DataContext';

interface EditMilkRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: MilkRecord;
}

export default function EditMilkRecordModal({ isOpen, onClose, record }: EditMilkRecordModalProps) {
  const { t } = useTranslation();
  const { updateRecord } = useData();

  const handleSave = (data: MilkRecordFormData) => {
    const updatedRecord: MilkRecord = {
      ...record,
      date: data.date,
      timeOfDay: data.timeOfDay,
      quantityInLiters: parseFloat(data.quantityInLiters),
      notes: data.notes || null,
    };

    updateRecord('milkRecords', updatedRecord);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('editMilkRecordTitle')}>
      <MilkRecordForm onSave={handleSave} onCancel={onClose} initialData={record} />
    </Modal>
  );
}
