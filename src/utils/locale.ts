export interface LanguageLocale {
  lang: string;
  dir: 'ltr' | 'rtl';
}

const LANGUAGE_TO_BCP47: Record<string, string> = {
  english: 'en-AU',
  arabic: 'ar',
  bengali: 'bn',
  burmese: 'my',
  cantonese: 'yue',
  cebuano: 'ceb',
  croatian: 'hr',
  czech: 'cs',
  danish: 'da',
  dutch: 'nl',
  fijian: 'fj',
  'filipino (tagalog)': 'fil',
  filipino: 'fil',
  tagalog: 'tl',
  finnish: 'fi',
  french: 'fr',
  german: 'de',
  greek: 'el',
  gujarati: 'gu',
  hausa: 'ha',
  hebrew: 'he',
  hindi: 'hi',
  hungarian: 'hu',
  indonesian: 'id',
  italian: 'it',
  japanese: 'ja',
  javanese: 'jv',
  khmer: 'km',
  korean: 'ko',
  kurdish: 'ku',
  malay: 'ms',
  'mandarin chinese': 'zh-Hans',
  'māori': 'mi',
  maori: 'mi',
  marathi: 'mr',
  nepali: 'ne',
  norwegian: 'nb',
  pashto: 'ps',
  'persian (farsi)': 'fa',
  persian: 'fa',
  farsi: 'fa',
  polish: 'pl',
  portuguese: 'pt',
  punjabi: 'pa',
  romanian: 'ro',
  russian: 'ru',
  samoan: 'sm',
  serbian: 'sr',
  sinhala: 'si',
  somali: 'so',
  spanish: 'es',
  swahili: 'sw',
  swedish: 'sv',
  tamil: 'ta',
  telugu: 'te',
  thai: 'th',
  urdu: 'ur',
  vietnamese: 'vi',
};

const RTL_LANG_CODES = new Set(['ar', 'he', 'fa', 'ur', 'ps', 'ku']);

/**
 * Resolves a human-readable language name from the archive's language list
 * into its BCP-47 HTML lang tag and text direction (LTR or RTL).
 */
export function getLanguageLocale(language: string | null | undefined): LanguageLocale {
  const normalized = (language ?? '').trim().toLowerCase();
  if (!normalized) {
    return { lang: 'en-AU', dir: 'ltr' };
  }

  const lang = LANGUAGE_TO_BCP47[normalized] ?? 'en-AU';
  const dir: 'ltr' | 'rtl' = RTL_LANG_CODES.has(lang) ? 'rtl' : 'ltr';
  return { lang, dir };
}
