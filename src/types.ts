export type Species = "Cow" | "Buffalo";
export type Gender = "Male" | "Female";
export type AnimalStatus = "Active" | "Sold" | "Deceased";

export interface Animal {
  id: string;
  name: string;
  tagNumber: string | null;
  species: Species;
  gender: Gender;
  breed: string | null;
  dateOfBirth: string | null;
  status: AnimalStatus;
  photo: string | null; // base64
  hasBeenPregnant: boolean;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export type BreedingEventType = "Heat" | "AI" | "Calving";
export type CalvingEase = "Easy" | "Difficult" | "Assisted";

export interface BreedingRecord {
  id: string;
  animalId: string;
  eventType: BreedingEventType;
  eventDate: string; // ISO 8601
  notes: string | null;
  aiDetails?: {
    sireId: string | null;
    strawId: string | null;
  };
  calvingDetails?: {
    outcome: 'Live' | 'Stillborn';
    calfGender: 'Male' | 'Female';
    calfCount: number;
    ease: CalvingEase;
  };
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export type HealthEventType = "Vaccination" | "Deworming" | "Treatment" | "Dehorning";

export interface HealthRecord {
  id: string;
  animalId: string;
  eventType: HealthEventType;
  eventDate: string; // ISO 8601
  notes: string | null;
  vaccinationDetails?: {
    vaccineName: string;
    dosage: string | null;
  };
  dewormingDetails?: {
    dewormerName: string;
    dosage: string | null;
  };
  treatmentDetails?: {
    symptoms: string | null;
    diagnosis: string | null;
    treatmentAdministered: string;
    veterinarian: string | null;
  };
  dehorningDetails?: {
    method: string;
  };
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export type TransactionType = 'Income' | 'Expense';
export type IncomeCategory = 'Milk Sale' | 'Animal Sale' | 'Other';
export type ExpenseCategory = 'Feed' | 'Veterinary' | 'Equipment' | 'Labor' | 'Other';

export interface FinancialTransaction {
  id: string;
  type: TransactionType;
  category: IncomeCategory | ExpenseCategory;
  amount: number;
  date: string; // YYYY-MM-DD
  notes: string | null;
  animalId: string | null; // Link to a specific animal
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export type TimeOfDay = "AM" | "Noon" | "PM";

export interface MilkRecord {
  id: string;
  animalId: string;
  date: string; // ISO 8601 YYYY-MM-DD
  timeOfDay: TimeOfDay;
  quantityInLiters: number;
  notes: string | null;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export type Theme = 'light' | 'dark' | 'system';

export interface AppSettings {
    language: 'en' | 'hi' | 'gu';
    theme?: Theme;
}

// FIX: Add Notification type for data migration and legacy components.
export interface Notification {
  id: string;
  animalId: string;
  type: 'Pregnancy Check' | 'Calving Due';
  message: string;
  date: string; // ISO 8601 YYYY-MM-DD
  isRead: boolean;
  createdAt: string; // ISO 8601
}

export type TaskStatus = 'pending' | 'completed';
export type TaskSource = 'system' | 'user';
export type TaskType = 'Pregnancy Check' | 'Calving Due' | 'Custom';

export interface Task {
  id: string;
  animalId: string | null;
  type: TaskType;
  title: string;
  dueDate: string; // ISO 8601 YYYY-MM-DD
  status: TaskStatus;
  source: TaskSource;
  createdAt: string; // ISO 8601
}
