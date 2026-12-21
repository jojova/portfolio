import { createContext, useContext, useEffect, useState } from 'react';
import { setUrlParam } from '@/lib/utils';

export type Lang = 'en' | 'de';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'en' || param === 'de') return param;
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'de') return saved;
    return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
    setUrlParam('lang', lang);
  }, [lang]);

  function setLang(next: Lang) {
    setLangState(next);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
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
