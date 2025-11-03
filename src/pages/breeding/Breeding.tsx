import React, { useMemo } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import RecordWrapperCard from '../../components/common/RecordWrapperCard';
import BreedingRecordCard from '../../components/breeding/BreedingRecordCard';
import { Heart } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import VirtualizedList from '../../components/common/VirtualizedList';
import { BreedingRecord } from '../../types';

export default function Breeding() {
  const { t } = useTranslation();
  const { breedingRecords, animals } = useData();

  const allBreedingData = useMemo(() => {
    const animalMap = new Map(animals.map(a => [a.id, a.name]));
    const sortedRecords = [...breedingRecords].sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
    return { records: sortedRecords, animalMap };
  }, [breedingRecords, animals]);

  return (
    <PageLayout title={t('breedingRecords')}>
      <div className="flex-1 mt-4 min-h-0">
        {allBreedingData.records.length > 0 ? (
          <VirtualizedList
            items={allBreedingData.records}
            itemHeight={130}
            // FIX: Explicitly type the 'record' parameter to resolve TypeScript inference error.
            renderItem={(record: BreedingRecord) => (
              <div className="px-0.5 py-2">
                <RecordWrapperCard
                  animalId={record.animalId}
                  animalName={allBreedingData.animalMap.get(record.animalId) || 'Unknown Animal'}
                >
                  <BreedingRecordCard record={record} />
                </RecordWrapperCard>
              </div>
            )}
          />
        ) : (
          <div className="text-center py-16">
            <Heart size={48} className="mx-auto text-gray-400" />
            <h2 className="mt-4 text-xl font-semibold text-gray-700">{t('noBreedingRecords')}</h2>
            <p className="text-gray-500 mt-2">{t('eventsGetStarted')}</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}