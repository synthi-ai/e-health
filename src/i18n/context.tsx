'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import en from '@/i18n/locales/en';
import fr from '@/i18n/locales/fr';

type Messages = typeof en;
type Locale = 'en' | 'fr';

const locales: Record<Locale, Messages> = { en, fr };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TranslateFn = (key: string) => any;

interface I18nContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: TranslateFn;
}

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return current !== undefined ? current : path;
}

function createTranslator(locale: Locale): TranslateFn {
  const messages = locales[locale];
  return (key: string) => getNestedValue(messages as unknown as Record<string, unknown>, key);
}

const defaultT = createTranslator('en');

const I18nContext = createContext<I18nContextType>({
  locale: 'en',
  setLocale: () => {},
  t: defaultT,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const t = createTranslator(locale);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

export function useTranslation() {
  const { t, locale, setLocale } = useI18n();
  return { t, locale, setLocale };
}
