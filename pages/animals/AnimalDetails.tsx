import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Animal } from '../../types';
import PageLayout from '../../components/layout/PageLayout';
import Card from '../../components/common/Card';
import { formatAge } from '../../utils/formatters';
import { useTranslation } from '../../hooks/useTranslation';
import { Edit, Trash2, ArrowLeft, Calendar, Heart, Droplet, Activity, Beef, BarChartHorizontal } from 'lucide-react';
import Button from '../../components/common/Button';
import EditAnimalModal from '../../components/animals/EditAnimalModal';
import ConfirmationModal from '../../components/common/ConfirmationModal';
import { useData } from '../../contexts/DataContext';
import Loader from '../../components/common/Loader';
import RecordTabContent from '../../components/common/RecordTabContent';

// Import Cards
import BreedingRecordCard from '../../components/breeding/BreedingRecordCard';
import HealthRecordCard from '../../components/health/HealthRecordCard';
import MilkRecordCard from '../../components/milk/MilkRecordCard';

// Import Modals
import AddBreedingRecordModal from '../../components/breeding/AddBreedingRecordModal';
import EditBreedingRecordModal from '../../components/breeding/EditBreedingRecordModal';
import AddHealthRecordModal from '../../components/health/AddHealthRecordModal';
import EditHealthRecordModal from '../../components/health/EditHealthRecordModal';
import AddMilkRecordModal from '../../components/milk/AddMilkRecordModal';
import EditMilkRecordModal from '../../components/milk/EditMilkRecordModal';

// Import Analytics
import LactationCurveReport from '../../components/animals/analytics/LactationCurveReport';
import BreedingEfficiencyReport from '../../components/animals/analytics/BreedingEfficiencyReport';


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
                ? 'border-primary text-primary bg-primary/10'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary'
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
  const { animals, breedingRecords, healthRecords, milkRecords, deleteRecord } = useData();

  const [animal, setAnimal] = useState<Animal | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const currentAnimal = animals.find(a => a.id === animalId);
    if (currentAnimal) {
      setAnimal(currentAnimal);
    } else if (animals.length > 0) { // Avoid navigation flicker on initial load
      navigate('/animals');
    }
  }, [animalId, animals, navigate]);
  
  const animalBreedingRecords = useMemo(() => breedingRecords.filter(r => r.animalId === animalId), [breedingRecords, animalId]);
  const animalHealthRecords = useMemo(() => healthRecords.filter(r => r.animalId === animalId), [healthRecords, animalId]);
  const animalMilkRecords = useMemo(() => milkRecords.filter(r => r.animalId === animalId), [milkRecords, animalId]);

  const handleDeleteAnimal = () => {
    if (animal) {
      deleteRecord('animals', animal.id);
      navigate('/animals');
    }
  };

  const recentActivity = useMemo(() => {
    const combined = [
        ...animalBreedingRecords.map(r => ({ ...r, recordType: 'breeding' as const, date: r.eventDate })),
        ...animalHealthRecords.map(r => ({ ...r, recordType: 'health' as const, date: r.eventDate })),
        ...animalMilkRecords.map(r => ({ ...r, recordType: 'milk' as const, date: r.date })),
    ];
    return combined.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
  }, [animalBreedingRecords, animalHealthRecords, animalMilkRecords]);

  if (!animal) {
    return <Loader />;
  }

  const tabs = [
    { id: 'overview', label: t('overview'), icon: <Calendar size={20} /> },
    { id: 'breeding', label: t('breeding'), icon: <Heart size={20} /> },
    { id: 'health', label: t('health'), icon: <Activity size={20} /> },
    { id: 'milk', label: t('milk'), icon: <Droplet size={20} /> },
  ];

  if (animal.gender === 'Female') {
    tabs.push({ id: 'analytics', label: t('analytics'), icon: <BarChartHorizontal size={20} /> });
  }

  return (
    <PageLayout title="">
        <div className=" -mx-4 -mt-4">
          <div className="bg-card p-4 border-b border-border">
            <div className="flex justify-between items-center mb-4">
                <Button variant="secondary" onClick={() => navigate(-1)} icon={<ArrowLeft size={16}/>}>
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

            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-20 h-20 bg-secondary rounded-full flex items-center justify-center overflow-hidden">
                {animal.photo ? (
                  <img src={animal.photo} alt={animal.name} className="w-full h-full object-cover rounded-full" />
                ) : (
                  <Beef className="w-10 h-10 text-muted-foreground" />
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{animal.name}</h1>
                <p className="text-muted-foreground text-sm mt-1">{t('tagNumber')}: {animal.tagNumber || 'N/A'}</p>
              </div>
            </div>
          </div>
          
          <Card className="m-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="font-semibold text-foreground/80">{t('species')}:</span> {animal.species}</div>
                  <div><span className="font-semibold text-foreground/80">{t('gender')}:</span> {animal.gender}</div>
                  <div><span className="font-semibold text-foreground/80">{t('breed')}:</span> {animal.breed || 'N/A'}</div>
                  <div><span className="font-semibold text-foreground/80">{t('sortByAge')}:</span> {formatAge(animal.dateOfBirth)}</div>
                  <div className="col-span-2"><span className="font-semibold text-foreground/80">Status:</span> 
                      <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
                          animal.status === 'Active' ? 'bg-green-500/10 text-green-700' : 'bg-secondary text-secondary-foreground'
                      }`}>
                          {animal.status}
                      </span>
                  </div>
              </div>
          </Card>
        </div>


      <div className="mt-4 border-t border-b border-border -mx-4 bg-card">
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
        {activeTab === 'overview' && (
             <div>
                <h3 className="text-lg font-bold text-foreground mb-4">{t('recentActivity')}</h3>
                {recentActivity.length > 0 ? (
                    <div className="space-y-4">
                        {recentActivity.map(event => {
                            switch(event.recordType) {
                                case 'breeding': return <BreedingRecordCard key={event.id} record={event} />;
                                case 'health': return <HealthRecordCard key={event.id} record={event} />;
                                case 'milk': return <MilkRecordCard key={event.id} record={event} />;
                                default: return null;
                            }
                        })}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <h3 className="text-lg font-semibold text-foreground/80">{t('noRecentActivity')}</h3>
                        <p className="text-muted-foreground mt-1">{t('animalNoActivity')}</p>
                    </div>
                )}
             </div>
        )}
        {activeTab === 'breeding' && animalId && (
          <RecordTabContent
            records={[...animalBreedingRecords].sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())}
            itemHeight={100}
            RecordCardComponent={BreedingRecordCard}
            AddModalComponent={AddBreedingRecordModal}
            EditModalComponent={EditBreedingRecordModal}
            animalId={animalId}
            addRecordLabel={t('addBreedingRecord')}
            noRecordsLabel={t('noBreedingRecords')}
            noRecordsMessage="Click the button above to add the first one."
            recordType="breedingRecords"
          />
        )}
        {activeTab === 'health' && animalId && (
          <RecordTabContent
            records={[...animalHealthRecords].sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())}
            itemHeight={100}
            RecordCardComponent={HealthRecordCard}
            AddModalComponent={AddHealthRecordModal}
            EditModalComponent={EditHealthRecordModal}
            animalId={animalId}
            addRecordLabel={t('addHealthRecord')}
            noRecordsLabel={t('noHealthRecords')}
            noRecordsMessage="Click the button above to add the first one."
            recordType="healthRecords"
          />
        )}
        {activeTab === 'milk' && animalId && (
          <RecordTabContent
            records={[...animalMilkRecords].sort((a, b) => {
              const dateComparison = new Date(b.date).getTime() - new Date(a.date).getTime();
              if (dateComparison !== 0) return dateComparison;
              const timeOrder = { PM: 3, Noon: 2, AM: 1 };
              return (timeOrder[b.timeOfDay] || 0) - (timeOrder[a.timeOfDay] || 0);
            })}
            itemHeight={100}
            RecordCardComponent={MilkRecordCard}
            AddModalComponent={AddMilkRecordModal}
            EditModalComponent={EditMilkRecordModal}
            animalId={animalId}
            addRecordLabel={t('addMilkRecord')}
            noRecordsLabel={t('noMilkRecords')}
            noRecordsMessage="Click the button above to add the first one."
            recordType="milkRecords"
          />
        )}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <LactationCurveReport 
              animal={animal}
              milkRecords={animalMilkRecords}
              breedingRecords={animalBreedingRecords}
            />
            <BreedingEfficiencyReport 
              animal={animal}
              breedingRecords={animalBreedingRecords}
            />
          </div>
        )}
      </div>

      {isEditModalOpen &&
        <EditAnimalModal 
          animal={animal} 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
        />
      }
      
      <ConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteAnimal}
        title={t('deleteConfirmationTitle')}
        message={`${t('deleteConfirmationMessage')} "${animal.name}"?`}
      />
    </PageLayout>
  );
}
