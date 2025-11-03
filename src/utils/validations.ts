import { getItem } from './localStorage';
import { Animal } from '../types';

interface ValidationResult {
  isValid: boolean;
  message?: string;
}

export const validateRequired = (value: string | null | undefined): ValidationResult => {
  if (!value || value.trim() === '') {
    return { isValid: false, message: 'This field is required' };
  }
  return { isValid: true };
};

export const validateAnimalName = (name: string, currentAnimalId?: string): ValidationResult => {
  const requiredValidation = validateRequired(name);
  if (!requiredValidation.isValid) return requiredValidation;

  const animals = getItem<Animal[]>('animals') || [];
  const isDuplicate = animals.some(animal => 
    animal.status === 'Active' &&
    animal.name.toLowerCase() === name.toLowerCase() &&
    animal.id !== currentAnimalId
  );

  if (isDuplicate) {
    return { isValid: false, message: 'An active animal with this name already exists' };
  }
  return { isValid: true };
};

export const validateTagNumber = (tagNumber: string, currentAnimalId?: string): ValidationResult => {
  if (!tagNumber) return { isValid: true }; // Optional field

  const animals = getItem<Animal[]>('animals') || [];
  const isDuplicate = animals.some(animal => 
    animal.tagNumber?.toLowerCase() === tagNumber.toLowerCase() &&
    animal.id !== currentAnimalId
  );

  if (isDuplicate) {
    return { isValid: false, message: 'This tag number is already in use' };
  }
  return { isValid: true };
};
