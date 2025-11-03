import React from 'react';
import Modal from './Modal';
import { useTranslation } from '../../hooks/useTranslation';
import { Cow, Heart, Syringe, Baby, Shield, Pill, Scissors, Activity, PlusCircle, MinusCircle, Droplet } from 'lucide-react';

interface QuickActionsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onActionSelect: (actionId: string) => void;
}

interface ActionButtonProps {
  icon: React.ReactNode, 
  label: string, 
  onClick: () => void
}

// FIX: Changed to React.FC to correctly handle the 'key' prop type without adding it to ActionButtonProps.
const ActionButton: React.FC<ActionButtonProps> = ({ icon, label, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors">
    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
      {icon}
    </div>
    <span className="text-xs font-medium text-gray-700 text-center">{label}</span>
  </button>
);

export default function QuickActionsMenu({ isOpen, onClose, onActionSelect }: QuickActionsMenuProps) {
  const { t } = useTranslation();

  const actions = [
    { id: 'addAnimal', icon: <Cow className="w-6 h-6" />, label: t('addAnimal') },
    { id: 'addIncome', icon: <PlusCircle className="w-6 h-6" />, label: t('addIncome') },
    { id: 'addExpense', icon: <MinusCircle className="w-6 h-6" />, label: t('addExpense') },
    { id: 'recordMilk', icon: <Droplet className="w-6 h-6" />, label: t('recordMilk') },
    { id: 'recordHeat', icon: <Heart className="w-6 h-6" />, label: t('recordHeat') },
    { id: 'addInsemination', icon: <Syringe className="w-6 h-6" />, label: t('addInsemination') },
    { id: 'recordCalving', icon: <Baby className="w-6 h-6" />, label: t('recordCalving') },
    { id: 'addVaccination', icon: <Shield className="w-6 h-6" />, label: t('addVaccination') },
    { id: 'addDeworming', icon: <Pill className="w-6 h-6" />, label: t('addDeworming') },
    { id: 'recordDehorning', icon: <Scissors className="w-6 h-6" />, label: t('recordDehorning') },
    { id: 'addHealthTreatment', icon: <Activity className="w-6 h-6" />, label: t('addHealthRecord') },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('quickActions')}>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
        {actions.map((action) => (
          <ActionButton key={action.id} icon={action.icon} label={action.label} onClick={() => onActionSelect(action.id)} />
        ))}
      </div>
    </Modal>
  );
}