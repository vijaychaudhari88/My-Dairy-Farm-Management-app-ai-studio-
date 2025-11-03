import React, { useMemo } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import MilkRecordCard from '../../components/milk/MilkRecordCard';
import { Droplet } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import FarmWideRecordList from '../../components/common/FarmWideRecordList';
import EditMilkRecordModal from '../../components/milk/EditMilkRecordModal';

export default function Milk() {
  const { t } = useTranslation();
  const { milkRecords } = useData();

  const sortedRecords = useMemo(() => {
    return [...milkRecords].sort((a, b) => {
      const dateComparison = new Date(b.date).getTime() - new Date(a.date).getTime();
      if (dateComparison !== 0) return dateComparison;
      const timeOrder = { PM: 3, Noon: 2, AM: 1 };
      return (timeOrder[b.timeOfDay] || 0) - (timeOrder[a.timeOfDay] || 0);
    });
  }, [milkRecords]);

  return (
    <FarmWideRecordList
      title={t('milkProduction')}
      records={sortedRecords}
      itemHeight={130}
      RecordCardComponent={MilkRecordCard}
      EditModalComponent={EditMilkRecordModal}
      NoRecordsIcon={Droplet}
      noRecordsLabel={t('noMilkRecords')}
      noRecordsMessage="Add a milk record to an animal to see it here."
      recordType="milkRecords"
    />
  );
}
