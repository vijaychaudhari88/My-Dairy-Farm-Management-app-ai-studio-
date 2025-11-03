import React, { useMemo } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import { BreedingRecord, HealthRecord } from '../../types';
import BreedingRecordCard from '../../components/breeding/BreedingRecordCard';
import HealthRecordCard from '../../components/health/HealthRecordCard';
import { Calendar } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import VirtualizedList from '../../components/common/VirtualizedList';
import RecordWrapperCard from '../../components/common/RecordWrapperCard';

type CombinedEvent = (BreedingRecord & { recordType: 'breeding' }) | (HealthRecord & { recordType: 'health' });

export default function Events() {
  const { t } = useTranslation();
  const { breedingRecords, healthRecords, animals } = useData();
  const animalMap = useMemo(() => new Map(animals.map(a => [a.id, a.name])), [animals]);

  const allEvents = useMemo(() => {
    const combined: CombinedEvent[] = [
      ...breedingRecords.map(r => ({ ...r, recordType: 'breeding' as const })),
      ...healthRecords.map(r => ({ ...r, recordType: 'health' as const })),
    ];
    
    return combined.sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
  }, [breedingRecords, healthRecords]);

  return (
    <PageLayout title={t('eventsTitle')}>
      <div className="flex-1 mt-4 min-h-0">
        {allEvents.length > 0 ? (
          <VirtualizedList
            items={allEvents}
            itemHeight={130} // Approx height for wrapped card
            renderItem={(event) => (
              <div className="px-0.5 py-2">
                <RecordWrapperCard
                  animalId={event.animalId}
                  animalName={animalMap.get(event.animalId) || 'Unknown Animal'}
                >
                  {event.recordType === 'breeding' 
                    ? <BreedingRecordCard record={event} /> 
                    : <HealthRecordCard record={event} />
                  }
                </RecordWrapperCard>
              </div>
            )}
          />
        ) : (
          <div className="text-center py-16">
            <Calendar size={48} className="mx-auto text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold text-foreground/90">{t('noEventsFound')}</h2>
            <p className="text-muted-foreground mt-2">{t('eventsGetStarted')}</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}