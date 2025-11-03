import { BreedingRecord, Notification } from '../types';
import { add, formatISO } from 'date-fns';
import { generateId } from './helpers';

const PREGNANCY_CHECK_DAYS = 21;
const CALVING_DUE_DAYS = 283;

export const generateNotificationsForRecord = (record: BreedingRecord, existingNotifications: Notification[]): Notification[] => {
  const newNotifications: Notification[] = [];
  const now = new Date().toISOString();

  // Check for pregnancy check notification
  const pregnancyCheckId = `pc-${record.id}`;
  if (!existingNotifications.some(n => n.id === pregnancyCheckId)) {
    const dueDate = add(new Date(record.eventDate), { days: PREGNANCY_CHECK_DAYS });
    newNotifications.push({
      id: pregnancyCheckId,
      animalId: record.animalId,
      type: 'Pregnancy Check',
      message: `Pregnancy check due.`,
      date: formatISO(dueDate, { representation: 'date' }),
      isRead: false,
      createdAt: now
    });
  }
  
  // Check for calving due notification
  const calvingDueId = `cd-${record.id}`;
  if (!existingNotifications.some(n => n.id === calvingDueId)) {
    const dueDate = add(new Date(record.eventDate), { days: CALVING_DUE_DAYS });
    newNotifications.push({
      id: calvingDueId,
      animalId: record.animalId,
      type: 'Calving Due',
      message: `Expected to calve.`,
      date: formatISO(dueDate, { representation: 'date' }),
      isRead: false,
      createdAt: now
    });
  }

  return newNotifications;
};

export const generateAllNotifications = (breedingRecords: BreedingRecord[], existingNotifications: Notification[]): Notification[] => {
    let allNewNotifications: Notification[] = [];
    const aiRecords = breedingRecords.filter(r => r.eventType === 'AI');
    
    aiRecords.forEach(record => {
        const notificationsForRecord = generateNotificationsForRecord(record, existingNotifications);
        allNewNotifications = [...allNewNotifications, ...notificationsForRecord];
    });

    return allNewNotifications;
};
