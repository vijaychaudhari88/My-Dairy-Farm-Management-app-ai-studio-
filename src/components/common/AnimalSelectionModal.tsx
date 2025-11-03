import React, { useState, useMemo } from 'react';
import Modal from './Modal';
import { useTranslation } from '../../hooks/useTranslation';
import Input from './Input';
import { useData } from '../../contexts/DataContext';
import VirtualizedList from './VirtualizedList';
import { Animal } from '../../types';

interface AnimalSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (animalId: string) => void;
  title: string;
}

const AnimalListItem: React.FC<{ animal: Animal; onSelect: (animalId: string) => void }> = ({ animal, onSelect }) => (
  <div 
    onClick={() => onSelect(animal.id)}
    className="p-3 hover:bg-gray-100 cursor-pointer"
  >
    <p className="font-semibold text-gray-800">{animal.name}</p>
    <p className="text-sm text-gray-500">{animal.tagNumber || 'No Tag'}</p>
  </div>
);

const AnimalSelectionModal: React.FC<AnimalSelectionModalProps> = ({ isOpen, onClose, onSelect, title }) => {
  const { t } = useTranslation();
  const { animals } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  
  const activeAnimals = useMemo(() => animals.filter(a => a.status === 'Active'), [animals]);

  const filteredAnimals = useMemo(() => {
    if (!searchTerm.trim()) return activeAnimals;
    return activeAnimals.filter(animal => 
      animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.tagNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [activeAnimals, searchTerm]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex flex-col h-[60vh]">
        <div className="mb-4">
          <Input 
            label=""
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('searchAnimal')}
          />
        </div>
        <div className="flex-1 min-h-0 border-t border-b">
          {filteredAnimals.length > 0 ? (
            <VirtualizedList
              items={filteredAnimals}
              itemHeight={60}
              renderItem={(animal) => (
                <AnimalListItem animal={animal} onSelect={onSelect} />
              )}
            />
          ) : (
            <p className="p-4 text-center text-gray-500">{t('noAnimalsFound')}</p>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default AnimalSelectionModal;