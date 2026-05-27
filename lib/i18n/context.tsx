'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { Locale, I18nContextType } from './types';
import { translate, defaultConfig, locales } from './engine';
import {
  formatDate,
  formatNumber,
  formatCurrency,
  formatRelativeTime
} from './formatter';

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export interface I18nProviderProps {
  children: React.ReactNode;
  defaultLocale?: Locale;
}

export function I18nProvider({
  children,
  defaultLocale: initialLocale = defaultConfig.defaultLocale
}: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(defaultConfig.storageKey!);
      if (saved === 'zh' || saved === 'en') {
        return saved as Locale;
      }
    }
    return initialLocale;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(defaultConfig.storageKey!, locale);
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
  }, []);

  const t = useCallback((key: string, params?: Record<string, any>) => {
    return translate(key, params, locale, defaultConfig.fallbackLocale);
  }, [locale]);

  const formatDateLocal = useCallback((date: Date | number | string, options?: Intl.DateTimeFormatOptions) => {
    return formatDate(date, locale, options);
  }, [locale]);

  const formatNumberLocal = useCallback((num: number, options?: Intl.NumberFormatOptions) => {
    return formatNumber(num, locale, options);
  }, [locale]);

  const formatCurrencyLocal = useCallback((num: number, currency?: string) => {
    return formatCurrency(num, locale, currency);
  }, [locale]);

  const formatRelativeTimeLocal = useCallback((date: Date | number | string) => {
    return formatRelativeTime(date, locale);
  }, [locale]);

  const value = useMemo<I18nContextType>(() => ({
    locale,
    setLocale,
    t,
    formatDate: formatDateLocal,
    formatNumber: formatNumberLocal,
    formatCurrency: formatCurrencyLocal,
    formatRelativeTime: formatRelativeTimeLocal
  }), [
    locale,
    setLocale,
    t,
    formatDateLocal,
    formatNumberLocal,
    formatCurrencyLocal,
    formatRelativeTimeLocal
  ]);

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextType {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

export function useT() {
  const { t } = useI18n();
  return t;
}

export function useLocale() {
  const { locale, setLocale } = useI18n();
  return { locale, setLocale, availableLocales: Object.keys(locales) as Locale[] };
}
