import { BreedingRecord, Task, Notification } from '../types';
import { add, formatISO } from 'date-fns';
import { getItem, removeItem, setItem } from './localStorage';

const PREGNANCY_CHECK_DAYS = 21;
const CALVING_DUE_DAYS = 283;

export const generateTasksForBreedingRecord = (record: BreedingRecord, existingTasks: Task[]): Task[] => {
  const newTasks: Task[] = [];
  const now = new Date().toISOString();

  // Check for pregnancy check task
  const pregnancyCheckId = `pc-${record.id}`;
  if (!existingTasks.some(n => n.id === pregnancyCheckId)) {
    const dueDate = add(new Date(record.eventDate), { days: PREGNANCY_CHECK_DAYS });
    newTasks.push({
      id: pregnancyCheckId,
      animalId: record.animalId,
      type: 'Pregnancy Check',
      title: 'Pregnancy check due.',
      dueDate: formatISO(dueDate, { representation: 'date' }),
      status: 'pending',
      source: 'system',
      createdAt: now
    });
  }
  
  // Check for calving due task
  const calvingDueId = `cd-${record.id}`;
  if (!existingTasks.some(n => n.id === calvingDueId)) {
    const dueDate = add(new Date(record.eventDate), { days: CALVING_DUE_DAYS });
    newTasks.push({
      id: calvingDueId,
      animalId: record.animalId,
      type: 'Calving Due',
      title: `Expected to calve.`,
      dueDate: formatISO(dueDate, { representation: 'date' }),
      status: 'pending',
      source: 'system',
      createdAt: now
    });
  }

  return newTasks;
};

export const generateAllTasks = (breedingRecords: BreedingRecord[], existingTasks: Task[]): Task[] => {
    let allNewTasks: Task[] = [];
    const aiRecords = breedingRecords.filter(r => r.eventType === 'AI');
    
    aiRecords.forEach(record => {
        const tasksForRecord = generateTasksForBreedingRecord(record, existingTasks);
        allNewTasks = [...allNewTasks, ...tasksForRecord];
    });

    return allNewTasks;
};

// One-time migration function
export const migrateNotificationsToTasks = () => {
    const notifications = getItem<Notification[]>('notifications');
    const tasks = getItem<Task[]>('tasks');

    if (notifications && !tasks) {
        console.log("Migrating notifications to tasks...");
        const migratedTasks: Task[] = notifications.map(n => ({
            id: n.id,
            animalId: n.animalId,
            type: n.type,
            title: n.message,
            dueDate: n.date,
            status: n.isRead ? 'completed' : 'pending',
            source: 'system',
            createdAt: n.createdAt,
        }));
        setItem('tasks', migratedTasks);
        removeItem('notifications'); // Clean up old data
        console.log("Migration complete.");
    }
};
