import React, { useMemo } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import RecordWrapperCard from '../../components/common/RecordWrapperCard';
import MilkRecordCard from '../../components/milk/MilkRecordCard';
import { Droplet } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import VirtualizedList from '../../components/common/VirtualizedList';
import { MilkRecord } from '../../types';

export default function Milk() {
  const { t } = useTranslation();
  const { milkRecords, animals } = useData();

  const allMilkData = useMemo(() => {
    const animalMap = new Map(animals.map(a => [a.id, a.name]));
    
    const sortedRecords = [...milkRecords].sort((a, b) => {
        const dateComparison = new Date(b.date).getTime() - new Date(a.date).getTime();
        if (dateComparison !== 0) return dateComparison;
        const timeOrder = { PM: 3, Noon: 2, AM: 1 };
        return (timeOrder[b.timeOfDay] || 0) - (timeOrder[a.timeOfDay] || 0);
    });
    
    return { records: sortedRecords, animalMap };
  }, [milkRecords, animals]);

  return (
    <PageLayout title={t('milkProduction')}>
      <div className="flex-1 mt-4 min-h-0">
        {allMilkData.records.length > 0 ? (
          <VirtualizedList
            items={allMilkData.records}
            itemHeight={130}
            // FIX: Explicitly type the 'record' parameter to resolve TypeScript inference error.
            renderItem={(record: MilkRecord) => (
              <div className="px-0.5 py-2">
                <RecordWrapperCard
                  animalId={record.animalId}
                  animalName={allMilkData.animalMap.get(record.animalId) || 'Unknown Animal'}
                >
                  <MilkRecordCard record={record} />
                </RecordWrapperCard>
              </div>
            )}
          />
        ) : (
          <div className="text-center py-16">
            <Droplet size={48} className="mx-auto text-gray-400" />
            <h2 className="mt-4 text-xl font-semibold text-gray-700">{t('noMilkRecords')}</h2>
            <p className="text-gray-500 mt-2">Add a milk record to an animal to see it here.</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}