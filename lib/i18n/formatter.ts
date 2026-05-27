import type { Locale } from './types';

const localeTags: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en-US'
};

export function formatDate(
  date: Date | number | string,
  locale: Locale = 'zh',
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  };
  
  return new Intl.DateTimeFormat(
    localeTags[locale],
    options || defaultOptions
  ).format(d);
}

export function formatTime(
  date: Date | number | string,
  locale: Locale = 'zh'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(localeTags[locale], {
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
}

export function formatDateTime(
  date: Date | number | string,
  locale: Locale = 'zh'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(localeTags[locale], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
}

export function formatNumber(
  num: number,
  locale: Locale = 'zh',
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(localeTags[locale], options).format(num);
}

export function formatCurrency(
  num: number,
  locale: Locale = 'zh',
  currency: string = locale === 'zh' ? 'CNY' : 'USD'
): string {
  return new Intl.NumberFormat(localeTags[locale], {
    style: 'currency',
    currency
  }).format(num);
}

export function formatPercent(
  num: number,
  locale: Locale = 'zh',
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(localeTags[locale], {
    style: 'percent',
    ...options
  }).format(num);
}

const TIME_UNITS = [
  { max: 60, value: 1, name: 'second' },
  { max: 60 * 60, value: 60, name: 'minute' },
  { max: 60 * 60 * 24, value: 60 * 60, name: 'hour' },
  { max: 60 * 60 * 24 * 7, value: 60 * 60 * 24, name: 'day' },
  { max: 60 * 60 * 24 * 30, value: 60 * 60 * 24 * 7, name: 'week' },
  { max: 60 * 60 * 24 * 365, value: 60 * 60 * 24 * 30, name: 'month' },
  { max: Infinity, value: 60 * 60 * 24 * 365, name: 'year' }
];

export function formatRelativeTime(
  date: Date | number | string,
  locale: Locale = 'zh'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - new Date(d).getTime()) / 1000);
  const absoluteDiff = Math.abs(diffInSeconds);
  const isPast = diffInSeconds > 0;

  if (absoluteDiff < 5) {
    return locale === 'zh' ? '刚刚' : 'Just now';
  }

  for (const unit of TIME_UNITS) {
    if (absoluteDiff < unit.max) {
      const value = Math.floor(absoluteDiff / unit.value);
      const rtf = new Intl.RelativeTimeFormat(localeTags[locale], { numeric: 'auto' });
      return rtf.format(isPast ? -value : value, unit.name as Intl.RelativeTimeFormatUnit);
    }
  }

  return formatDate(d, locale);
}

export function formatList(
  items: string[],
  locale: Locale = 'zh',
  options?: Intl.ListFormatOptions
): string {
  return new Intl.ListFormat(localeTags[locale], {
    style: 'long',
    type: 'conjunction',
    ...options
  }).format(items);
}
