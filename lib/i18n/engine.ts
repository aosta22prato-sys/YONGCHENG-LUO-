import type { Locale, TranslationDict } from './types';
import zh from './locales/zh';
import en from './locales/en';

export const locales: Record<Locale, TranslationDict> = {
  zh,
  en
};

export const defaultConfig = {
  defaultLocale: 'zh' as Locale,
  fallbackLocale: 'zh' as Locale,
  storageKey: 'app_locale'
};

export function getNestedValue(obj: TranslationDict, path: string): string | undefined {
  const keys = path.split('.');
  let result: any = obj;
  
  for (const key of keys) {
    if (result && typeof result === 'object' && key in result) {
      result = result[key];
    } else {
      return undefined;
    }
  }
  
  return typeof result === 'string' ? result : undefined;
}

export function parseICUFormat(message: string, params: Record<string, any> = {}): string {
  let result = message;

  result = result.replace(/\{(\w+)\}/g, (_, key) => {
    return params[key] !== undefined ? String(params[key]) : `{${key}}`;
  });

  result = result.replace(/\{(\w+),\s*plural,\s*([^}]+)\}/g, (_, key, pluralText) => {
    const value = params[key];
    const num = typeof value === 'number' ? value : parseInt(String(value), 10);
    
    const forms: Record<string, string> = {};
    const formRegex = /(\w+)\s*\{([^}]*)\}/g;
    let match;
    
    while ((match = formRegex.exec(pluralText)) !== null) {
      forms[match[1]] = match[2];
    }

    let selected = forms.other || '';
    
    if (num === 1 && forms.one) {
      selected = forms.one;
    } else if (num === 2 && forms.two) {
      selected = forms.two;
    } else if (num >= 3 && num <= 10 && forms.few) {
      selected = forms.few;
    } else if (num > 10 && forms.many) {
      selected = forms.many;
    } else if (forms.other) {
      selected = forms.other;
    }

    return selected.replace(/#/g, String(num));
  });

  result = result.replace(/\{(\w+),\s*select,\s*([^}]+)\}/g, (_, key, selectText) => {
    const value = params[key];
    const cases: Record<string, string> = {};
    const caseRegex = /(\w+)\s*\{([^}]*)\}/g;
    let match;
    
    while ((match = caseRegex.exec(selectText)) !== null) {
      cases[match[1]] = match[2];
    }

    return cases[value] || cases.other || '';
  });

  return result;
}

export function translate(
  key: string,
  params: Record<string, any> = {},
  locale: Locale = defaultConfig.defaultLocale,
  fallbackLocale: Locale = defaultConfig.fallbackLocale
): string {
  const messages = locales[locale];
  let result = getNestedValue(messages, key);
  
  if (result === undefined && locale !== fallbackLocale) {
    const fallbackMessages = locales[fallbackLocale];
    result = getNestedValue(fallbackMessages, key);
  }
  
  if (result === undefined) {
    return key;
  }
  
  return parseICUFormat(result, params);
}
