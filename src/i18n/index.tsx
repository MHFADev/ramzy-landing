import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { id } from './id';
import { en } from './en';
import type { Dictionary } from './id';

export type Lang = 'id' | 'en';

const dictionaries: Record<Lang, Dictionary> = { id, en };
const STORAGE_KEY = 'ramzy-lang';

interface I18nValue {
  lang: Lang;
  t: Dictionary;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nValue | null>(null);

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'id' || stored === 'en') return stored;
  } catch {
    return 'id';
  }
  return 'id';
}

function setMetaContent(selector: string, value: string) {
  document.querySelector(selector)?.setAttribute('content', value);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readStoredLang);
  const t = dictionaries[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    setMetaContent('meta[name="description"]', t.meta.description);
    setMetaContent('meta[property="og:title"]', t.meta.title);
    setMetaContent('meta[property="og:description"]', t.meta.description);
    setMetaContent('meta[name="twitter:title"]', t.meta.title);
    setMetaContent('meta[name="twitter:description"]', t.meta.description);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      return;
    }
  }, [lang, t]);

  const toggleLang = useCallback(() => {
    setLang((current) => (current === 'id' ? 'en' : 'id'));
  }, []);

  const value = useMemo<I18nValue>(() => ({ lang, t, toggleLang }), [lang, t, toggleLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
