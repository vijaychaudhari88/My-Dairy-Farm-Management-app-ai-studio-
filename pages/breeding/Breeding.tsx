import React, { useMemo } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import BreedingRecordCard from '../../components/breeding/BreedingRecordCard';
import { Heart } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import FarmWideRecordList from '../../components/common/FarmWideRecordList';
import EditBreedingRecordModal from '../../components/breeding/EditBreedingRecordModal';

export default function Breeding() {
  const { t } = useTranslation();
  const { breedingRecords } = useData();

  const sortedRecords = useMemo(() => {
    return [...breedingRecords].sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
  }, [breedingRecords]);

  return (
    <FarmWideRecordList
      title={t('breedingRecords')}
      records={sortedRecords}
      itemHeight={130}
      RecordCardComponent={BreedingRecordCard}
      EditModalComponent={EditBreedingRecordModal}
      NoRecordsIcon={Heart}
      noRecordsLabel={t('noBreedingRecords')}
      noRecordsMessage={t('eventsGetStarted')}
      recordType="breedingRecords"
    />
  );
}
