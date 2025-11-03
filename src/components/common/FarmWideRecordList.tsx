import React, { useMemo, useState } from 'react';
import PageLayout from '../layout/PageLayout';
import VirtualizedList from './VirtualizedList';
import RecordWrapperCard from './RecordWrapperCard';
import { useData, RecordType } from '../../contexts/DataContext';
import { useTranslation } from '../../hooks/useTranslation';
import ConfirmationModal from './ConfirmationModal';

interface ItemWithId {
  id: string;
  animalId: string;
  [key: string]: any;
}

type EditModalProps<T> = { isOpen: boolean; onClose: () => void; record: T; };

interface FarmWideRecordListProps<T extends ItemWithId> {
  title: string;
  records: T[];
  itemHeight: number;
  RecordCardComponent: React.FC<{ record: T; onEdit: () => void; onDelete: () => void; }>;
  EditModalComponent: React.FC<EditModalProps<T>>;
  NoRecordsIcon: React.FC<{ size: number; className: string }>;
  noRecordsLabel: string;
  noRecordsMessage: string;
  recordType: RecordType;
}

const FarmWideRecordList = <T extends ItemWithId>({
  title,
  records,
  itemHeight,
  RecordCardComponent,
  EditModalComponent,
  NoRecordsIcon,
  noRecordsLabel,
  noRecordsMessage,
  recordType,
}: FarmWideRecordListProps<T>) => {
  const { t } = useTranslation();
  const { animals, deleteRecord } = useData();
  const [recordToEdit, setRecordToEdit] = useState<T | null>(null);
  const [recordToDelete, setRecordToDelete] = useState<T | null>(null);

  const animalMap = useMemo(() => new Map(animals.map(a => [a.id, a.name])), [animals]);
  
  const handleConfirmDelete = () => {
    if (recordToDelete) {
      deleteRecord(recordType, recordToDelete.id);
      setRecordToDelete(null);
    }
  };

  return (
    <PageLayout title={title}>
      <div className="flex-1 mt-4 min-h-0">
        {records.length > 0 ? (
          <VirtualizedList
            items={records}
            itemHeight={itemHeight}
            renderItem={(record) => (
              <div className="px-0.5 py-2">
                <RecordWrapperCard
                  animalId={record.animalId}
                  animalName={animalMap.get(record.animalId) || 'Unknown Animal'}
                >
                  <RecordCardComponent 
                    record={record}
                    onEdit={() => setRecordToEdit(record)}
                    onDelete={() => setRecordToDelete(record)}
                  />
                </RecordWrapperCard>
              </div>
            )}
          />
        ) : (
          <div className="text-center py-16">
            <NoRecordsIcon size={48} className="mx-auto text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold text-foreground/90">{noRecordsLabel}</h2>
            <p className="text-muted-foreground mt-2">{noRecordsMessage}</p>
          </div>
        )}
      </div>

      {recordToEdit && (
        <EditModalComponent
          isOpen={true}
          onClose={() => setRecordToEdit(null)}
          record={recordToEdit}
        />
      )}
      <ConfirmationModal
        isOpen={!!recordToDelete}
        onClose={() => setRecordToDelete(null)}
        onConfirm={handleConfirmDelete}
        title={t('deleteConfirmationTitle')}
        message={t('deleteRecordConfirmationMessage')}
      />
    </PageLayout>
  );
};

export default FarmWideRecordList;
