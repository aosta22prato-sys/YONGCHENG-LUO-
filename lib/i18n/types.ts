export type Locale = 'zh' | 'en';

export interface TranslationDict {
  [key: string]: string | TranslationDict;
}

export interface I18nConfig {
  defaultLocale: Locale;
  fallbackLocale: Locale;
  storageKey?: string;
}

export interface FormatOptions {
  date?: Intl.DateTimeFormatOptions;
  number?: Intl.NumberFormatOptions;
  list?: Intl.ListFormatOptions;
}

export interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, any>) => string;
  formatDate: (date: Date | number | string, options?: Intl.DateTimeFormatOptions) => string;
  formatNumber: (num: number, options?: Intl.NumberFormatOptions) => string;
  formatCurrency: (num: number, currency?: string) => string;
  formatRelativeTime: (date: Date | number | string) => string;
}
