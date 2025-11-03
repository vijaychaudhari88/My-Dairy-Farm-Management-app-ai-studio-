import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import { LanguageProvider } from './contexts/LanguageContext';
import { seedInitialData } from './utils/data';
import FAB from './components/common/FAB';
import HamburgerMenu from './components/layout/HamburgerMenu';
import SearchOverlay from './components/search/SearchOverlay';
import QuickActionsMenu from './components/common/QuickActionsMenu';
import { migrateAnimalData } from './utils/migration';
import AIAssistant from './components/ai/AIAssistant';
import QuickActionModals from './components/common/QuickActionModals';
import { DataProvider } from './contexts/DataContext';
import Loader from './components/common/Loader';
import { ThemeProvider } from './contexts/ThemeContext';
import { migrateNotificationsToTasks } from './utils/tasks';

// Lazy load page components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const AnimalsList = lazy(() => import('./pages/animals/AnimalsList'));
const AnimalDetails = lazy(() => import('./pages/animals/AnimalDetails'));
const Events = lazy(() => import('./pages/events/Events'));
const FinanceDashboard = lazy(() => import('./pages/finance/FinanceDashboard'));
const MoreMenu = lazy(() => import('./pages/more/MoreMenu'));
const Breeding = lazy(() => import('./pages/breeding/Breeding'));
const Health = lazy(() => import('./pages/health/Health'));
const Milk = lazy(() => import('./pages/milk/Milk'));
const Reports = lazy(() => import('./pages/reports/Reports'));
const Settings = lazy(() => import('./pages/settings/Settings'));
const Help = lazy(() => import('./pages/help/Help'));
const Tasks = lazy(() => import('./pages/tasks/Tasks'));


function AppContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [activeQuickAction, setActiveQuickAction] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleActionSelect = (actionId: string) => {
    setIsQuickActionsOpen(false);
    setActiveQuickAction(actionId);
  };
  
  const handleQuickActionClose = () => {
    setActiveQuickAction(null);
  };

  return (
    <div className="h-screen bg-background text-foreground font-sans flex flex-col">
      <Header 
        onMenuClick={() => setIsMenuOpen(true)}
        onSearchClick={() => setIsSearchOpen(true)}
        onAiAssistantClick={() => setIsAiAssistantOpen(true)}
        onTasksClick={() => navigate('/tasks')}
      />
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <QuickActionsMenu isOpen={isQuickActionsOpen} onClose={() => setIsQuickActionsOpen(false)} onActionSelect={handleActionSelect} />
      <AIAssistant isOpen={isAiAssistantOpen} onClose={() => setIsAiAssistantOpen(false)} />
      <QuickActionModals activeAction={activeQuickAction} onClose={handleQuickActionClose} />

      <main className="pt-14 pb-16 flex-1 overflow-hidden">
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/animals" element={<AnimalsList />} />
            <Route path="/animals/:animalId" element={<AnimalDetails />} />
            <Route path="/events" element={<Events />} />
            <Route path="/finance" element={<FinanceDashboard />} />
            <Route path="/more" element={<MoreMenu />} />
            <Route path="/breeding" element={<Breeding />} />
            <Route path="/health" element={<Health />} />
            <Route path="/milk" element={<Milk />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
            <Route path="/tasks" element={<Tasks />} />
          </Routes>
        </Suspense>
      </main>
      <FAB onOpen={() => setIsQuickActionsOpen(true)} />
      <BottomNav />
    </div>
  );
}


function App() {
  useEffect(() => {
    // Run migrations first
    migrateAnimalData();
    migrateNotificationsToTasks();
    // Then seed initial data if needed
    seedInitialData();
  }, []);

  return (
    <DataProvider>
      <ThemeProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </ThemeProvider>
    </DataProvider>
  );
}

export default App;
