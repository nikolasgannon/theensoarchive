import { getLanguageLocale } from '../utils/locale';
import enStrings from './locales/en.json';

export type UiKey = keyof typeof enStrings;
export type UiStrings = Record<UiKey, string>;

const localeModules = import.meta.glob('./locales/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Partial<UiStrings>>;

const DICTIONARIES: Record<string, Partial<UiStrings>> = {};
for (const [filePath, strings] of Object.entries(localeModules)) {
  const match = /\/([^/]+)\.json$/.exec(filePath);
  if (match) {
    DICTIONARIES[match[1]] = strings;
  }
}

export function getUiStrings(language?: string): UiStrings {
  const { lang } = getLanguageLocale(language);
  const baseCode = lang.split('-')[0] ?? 'en';
  const dict = DICTIONARIES[lang] ?? DICTIONARIES[baseCode] ?? enStrings;
  return { ...enStrings, ...dict };
}

export function t(language: string | undefined, key: UiKey): string {
  return getUiStrings(language)[key] ?? enStrings[key];
}

export function getAvailableLocaleCodes(): string[] {
  return Object.keys(DICTIONARIES).sort();
}
