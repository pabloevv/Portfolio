import { useEffect, useState } from 'react';
type Theme = 'dark' | 'light';
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => { try { if (!localStorage.getItem('portfolio-theme')) setTheme(media.matches ? 'dark' : 'light'); } catch { /* Follow the current session when storage is unavailable. */ } };
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggle = () => setTheme(current => {
    const next = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', next); } catch { /* Theme still works without persistent storage. */ }
    return next;
  });
  return { theme, toggle };
}
