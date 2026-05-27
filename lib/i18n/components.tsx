'use client';

import React from 'react';
import { useI18n, useLocale } from './context';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';

export interface TransProps {
  i18nKey: string;
  params?: Record<string, any>;
  children?: React.ReactNode;
}

export function Trans({ i18nKey, params, children }: TransProps) {
  const { t } = useI18n();
  const text = t(i18nKey, params);
  return <>{children || text}</>;
}

export interface FormatDateProps {
  date: Date | number | string;
  options?: Intl.DateTimeFormatOptions;
}

export function FormatDate({ date, options }: FormatDateProps) {
  const { formatDate } = useI18n();
  return <>{formatDate(date, options)}</>;
}

export interface FormatNumberProps {
  num: number;
  options?: Intl.NumberFormatOptions;
}

export function FormatNumber({ num, options }: FormatNumberProps) {
  const { formatNumber } = useI18n();
  return <>{formatNumber(num, options)}</>;
}

export interface FormatCurrencyProps {
  num: number;
  currency?: string;
}

export function FormatCurrency({ num, currency }: FormatCurrencyProps) {
  const { formatCurrency } = useI18n();
  return <>{formatCurrency(num, currency)}</>;
}

export interface FormatRelativeTimeProps {
  date: Date | number | string;
}

export function FormatRelativeTime({ date }: FormatRelativeTimeProps) {
  const { formatRelativeTime } = useI18n();
  return <>{formatRelativeTime(date)}</>;
}

export interface LocaleSwitcherProps {
  variant?: 'default' | 'minimal' | 'dropdown';
}

export function LocaleSwitcher({ variant = 'dropdown' }: LocaleSwitcherProps) {
  const { locale, setLocale, availableLocales } = useLocale();

  const localeNames: Record<string, string> = {
    zh: '中文',
    en: 'English'
  };

  if (variant === 'minimal') {
    return (
      <div className="flex items-center gap-1">
        {availableLocales.map((loc) => (
          <Button
            key={loc}
            variant={locale === loc ? 'default' : 'secondary'}
            size="sm"
            onClick={() => setLocale(loc)}
            className="px-2 py-1 text-xs"
          >
            {loc === 'zh' ? '🇨🇳' : '🇬🇧'}
          </Button>
        ))}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="sm">
          <Globe className="h-4 w-4 mr-2" />
          {localeNames[locale]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {availableLocales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onClick={() => setLocale(loc)}
            className={locale === loc ? 'bg-accent' : ''}
          >
            <span className="mr-2">{loc === 'zh' ? '🇨🇳' : '🇬🇧'}</span>
            {localeNames[loc]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export interface PluralProps {
  i18nKey: string;
  count: number;
  params?: Record<string, any>;
}

export function Plural({ i18nKey, count, params = {} }: PluralProps) {
  const { t } = useI18n();
  return <>{t(i18nKey, { ...params, count })}</>;
}
