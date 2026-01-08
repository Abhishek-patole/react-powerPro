import React, { createContext, useContext, useEffect, useState } from 'react';
import englishTranslations from '../translations/english';
import hindiTranslations from '../translations/hindi';
import marathiTranslations from '../translations/marathi';

export type Language = 'English' | 'Hindi' | 'Marathi';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Map of translations
const translationsMap = {
  English: englishTranslations,
  Hindi: hindiTranslations,
  Marathi: marathiTranslations,
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check localStorage first
    const savedLanguage = localStorage.getItem('language') as Language | null;
    if (savedLanguage && ['English', 'Hindi', 'Marathi'].includes(savedLanguage)) {
      return savedLanguage;
    }
    return 'English';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
  };

  // Translation function
  const t = (key: string): string => {
    // Get translations for current language
    const translations = translationsMap[language];
    
    // Navigate nested keys (e.g., "header.home")
    const keys = key.split('.');
    let value: any = translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key} for language: ${language}`);
        return key; // Return the key itself if translation not found
      }
    }
    
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}