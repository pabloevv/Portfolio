import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { spanish } from '../data/spanish';
export type Language = 'en' | 'es';
type LanguageContextValue = { language: Language; toggleLanguage: () => void; t: (text: string) => string; localize: <T>(value: T) => T };
const LanguageContext = createContext<LanguageContextValue | null>(null);
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('portfolio-language') === 'es' ? 'es' : 'en'; } catch { return 'en'; }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === 'es' ? 'Pablo Valenciano | Ingeniero de IA aplicada, datos y software' : 'Pablo Valenciano | Applied AI, Data & Software Engineer';
    try { localStorage.setItem('portfolio-language', language); } catch { /* Language selection works without storage. */ }
  }, [language]);
  const t = (text: string) => {
    if (language === 'en') return text;
    const translated = spanish[text.trim()];
    return translated === undefined ? text : text.replace(text.trim(), translated);
  };
  function localize<T>(value: T): T {
    if (typeof value === 'string') return t(value) as T;
    if (Array.isArray(value)) return value.map(item => localize(item)) as T;
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item)])) as T;
    return value;
  }
  return <LanguageContext.Provider value={{ language, toggleLanguage: () => setLanguage(current => current === 'en' ? 'es' : 'en'), t, localize }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
