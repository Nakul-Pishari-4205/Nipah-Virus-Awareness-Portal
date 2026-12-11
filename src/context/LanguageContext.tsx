import React, { createContext, useContext, useEffect, useState } from 'react';
import type { LanguageCode, LocalizedText } from '../types/portal';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: (text: LocalizedText) => string;
}

const STORAGE_KEY = 'niv_portal_language';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'hi' || saved === 'te') {
        return saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
    return 'en';
  });

  const setLang = (code: LanguageCode) => {
    const safeCode: LanguageCode = code === 'hi' || code === 'te' ? code : 'en';
    setLangState(safeCode);
    try {
      localStorage.setItem(STORAGE_KEY, safeCode);
    } catch {
      // Ignore storage access restrictions
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (text: LocalizedText): string => {
    return text[lang] || text.en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
