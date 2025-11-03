import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import Modal from '../common/Modal';
import TaskForm, { TaskFormData } from './TaskForm';
import { useData } from '../../contexts/DataContext';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddTaskModal({ isOpen, onClose }: AddTaskModalProps) {
  const { t } = useTranslation();
  const { addRecord } = useData();

  const handleSave = (data: TaskFormData) => {
    addRecord('tasks', {
      animalId: data.animalId === 'none' ? null : data.animalId,
      type: 'Custom',
      title: data.title,
      dueDate: data.dueDate,
      status: 'pending',
      source: 'user',
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('addCustomTaskTitle')}>
      <TaskForm onSave={handleSave} onCancel={onClose} />
    </Modal>
  );
}
