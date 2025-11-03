import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Animal, BreedingRecord, HealthRecord, MilkRecord } from '../../types';
import { getItem, setItem } from '../../utils/localStorage';
import PageLayout from '../../components/layout/PageLayout';
import Card from '../../components/common/Card';
import { formatAge } from '../../utils/formatters';
import { useTranslation } from '../../hooks/useTranslation';
import { Edit, Trash2, ArrowLeft, Calendar, Heart, Droplet, Activity, PlusCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import EditAnimalModal from '../../components/animals/EditAnimalModal';
import ConfirmationModal from '../../components/common/ConfirmationModal';
import AddBreedingRecordModal from '../../components/breeding/AddBreedingRecordModal';
import BreedingRecordCard from '../../components/breeding/BreedingRecordCard';
import AddHealthRecordModal from '../../components/health/AddHealthRecordModal';
import HealthRecordCard from '../../components/health/HealthRecordCard';
import AddMilkRecordModal from '../../components/milk/AddMilkRecordModal';
import MilkRecordCard from '../../components/milk/MilkRecordCard';

const TabButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex-1 flex flex-col items-center justify-center p-3 text-sm font-medium border-b-2 transition-colors ${
            isActive
                ? 'border-blue-600 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100'
        }`}
    >
        {icon}
        <span className="mt-1">{label}</span>
    </button>
);

export default function AnimalDetails() {
  const { animalId } = useParams<{ animalId: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [animal, setAnimal] = useState<Animal | null>(null);
  const [breedingRecords, setBreedingRecords] = useState<BreedingRecord[]>([]);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [milkRecords, setMilkRecords] = useState<MilkRecord[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddBreedingModalOpen, setIsAddBreedingModalOpen] = useState(false);
  const [isAddHealthModalOpen, setIsAddHealthModalOpen] = useState(false);
  const [isAddMilkModalOpen, setIsAddMilkModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (animalId) {
      const animals = getItem<Animal[]>('animals') || [];
      const currentAnimal = animals.find(a => a.id === animalId);
      if (currentAnimal) {
        setAnimal(currentAnimal);
        const allBreedingRecords = getItem<BreedingRecord[]>('breedingRecords') || [];
        const animalBreedingRecords = allBreedingRecords.filter(r => r.animalId === animalId);
        setBreedingRecords(animalBreedingRecords);

        const allHealthRecords = getItem<HealthRecord[]>('healthRecords') || [];
        const animalHealthRecords = allHealthRecords.filter(r => r.animalId === animalId);
        setHealthRecords(animalHealthRecords);

        const allMilkRecords = getItem<MilkRecord[]>('milkRecords') || [];
        const animalMilkRecords = allMilkRecords.filter(r => r.animalId === animalId);
        setMilkRecords(animalMilkRecords);
      } else {
        navigate('/animals');
      }
    }
  }, [animalId, navigate]);

  // FIX: Changed handler to be parameter-less to match the child component's prop type.
  // The modal saves the data, this handler just refreshes the state.
  const handleAnimalUpdated = () => {
    if (animalId) {
      const animals = getItem<Animal[]>('animals') || [];
      const currentAnimal = animals.find(a => a.id === animalId);
      if (currentAnimal) {
        setAnimal(currentAnimal);
      }
    }
  };

  const handleDelete = () => {
    if (!animal) return;
    const animals = getItem<Animal[]>('animals') || [];
    const updatedAnimals = animals.filter(a => a.id !== animal.id);
    setItem('animals', updatedAnimals);
    navigate('/animals');
  };

  // FIX: Changed handler to be parameter-less to match the child component's prop type.
  // The modal saves the data, this handler just refreshes the state.
  const handleBreedingRecordAdded = () => {
    if (animalId) {
      const allBreedingRecords = getItem<BreedingRecord[]>('breedingRecords') || [];
      const animalBreedingRecords = allBreedingRecords.filter(r => r.animalId === animalId);
      setBreedingRecords(animalBreedingRecords);

      const animals = getItem<Animal[]>('animals') || [];
      const currentAnimal = animals.find(a => a.id === animalId);
      if (currentAnimal) {
        setAnimal(currentAnimal);
      }
    }
  };

  // FIX: Changed handler to be parameter-less to match the child component's prop type.
  // The modal saves the data, this handler just refreshes the state.
  const handleHealthRecordAdded = () => {
    if (animalId) {
      const allHealthRecords = getItem<HealthRecord[]>('healthRecords') || [];
      const animalHealthRecords = allHealthRecords.filter(r => r.animalId === animalId);
      setHealthRecords(animalHealthRecords);
    }
  };

  // FIX: Changed handler to be parameter-less to match the child component's prop type.
  // The modal saves the data, this handler just refreshes the state.
  const handleMilkRecordAdded = () => {
    if (animalId) {
      const allMilkRecords = getItem<MilkRecord[]>('milkRecords') || [];
      const animalMilkRecords = allMilkRecords.filter(r => r.animalId === animalId);
      setMilkRecords(animalMilkRecords);
    }
  };

  const sortedBreedingRecords = useMemo(() => {
    return [...breedingRecords].sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
  }, [breedingRecords]);

  const sortedHealthRecords = useMemo(() => {
    return [...healthRecords].sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
  }, [healthRecords]);

  const sortedMilkRecords = useMemo(() => {
    return [...milkRecords].sort((a, b) => {
      const dateComparison = new Date(b.date).getTime() - new Date(a.date).getTime();
      if (dateComparison !== 0) return dateComparison;
      // If dates are the same, sort by time of day (PM > Noon > AM)
      const timeOrder = { PM: 3, Noon: 2, AM: 1 };
      return (timeOrder[b.timeOfDay] || 0) - (timeOrder[a.timeOfDay] || 0);
    });
  }, [milkRecords]);

  if (!animal) {
    return (
        <div className="flex justify-center items-center h-full">
            <p>Loading...</p>
        </div>
    );
  }

  const tabs = [
    { id: 'overview', label: t('overview'), icon: <Calendar size={20} /> },
    { id: 'breeding', label: t('breeding'), icon: <Heart size={20} /> },
    { id: 'health', label: t('health'), icon: <Activity size={20} /> },
    { id: 'milk', label: t('milk'), icon: <Droplet size={20} /> },
  ];

  return (
    <PageLayout title={animal.name}>
        <div className=" -mx-4 -mt-4 px-4 pb-2 border-b bg-white">
            <div className="flex justify-between items-center">
                <Button variant="secondary" onClick={() => navigate('/animals')} icon={<ArrowLeft size={16}/>}>
                    {t('goBack')}
                </Button>
                <div className="flex items-center gap-2">
                    <Button variant="secondary" onClick={() => setIsEditModalOpen(true)} icon={<Edit size={16}/>}>
                        {t('edit')}
                    </Button>
                    <Button variant="danger" onClick={() => setIsDeleteModalOpen(true)} icon={<Trash2 size={16}/>}>
                        {t('delete')}
                    </Button>
                </div>
            </div>
            <p className="text-gray-500 text-sm mt-1">{t('tagNumber')}: {animal.tagNumber || 'N/A'}</p>
        </div>

      <div className="mt-4">
        <Card>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="font-semibold text-gray-600">{t('species')}:</span> {animal.species}</div>
                <div><span className="font-semibold text-gray-600">{t('gender')}:</span> {animal.gender}</div>
                <div><span className="font-semibold text-gray-600">{t('breed')}:</span> {animal.breed || 'N/A'}</div>
                <div><span className="font-semibold text-gray-600">{t('sortByAge')}:</span> {formatAge(animal.dateOfBirth)}</div>
                <div className="col-span-2"><span className="font-semibold text-gray-600">Status:</span> 
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
                        animal.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                        {animal.status}
                    </span>
                </div>
            </div>
        </Card>
      </div>

      <div className="mt-4 border-t border-b border-gray-200 -mx-4 bg-white">
        <div className="flex">
            {tabs.map(tab => (
                 <TabButton 
                    key={tab.id}
                    label={tab.label}
                    icon={tab.icon}
                    isActive={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                 />
            ))}
        </div>
      </div>
        
      <div className="mt-4">
        {activeTab === 'overview' && <div>Overview content goes here.</div>}
        {activeTab === 'breeding' && (
          <div>
            <div className="flex justify-end mb-4">
                <Button onClick={() => setIsAddBreedingModalOpen(true)} icon={<PlusCircle size={16}/>}>
                    {t('addBreedingRecord')}
                </Button>
            </div>
            {sortedBreedingRecords.length > 0 ? (
                <div className="space-y-4">
                    {sortedBreedingRecords.map(record => (
                        <BreedingRecordCard key={record.id} record={record} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10">
                    <h3 className="text-lg font-semibold text-gray-700">{t('noBreedingRecords')}</h3>
                    <p className="text-gray-500 mt-1">Click the button above to add the first one.</p>
                </div>
            )}
          </div>
        )}
        {activeTab === 'health' && (
          <div>
            <div className="flex justify-end mb-4">
                <Button onClick={() => setIsAddHealthModalOpen(true)} icon={<PlusCircle size={16}/>}>
                    {t('addHealthRecord')}
                </Button>
            </div>
            {sortedHealthRecords.length > 0 ? (
                <div className="space-y-4">
                    {sortedHealthRecords.map(record => (
                        <HealthRecordCard key={record.id} record={record} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10">
                    <h3 className="text-lg font-semibold text-gray-700">{t('noHealthRecords')}</h3>
                    <p className="text-gray-500 mt-1">Click the button above to add the first one.</p>
                </div>
            )}
          </div>
        )}
        {activeTab === 'milk' && (
          <div>
            <div className="flex justify-end mb-4">
                <Button onClick={() => setIsAddMilkModalOpen(true)} icon={<PlusCircle size={16}/>}>
                    {t('addMilkRecord')}
                </Button>
            </div>
            {sortedMilkRecords.length > 0 ? (
                <div className="space-y-4">
                    {sortedMilkRecords.map(record => (
                        <MilkRecordCard key={record.id} record={record} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10">
                    <h3 className="text-lg font-semibold text-gray-700">{t('noMilkRecords')}</h3>
                    <p className="text-gray-500 mt-1">Click the button above to add the first one.</p>
                </div>
            )}
          </div>
        )}
      </div>

      {isEditModalOpen &&
        <EditAnimalModal 
          animal={animal} 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
          onAnimalUpdated={handleAnimalUpdated} 
        />
      }
      {animalId && isAddBreedingModalOpen && (
        <AddBreedingRecordModal
            isOpen={isAddBreedingModalOpen}
            onClose={() => setIsAddBreedingModalOpen(false)}
            onRecordAdded={handleBreedingRecordAdded}
            animalId={animalId}
        />
      )}
      {animalId && isAddHealthModalOpen && (
        <AddHealthRecordModal
            isOpen={isAddHealthModalOpen}
            onClose={() => setIsAddHealthModalOpen(false)}
            onRecordAdded={handleHealthRecordAdded}
            animalId={animalId}
        />
      )}
      {animalId && isAddMilkModalOpen && (
        <AddMilkRecordModal
            isOpen={isAddMilkModalOpen}
            onClose={() => setIsAddMilkModalOpen(false)}
            onRecordAdded={handleMilkRecordAdded}
            animalId={animalId}
        />
      )}
      <ConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title={t('deleteConfirmationTitle')}
        message={`${t('deleteConfirmationMessage')} "${animal.name}"?`}
      />
    </PageLayout>
  );
}