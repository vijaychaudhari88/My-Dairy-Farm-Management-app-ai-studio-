import { setItem, getItem } from './localStorage';
import { Animal, AppSettings } from '../types';
import { generateId } from './helpers';

const initialAnimals: Omit<Animal, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Ganga',
    tagNumber: 'C001',
    species: 'Cow',
    gender: 'Female',
    breed: 'Gir',
    dateOfBirth: '2021-05-15',
    status: 'Active',
    photo: null,
    hasBeenPregnant: true,
  },
  {
    name: 'Laxmi',
    tagNumber: 'B002',
    species: 'Buffalo',
    gender: 'Female',
    breed: 'Murrah',
    dateOfBirth: '2020-02-20',
    status: 'Active',
    photo: null,
    hasBeenPregnant: true,
  },
  {
    name: 'Kamla',
    tagNumber: 'H003',
    species: 'Cow',
    gender: 'Female',
    breed: 'Holstein',
    dateOfBirth: '2023-01-10',
    status: 'Active',
    photo: null,
    hasBeenPregnant: false,
  },
];

const defaultSettings: AppSettings = {
  language: 'en',
};

export const seedInitialData = () => {
  const animals = getItem<Animal[]>('animals');
  if (!animals || animals.length === 0) {
    const now = new Date().toISOString();
    const seededAnimals: Animal[] = initialAnimals.map(animal => ({
      ...animal,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    }));
    setItem('animals', seededAnimals);
  }

  const settings = getItem<AppSettings>('settings');
  if (!settings) {
    setItem('settings', defaultSettings);
  }
};
