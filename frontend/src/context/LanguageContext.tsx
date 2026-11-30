import { createContext, useContext, useState, type ReactNode } from 'react';
import { TRANSLATIONS, type TranslationStrings } from '../locales/translations';
import type { SupportedLanguageCode } from '../types/language';

interface LanguageContextValue {
  language: SupportedLanguageCode;
  setLanguage: (lang: SupportedLanguageCode) => void;
  t: TranslationStrings;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  initialLanguage?: SupportedLanguageCode;
}

export function LanguageProvider({
  children,
  initialLanguage = 'en-IN',
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<SupportedLanguageCode>(initialLanguage);

  const value: LanguageContextValue = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
