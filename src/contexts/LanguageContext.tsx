import React, { createContext, useState, useEffect, useCallback } from 'react';
import { getItem, setItem } from '../utils/localStorage';
import { AppSettings } from '../types';
import en from '../translations/en.json';
import hi from '../translations/hi.json';
import gu from '../translations/gu.json';

type Language = 'en' | 'hi' | 'gu';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof en) => string;
}

const translations = { en, hi, gu };

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const settings = getItem<AppSettings>('settings');
    if (settings?.language) {
      setLanguageState(settings.language);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    const settings = getItem<AppSettings>('settings') || {};
    setItem('settings', { ...settings, language: lang });
  };

  const t = useCallback((key: keyof typeof en): string => {
    return translations[language][key] || translations['en'][key];
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
