import React, { useState, useRef } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import ConfirmationModal from '../../components/common/ConfirmationModal';
import { seedInitialData } from '../../utils/data';
import { Language, Cog, Download, Upload, Trash2, AlertTriangle, Moon, Sun, Laptop } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Theme } from '../../types';
import { getItem } from '../../utils/localStorage';

const DATA_KEYS = ['animals', 'breedingRecords', 'healthRecords', 'milkRecords', 'financialTransactions', 'settings', 'tasks'];

export default function Settings() {
  const { t, language, setLanguage } = useTranslation();
  const { clearAllData, importData } = useData();
  const { theme, setTheme } = useTheme();

  const importInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as 'en' | 'hi' | 'gu');
  };
  
  const handleExport = () => {
    try {
        const backupData: { [key: string]: any } = {};
        DATA_KEYS.forEach(key => {
            backupData[key] = getItem(key);
        });
        const jsonString = JSON.stringify(backupData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dairy-sathi-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        alert(t('dataExportedSuccess'));
    } catch (error) {
        console.error("Export failed:", error);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setIsImportModalOpen(true);
      e.target.value = ''; // Reset file input so the same file can be selected again
    }
  };

  const handleConfirmImport = () => {
    if (!selectedFile) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data && typeof data === 'object' && ('animals' in data || 'settings' in data)) {
          importData(data);
          alert(t('dataImportedSuccess'));
          // Also apply imported theme if it exists
          if (data.settings?.theme) {
            setTheme(data.settings.theme);
          }
        } else {
          throw new Error("Invalid file structure");
        }
      } catch (error) {
        alert(t('dataImportError'));
        console.error("Import failed:", error);
      }
    };
    reader.readAsText(selectedFile);
  };

  const handleConfirmReset = () => {
    clearAllData();
    seedInitialData();
    alert(t('appResetSuccess'));
    // Theme will reset via settings being cleared.
  };

  const SectionCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <Card className="mb-6">
        <div className="flex items-center mb-4">
            {icon}
            <h2 className="text-xl font-bold text-foreground ml-2">{title}</h2>
        </div>
        {children}
    </Card>
  );

  const ThemeButton: React.FC<{ value: Theme, label: string, icon: React.ReactNode }> = ({ value, label, icon }) => (
    <button
        onClick={() => setTheme(value)}
        className={`flex-1 p-3 text-sm font-medium rounded-md border-2 transition-colors ${
            theme === value ? 'bg-primary/10 border-primary text-primary' : 'bg-secondary border-transparent hover:bg-secondary/80'
        }`}
    >
        <div className="flex items-center justify-center">
            {icon}
            <span className="ml-2">{label}</span>
        </div>
    </button>
  );

  return (
    <PageLayout title={t('settings')}>
        <div className="mt-4 max-w-2xl mx-auto">
            <SectionCard title={t('themeSettings')} icon={<Moon className="w-6 h-6 text-primary" />}>
                <p className="text-muted-foreground mb-3">{t('selectTheme')}</p>
                <div className="flex gap-2">
                    <ThemeButton value="light" label={t('light')} icon={<Sun size={16} />} />
                    <ThemeButton value="dark" label={t('dark')} icon={<Moon size={16} />} />
                    <ThemeButton value="system" label={t('system')} icon={<Laptop size={16} />} />
                </div>
            </SectionCard>

            <SectionCard title={t('languageSettings')} icon={<Language className="w-6 h-6 text-primary" />}>
                <p className="text-muted-foreground mb-3">{t('selectLanguage')}</p>
                <Select
                    value={language}
                    onChange={handleLanguageChange}
                    options={[
                        { value: 'en', label: t('english') },
                        { value: 'hi', label: t('hindi') },
                        { value: 'gu', label: t('gujarati') },
                    ]}
                />
            </SectionCard>

            <SectionCard title={t('dataManagement')} icon={<Cog className="w-6 h-6 text-primary" />}>
                <div className="space-y-4">
                    <div className="p-4 border rounded-lg border-border">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h3 className="font-semibold text-foreground/90">{t('exportData')}</h3>
                                <p className="text-sm text-muted-foreground mt-1">{t('exportDescription')}</p>
                            </div>
                            <Button onClick={handleExport} icon={<Download size={16} />} className="mt-2 sm:mt-0 sm:ml-4 flex-shrink-0">
                                {t('exportData')}
                            </Button>
                        </div>
                    </div>

                    <div className="p-4 border rounded-lg border-border">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h3 className="font-semibold text-foreground/90">{t('importData')}</h3>
                                <p className="text-sm text-muted-foreground mt-1">{t('importDescription')}</p>
                            </div>
                             <Button onClick={() => importInputRef.current?.click()} icon={<Upload size={16} />} className="mt-2 sm:mt-0 sm:ml-4 flex-shrink-0">
                                {t('importData')}
                            </Button>
                            <input type="file" accept=".json" ref={importInputRef} onChange={handleFileSelect} className="hidden" />
                        </div>
                    </div>
                    
                    <div className="p-4 border border-danger/50 bg-danger/10 rounded-lg">
                         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                             <div>
                                <h3 className="font-semibold text-danger flex items-center"><AlertTriangle size={16} className="mr-2"/>{t('resetAppData')}</h3>
                                <p className="text-sm text-danger/90 mt-1">{t('resetDescription')}</p>
                            </div>
                            <Button variant="danger" onClick={() => setIsResetModalOpen(true)} icon={<Trash2 size={16} />} className="mt-2 sm:mt-0 sm:ml-4 flex-shrink-0">
                                {t('resetAppData')}
                            </Button>
                        </div>
                    </div>
                </div>
            </SectionCard>
        </div>

        <ConfirmationModal
            isOpen={isImportModalOpen}
            onClose={() => setIsImportModalOpen(false)}
            onConfirm={handleConfirmImport}
            title={t('importConfirmationTitle')}
            message={t('importConfirmationMessage')}
            confirmText={t('confirmImport')}
            confirmVariant="primary"
        />
        <ConfirmationModal
            isOpen={isResetModalOpen}
            onClose={() => setIsResetModalOpen(false)}
            onConfirm={handleConfirmReset}
            title={t('resetConfirmationTitle')}
            message={t('resetConfirmationMessage')}
            confirmText={t('confirmReset')}
            confirmVariant="danger"
        />
    </PageLayout>
  );
}
