import { getItem, setItem } from './localStorage';

// This is a placeholder for a real migration. 
// It checks for a fictional `animalType` field and converts it.
export const migrateAnimalData = () => {
  const animals = getItem<any[]>('animals');
  let migrated = false;

  if (animals && animals.length > 0) {
    const updatedAnimals = animals.map(animal => {
      if (animal.animalType && !animal.species) {
        migrated = true;
        const { animalType, ...rest } = animal;
        let species = 'Cow';
        let gender = 'Female';
        let hasBeenPregnant = false;

        switch(animalType) {
          case "Cow":
            hasBeenPregnant = true;
            break;
          case "Buffalo":
            species = "Buffalo";
            hasBeenPregnant = true;
            break;
          case "Bull":
            gender = "Male";
            break;
          case "Heifer":
            // Heifer state
            break;
        }
        
        return {
          ...rest,
          species,
          gender,
          hasBeenPregnant,
        };
      }
      return animal;
    });

    if (migrated) {
      setItem('animals', updatedAnimals);
      console.log('Successfully migrated animal data.');
    }
  }
};
