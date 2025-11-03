import React from 'react';
import { Animal } from '../../types';
import Card from '../common/Card';
import { formatAge } from '../../utils/formatters';
import { Beef } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface AnimalCardProps {
  animal: Animal;
  onClick: () => void;
}

export default function AnimalCard({ animal, onClick }: AnimalCardProps) {
  const { t } = useTranslation();
  
  const speciesLabel = animal.species === 'Cow' ? t('cow') : t('buffalo');
  
  return (
    <Card className="flex items-center gap-4" onClick={onClick}>
      <div className="flex-shrink-0 w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
        {animal.photo ? (
          <img src={animal.photo} alt={animal.name} className="w-full h-full object-cover rounded-full" />
        ) : (
          <Beef className="w-8 h-8 text-gray-500 dark:text-gray-400" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{animal.name}</h3>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                animal.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
            }`}>
            {animal.status}
            </span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{animal.tagNumber || 'No Tag'}</p>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600 dark:text-gray-300">
          <span>{speciesLabel}</span>
          <span>&bull;</span>
          <span>{animal.breed || 'N/A'}</span>
          <span>&bull;</span>
          <span>{formatAge(animal.dateOfBirth)}</span>
        </div>
      </div>
    </Card>
  );
}
