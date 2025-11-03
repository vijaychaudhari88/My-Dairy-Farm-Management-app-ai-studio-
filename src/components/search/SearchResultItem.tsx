import React from 'react';
import { Link } from 'react-router-dom';
import { Animal } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { ChevronRight } from 'lucide-react';

interface SearchResultItemProps {
  animal: Animal;
  onClose: () => void;
}

const SearchResultItem: React.FC<SearchResultItemProps> = ({ animal, onClose }) => {
  const { t } = useTranslation();
  const speciesLabel = animal.species === 'Cow' ? t('cow') : t('buffalo');

  return (
    <Link 
      to={`/animals/${animal.id}`} 
      onClick={onClose}
      className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
    >
      <div>
        <p className="font-semibold text-blue-600">{animal.name}</p>
        <p className="text-sm text-gray-500">
          {t('tagNumber')}: {animal.tagNumber || 'N/A'} &bull; {speciesLabel}
        </p>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </Link>
  );
};

export default SearchResultItem;