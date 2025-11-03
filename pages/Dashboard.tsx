import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import { useTranslation } from '../hooks/useTranslation';
import { useData } from '../contexts/DataContext';
import { Animal, MilkRecord, FinancialTransaction, BreedingRecord, HealthRecord } from '../types';
import DashboardSummaryCard from '../components/dashboard/DashboardSummaryCard';
import RecentActivityItem from '../components/dashboard/RecentActivityItem';
import { Users, Droplet, Banknote, Activity } from 'lucide-react';

export default function Dashboard() {
  const { t } = useTranslation();
  const { animals, milkRecords, financialTransactions, breedingRecords, healthRecords } = useData();

  const summaryData = useMemo(() => {
    // Active Animals
    const activeAnimals = animals.filter(a => a.status === 'Active').length;

    // Milk Today
    const today = new Date().toISOString().split('T')[0];
    const milkToday = milkRecords
      .filter(r => r.date === today)
      .reduce((sum, r) => sum + r.quantityInLiters, 0);

    // Net Profit (Last 30 days)
    const thirtyDaysAgo = new Date(new Date().setDate(new Date().getDate() - 30)).getTime();
    const recentProfit = financialTransactions
      .filter(t => new Date(t.date).getTime() >= thirtyDaysAgo)
      .reduce((acc, t) => acc + (t.type === 'Income' ? t.amount : -t.amount), 0);

    // Recent Activity
    const combinedActivity = [
        ...breedingRecords.map(r => ({ ...r, type: 'breeding' as const, date: r.eventDate })),
        ...healthRecords.map(r => ({ ...r, type: 'health' as const, date: r.eventDate }))
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    const recentActivity = combinedActivity.slice(0, 5);
    
    return {
      activeAnimals,
      milkToday,
      recentProfit,
      recentActivity
    };
  }, [animals, milkRecords, financialTransactions, breedingRecords, healthRecords]);

  return (
    <PageLayout title={t('dashboardTitle')}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        <DashboardSummaryCard icon={<Users size={24} />} label={t('dashboardActiveAnimals')} value={summaryData.activeAnimals} />
        <DashboardSummaryCard icon={<Droplet size={24} />} label={t('dashboardMilkToday')} value={`${summaryData.milkToday.toFixed(2)} L`} />
        <DashboardSummaryCard icon={<Banknote size={24} />} label={t('dashboardNetProfit30D')} value={summaryData.recentProfit} isCurrency />
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-bold text-foreground flex items-center">
            <Activity size={20} className="mr-2 text-primary"/>
            {t('recentActivity')}
        </h2>
        {summaryData.recentActivity.length > 0 ? (
            <div className="mt-4 bg-card rounded-lg shadow border border-border">
                <ul className="divide-y divide-border">
                    {summaryData.recentActivity.map(event => {
                         const animal = animals.find(a => a.id === event.animalId);
                         return animal ? <RecentActivityItem key={event.id} event={event} animalName={animal.name} /> : null;
                    })}
                </ul>
            </div>
        ) : (
            <p className="mt-4 text-center text-muted-foreground py-8 bg-card rounded-lg">{t('noRecentActivity')}</p>
        )}
      </div>
    </PageLayout>
  );
}