import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import Button from './Button';
import { useTranslation } from '../../hooks/useTranslation';
import VirtualizedList from './VirtualizedList';
import ConfirmationModal from './ConfirmationModal';
import { useData } from '../../contexts/DataContext';
import { RecordType } from '../../contexts/DataContext';

interface ItemWithId {
  id: string;
  [key: string]: any;
}

// Define more specific props for modals to ensure type safety
type AddModalProps = { isOpen: boolean; onClose: () => void; animalId: string; };
type EditModalProps<T> = { isOpen: boolean; onClose: () => void; record: T; };


interface RecordTabContentProps<T extends ItemWithId> {
  records: T[];
  itemHeight: number;
  RecordCardComponent: React.FC<{ record: T; onEdit: () => void; onDelete: () => void; }>;
  AddModalComponent: React.FC<AddModalProps>;
  EditModalComponent: React.FC<EditModalProps<T>>;
  animalId: string;
  addRecordLabel: string;
  noRecordsLabel: string;
  noRecordsMessage: string;
  recordType: RecordType;
}

const RecordTabContent = <T extends ItemWithId>({
  records,
  itemHeight,
  RecordCardComponent,
  AddModalComponent,
  EditModalComponent,
  animalId,
  addRecordLabel,
  noRecordsLabel,
  noRecordsMessage,
  recordType,
}: RecordTabContentProps<T>) => {
  const { t } = useTranslation();
  const { deleteRecord } = useData();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState<T | null>(null);
  const [recordToDelete, setRecordToDelete] = useState<T | null>(null);

  const handleConfirmDelete = () => {
    if (recordToDelete) {
      deleteRecord(recordType, recordToDelete.id);
      setRecordToDelete(null);
    }
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={() => setIsAddModalOpen(true)} icon={<PlusCircle size={16} />}>
          {addRecordLabel}
        </Button>
      </div>
      <div className="flex-1 min-h-[40vh]">
        {records.length > 0 ? (
          <VirtualizedList
            items={records}
            itemHeight={itemHeight}
            renderItem={(record) => (
              <div className="px-0.5 py-2">
                <RecordCardComponent
                  record={record}
                  onEdit={() => setRecordToEdit(record)}
                  onDelete={() => setRecordToDelete(record)}
                />
              </div>
            )}
          />
        ) : (
          <div className="text-center py-10">
            <h3 className="text-lg font-semibold text-foreground/80">{noRecordsLabel}</h3>
            <p className="text-muted-foreground mt-1">{noRecordsMessage}</p>
          </div>
        )}
      </div>

      {isAddModalOpen && (
        <AddModalComponent
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          animalId={animalId}
        />
      )}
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
    </div>
  );
};

export default RecordTabContent;
