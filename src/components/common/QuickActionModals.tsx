import React, { useState, useEffect } from 'react';
import AddAnimalModal from '../animals/AddAnimalModal';
import AddTransactionModal from '../finance/AddTransactionModal';
import AddBreedingRecordModal from '../breeding/AddBreedingRecordModal';
import AddHealthRecordModal from '../health/AddHealthRecordModal';
import AddMilkRecordModal from '../milk/AddMilkRecordModal';
import AnimalSelectionModal from './AnimalSelectionModal';
import { useTranslation } from '../../hooks/useTranslation';

interface QuickActionModalsProps {
  activeAction: string | null;
  onClose: () => void;
}

const ACTIONS_NEEDING_ANIMAL = [
    'recordMilk', 'recordHeat', 'addInsemination', 'recordCalving',
    'addVaccination', 'addDeworming', 'recordDehorning', 'addHealthTreatment'
];

export default function QuickActionModals({ activeAction, onClose }: QuickActionModalsProps) {
  const { t } = useTranslation();
  
  const [isAnimalSelectOpen, setIsAnimalSelectOpen] = useState(false);
  const [selectedAnimalId, setSelectedAnimalId] = useState<string | null>(null);
  
  useEffect(() => {
    if (activeAction && ACTIONS_NEEDING_ANIMAL.includes(activeAction)) {
      setIsAnimalSelectOpen(true);
    }
  }, [activeAction]);

  const handleAnimalSelect = (animalId: string) => {
    setSelectedAnimalId(animalId);
    setIsAnimalSelectOpen(false);
  };
  
  const handleClose = () => {
    setSelectedAnimalId(null);
    setIsAnimalSelectOpen(false);
    onClose();
  };

  if (!activeAction) return null;

  if (isAnimalSelectOpen) {
    return <AnimalSelectionModal isOpen={true} onClose={handleClose} onSelect={handleAnimalSelect} title={t('selectAnimal')} />;
  }

  switch(activeAction) {
    case 'addAnimal':
      return <AddAnimalModal isOpen={true} onClose={handleClose} />;
    case 'addIncome':
      return <AddTransactionModal isOpen={true} onClose={handleClose} transactionType="Income" />;
    case 'addExpense':
      return <AddTransactionModal isOpen={true} onClose={handleClose} transactionType="Expense" />;
    case 'recordMilk':
      if (selectedAnimalId) return <AddMilkRecordModal isOpen={true} onClose={handleClose} animalId={selectedAnimalId} />;
      break;
    case 'recordHeat':
    case 'addInsemination':
    case 'recordCalving':
       if (selectedAnimalId) return <AddBreedingRecordModal isOpen={true} onClose={handleClose} animalId={selectedAnimalId} />;
       break;
    case 'addVaccination':
    case 'addDeworming':
    case 'recordDehorning':
    case 'addHealthTreatment':
       if (selectedAnimalId) return <AddHealthRecordModal isOpen={true} onClose={handleClose} animalId={selectedAnimalId} />;
       break;
  }
  
  return null;
}
