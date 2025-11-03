import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import { Animal, AnimalStatus } from '../../types';
import AnimalCard from '../../components/animals/AnimalCard';
import AddAnimalModal from '../../components/animals/AddAnimalModal';
import Button from '../../components/common/Button';
import Select from '../../components/common/Select';
import { PlusCircle } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import VirtualizedList from '../../components/common/VirtualizedList';

export default function AnimalsList() {
  const { t } = useTranslation();
  const { animals } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<AnimalStatus | 'All'>('Active');
  const [sortBy, setSortBy] = useState<'createdAt' | 'name' | 'age'>('createdAt');

  const handleCardClick = (animalId: string) => {
    navigate(`/animals/${animalId}`);
  };

  const filteredAndSortedAnimals = useMemo(() => {
    let result = [...animals];

    if (statusFilter !== 'All') {
        result = result.filter(animal => animal.status === statusFilter);
    }

    result.sort((a, b) => {
        if (sortBy === 'name') {
            return a.name.localeCompare(b.name);
        }
        if (sortBy === 'age') {
            const ageA = a.dateOfBirth ? new Date(a.dateOfBirth).getTime() : Infinity;
            const ageB = b.dateOfBirth ? new Date(b.dateOfBirth).getTime() : Infinity;
            return ageA - ageB; // oldest first
        }
        // default is 'createdAt'
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [animals, statusFilter, sortBy]);


  return (
    <PageLayout title={t('animalsListTitle')}>
      <div className="md:flex justify-between items-center mt-4 mb-4 space-y-4 md:space-y-0 md:space-x-2">
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 min-w-[150px]">
                <Select
                    label={t('filterByStatus')}
                    id="status-filter"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as AnimalStatus | 'All')}
                    options={[
                        { value: 'All', label: t('all') },
                        { value: 'Active', label: t('active') },
                        { value: 'Sold', label: t('sold') },
                        { value: 'Deceased', label: t('deceased') },
                    ]}
                />
            </div>
            <div className="flex-1 min-w-[150px]">
                <Select
                    label={t('sortBy')}
                    id="sort-by"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'createdAt' | 'name' | 'age')}
                    options={[
                        { value: 'createdAt', label: t('sortByDateAdded') },
                        { value: 'name', label: t('sortByName') },
                        { value: 'age', label: t('sortByAge') },
                    ]}
                />
            </div>
        </div>
        <div className="flex-shrink-0 text-right">
            <Button onClick={() => setIsModalOpen(true)} icon={<PlusCircle size={16}/>}>
                {t('addAnimal')}
            </Button>
        </div>
      </div>
      
      <div className="flex-1 min-h-0">
        {filteredAndSortedAnimals.length > 0 ? (
          <VirtualizedList
            items={filteredAndSortedAnimals}
            itemHeight={116} // Approx height of AnimalCard with padding
            renderItem={(animal) => (
              <div className="px-0.5 py-2">
                <AnimalCard animal={animal} onClick={() => handleCardClick(animal.id)} />
              </div>
            )}
          />
        ) : (
          <div className="text-center py-16">
            <h2 className="text-xl font-semibold text-foreground/80">{t('noAnimalsFound')}</h2>
            <p className="text-muted-foreground mt-2">{t('addFirstAnimal')}</p>
            <Button onClick={() => setIsModalOpen(true)} className="mt-6">
              {t('addAnimal')}
            </Button>
          </div>
        )}
      </div>
      <AddAnimalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </PageLayout>
  );
}