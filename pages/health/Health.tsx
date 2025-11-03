import React, { useMemo } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import HealthRecordCard from '../../components/health/HealthRecordCard';
import { Activity } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import FarmWideRecordList from '../../components/common/FarmWideRecordList';
import EditHealthRecordModal from '../../components/health/EditHealthRecordModal';

export default function Health() {
  const { t } = useTranslation();
  const { healthRecords } = useData();

  const sortedRecords = useMemo(() => {
    return [...healthRecords].sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
  }, [healthRecords]);

  return (
    <FarmWideRecordList
      title={t('healthRecords')}
      records={sortedRecords}
      itemHeight={130}
      RecordCardComponent={HealthRecordCard}
      EditModalComponent={EditHealthRecordModal}
      NoRecordsIcon={Activity}
      noRecordsLabel={t('noHealthRecords')}
      noRecordsMessage={t('eventsGetStarted')}
      recordType="healthRecords"
    />
  );
}
