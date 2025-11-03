import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { getItem, setItem } from '../utils/localStorage';
import { Animal, BreedingRecord, HealthRecord, MilkRecord, FinancialTransaction, AppSettings, Task } from '../types';
import { generateId } from '../utils/helpers';
import { generateTasksForBreedingRecord } from '../utils/tasks';

export type RecordType = 'animals' | 'breedingRecords' | 'healthRecords' | 'milkRecords' | 'financialTransactions' | 'tasks';
export type RecordItem = Animal | BreedingRecord | HealthRecord | MilkRecord | FinancialTransaction | Task;

interface DataContextType {
  animals: Animal[];
  breedingRecords: BreedingRecord[];
  healthRecords: HealthRecord[];
  milkRecords: MilkRecord[];
  financialTransactions: FinancialTransaction[];
  tasks: Task[];
  settings: AppSettings;
  loading: boolean;
  refreshData: () => void;
  addRecord: <K extends RecordType>(key: K, newRecordData: Omit<Extract<RecordItem, { id: string }>, 'id' | 'createdAt' | 'updatedAt'>) => Extract<RecordItem, { id: string }>;
  updateRecord: <K extends RecordType>(key: K, updatedRecord: Extract<RecordItem, { id: string }>) => void;
  deleteRecord: (key: RecordType, recordId: string) => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  clearAllData: () => void;
  importData: (data: any) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const defaultSettings: AppSettings = {
  language: 'en',
  theme: 'system',
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    animals: [] as Animal[],
    breedingRecords: [] as BreedingRecord[],
    healthRecords: [] as HealthRecord[],
    milkRecords: [] as MilkRecord[],
    financialTransactions: [] as FinancialTransaction[],
    tasks: [] as Task[],
    settings: defaultSettings,
  });

  const refreshData = useCallback(() => {
    setLoading(true);
    const allData = {
      animals: getItem<Animal[]>('animals') || [],
      breedingRecords: getItem<BreedingRecord[]>('breedingRecords') || [],
      healthRecords: getItem<HealthRecord[]>('healthRecords') || [],
      milkRecords: getItem<MilkRecord[]>('milkRecords') || [],
      financialTransactions: getItem<FinancialTransaction[]>('financialTransactions') || [],
      tasks: getItem<Task[]>('tasks') || [],
      settings: getItem<AppSettings>('settings') || defaultSettings,
    };
    setData(allData);
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const addRecord = <K extends RecordType>(key: K, newRecordData: Omit<Extract<RecordItem, { id: string }>, 'id' | 'createdAt' | 'updatedAt'>): Extract<RecordItem, { id: string }> => {
    const now = new Date().toISOString();
    const newRecord = {
      ...newRecordData,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    } as Extract<RecordItem, { id: string }>;

    const items = getItem<RecordItem[]>(key) || [];
    setItem(key, [newRecord, ...items]);

    // Handle side-effects for specific record types
    if (key === 'breedingRecords') {
        const breedingRecord = newRecord as BreedingRecord;
        const allTasks = getItem<Task[]>('tasks') || [];
        
        // Generate new tasks if it's an AI record
        if (breedingRecord.eventType === 'AI') {
            const newTasks = generateTasksForBreedingRecord(breedingRecord, allTasks);
            if (newTasks.length > 0) {
                setItem('tasks', [...allTasks, ...newTasks]);
            }
        }
        
        // Update animal's pregnancy status if it's a Calving record
        if (breedingRecord.eventType === 'Calving') {
            const animals = getItem<Animal[]>('animals') || [];
            const parentAnimalIndex = animals.findIndex(a => a.id === breedingRecord.animalId);
            if (parentAnimalIndex > -1 && !animals[parentAnimalIndex].hasBeenPregnant) {
                const updatedAnimal = { ...animals[parentAnimalIndex], hasBeenPregnant: true, updatedAt: now };
                animals[parentAnimalIndex] = updatedAnimal;
                setItem('animals', animals);
            }
        }
    }

    refreshData();
    return newRecord;
  };

  const updateRecord = <K extends RecordType>(key: K, updatedRecord: Extract<RecordItem, { id: string }>) => {
    const items = getItem<RecordItem[]>(key) || [];
    const updatedItems = items.map(item => item.id === updatedRecord.id ? { ...updatedRecord, updatedAt: new Date().toISOString() } : item);
    setItem(key, updatedItems);
    refreshData();
  };

  const deleteRecord = (key: RecordType, recordId: string) => {
    const items = getItem<RecordItem[]>(key) || [];
    const updatedItems = items.filter(item => item.id !== recordId);
    setItem(key, updatedItems);
    refreshData();
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    const currentSettings = getItem<AppSettings>('settings') || defaultSettings;
    const updatedSettings = { ...currentSettings, ...newSettings };
    setItem('settings', updatedSettings);
    refreshData();
  };
  
  const clearAllData = () => {
    ['animals', 'breedingRecords', 'healthRecords', 'milkRecords', 'financialTransactions', 'settings', 'tasks', 'notifications'].forEach(key => {
      localStorage.removeItem(key);
    });
  };

  const importData = (importedData: any) => {
    clearAllData();
    Object.keys(importedData).forEach(key => {
      setItem(key, importedData[key]);
    });
    refreshData();
  };

  const value = {
    ...data,
    loading,
    refreshData,
    addRecord,
    updateRecord,
    deleteRecord,
    updateSettings,
    clearAllData,
    importData,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
