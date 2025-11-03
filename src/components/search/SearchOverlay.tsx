import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { X, Search as SearchIcon } from 'lucide-react';
import { Animal } from '../../types';
import SearchResultItem from './SearchResultItem';
import { useData } from '../../contexts/DataContext';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const { animals } = useData();

  useEffect(() => {
    if (isOpen) {
      setQuery(''); // Reset query when opened
    }
  }, [isOpen]);

  const filteredAnimals = useMemo(() => {
    if (!query.trim()) return [];
    const lowerCaseQuery = query.toLowerCase();
    return animals.filter(animal =>
      animal.name.toLowerCase().includes(lowerCaseQuery) ||
      animal.tagNumber?.toLowerCase().includes(lowerCaseQuery)
    );
  }, [query, animals]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white" role="dialog" aria-modal="true">
      <div className="flex flex-col h-full">
        <div className="flex items-center p-2 border-b">
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200" aria-label={t('closeMenu')}>
            <X className="w-6 h-6" />
          </button>
          <div className="relative flex-1 mx-2">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {query.length > 0 && (
            filteredAnimals.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {filteredAnimals.map(animal => (
                  <SearchResultItem key={animal.id} animal={animal} onClose={onClose} />
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 p-8">
                <p>{t('noResults')} "{query}"</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
