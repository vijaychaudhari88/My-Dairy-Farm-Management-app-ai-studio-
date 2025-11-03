import { BreedingRecord, MilkRecord, Animal } from '../types';
import { differenceInDays, parseISO } from 'date-fns';

export interface LactationCycle {
  lactationNumber: number;
  startDate: string;
  endDate: string | null;
  data: { daysInMilk: number, quantity: number }[];
  totalYield: number;
  peakYield: number;
}

export const getLactationCycles = (animalMilkRecords: MilkRecord[], animalBreedingRecords: BreedingRecord[]): LactationCycle[] => {
  const calvingEvents = animalBreedingRecords
    .filter(r => r.eventType === 'Calving' && r.calvingDetails?.outcome === 'Live')
    .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());

  if (calvingEvents.length === 0) {
    return [];
  }

  const cycles: LactationCycle[] = [];

  for (let i = 0; i < calvingEvents.length; i++) {
    const startDate = calvingEvents[i].eventDate;
    const endDate = (i + 1 < calvingEvents.length) ? calvingEvents[i + 1].eventDate : null;

    const cycleMilkRecords = animalMilkRecords.filter(record => {
      const recordDate = new Date(record.date).getTime();
      const cycleStartDate = new Date(startDate).getTime();
      if (endDate) {
        const cycleEndDate = new Date(endDate).getTime();
        return recordDate >= cycleStartDate && recordDate < cycleEndDate;
      }
      return recordDate >= cycleStartDate;
    });

    const dailyTotals: { [key: string]: number } = {};
    cycleMilkRecords.forEach(r => {
        dailyTotals[r.date] = (dailyTotals[r.date] || 0) + r.quantityInLiters;
    });

    const data = Object.entries(dailyTotals).map(([date, quantity]) => ({
      daysInMilk: differenceInDays(parseISO(date), parseISO(startDate)),
      quantity,
    })).sort((a, b) => a.daysInMilk - b.daysInMilk);

    if (data.length > 0) {
        const totalYield = data.reduce((sum, d) => sum + d.quantity, 0);
        const peakYield = Math.max(...data.map(d => d.quantity));

        cycles.push({
            lactationNumber: i + 1,
            startDate,
            endDate,
            data,
            totalYield,
            peakYield,
        });
    }
  }

  return cycles.reverse(); // Show most recent first
};

export interface BreedingEfficiencyStats {
    averageCalvingInterval: number | null;
    averageDaysOpen: number | null;
}

export const calculateBreedingEfficiency = (animalBreedingRecords: BreedingRecord[]): BreedingEfficiencyStats => {
    const sortedCalvingEvents = animalBreedingRecords
        .filter(r => r.eventType === 'Calving' && r.calvingDetails?.outcome === 'Live')
        .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());

    const sortedAIEvents = animalBreedingRecords
        .filter(r => r.eventType === 'AI')
        .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());
        
    let totalInterval = 0;
    let intervalCount = 0;
    if (sortedCalvingEvents.length > 1) {
        for (let i = 1; i < sortedCalvingEvents.length; i++) {
            const interval = differenceInDays(
                parseISO(sortedCalvingEvents[i].eventDate),
                parseISO(sortedCalvingEvents[i - 1].eventDate)
            );
            totalInterval += interval;
            intervalCount++;
        }
    }

    let totalDaysOpen = 0;
    let daysOpenCount = 0;
    for (let i = 0; i < sortedCalvingEvents.length; i++) {
        const calvingDate = parseISO(sortedCalvingEvents[i].eventDate);
        const nextCalvingDate = i + 1 < sortedCalvingEvents.length ? parseISO(sortedCalvingEvents[i+1].eventDate) : null;

        // Find the first AI event after this calving that is before the next calving
        const successfulAI = sortedAIEvents.find(ai => {
            const aiDate = parseISO(ai.eventDate);
            if (aiDate > calvingDate) {
                return nextCalvingDate ? aiDate < nextCalvingDate : true;
            }
            return false;
        });

        if (successfulAI) {
            const daysOpen = differenceInDays(parseISO(successfulAI.eventDate), calvingDate);
            totalDaysOpen += daysOpen;
            daysOpenCount++;
        }
    }

    return {
        averageCalvingInterval: intervalCount > 0 ? Math.round(totalInterval / intervalCount) : null,
        averageDaysOpen: daysOpenCount > 0 ? Math.round(totalDaysOpen / daysOpenCount) : null,
    };
};