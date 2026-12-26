import { findBaselineArea } from '../data/baseline';
import { LANGUAGES } from '../data/languages';

export interface LanguageLocale {
  lang: string;
  dir: 'ltr' | 'rtl';
}

export interface DetectedLocation {
  country: string;
  city: string;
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

const PRIMARY_CODE_TO_LANGUAGE: Record<string, string> = {
  ar: 'Arabic',
  bn: 'Bengali',
  my: 'Burmese',
  yue: 'Cantonese',
  ceb: 'Cebuano',
  hr: 'Croatian',
  cs: 'Czech',
  da: 'Danish',
  nl: 'Dutch',
  en: 'English',
  fj: 'Fijian',
  fil: 'Filipino (Tagalog)',
  tl: 'Filipino (Tagalog)',
  fi: 'Finnish',
  fr: 'French',
  de: 'German',
  el: 'Greek',
  gu: 'Gujarati',
  ha: 'Hausa',
  he: 'Hebrew',
  hi: 'Hindi',
  hu: 'Hungarian',
  id: 'Indonesian',
  it: 'Italian',
  ja: 'Japanese',
  jv: 'Javanese',
  km: 'Khmer',
  ko: 'Korean',
  ku: 'Kurdish',
  ms: 'Malay',
  mi: 'Māori',
  mr: 'Marathi',
  ne: 'Nepali',
  nb: 'Norwegian',
  nn: 'Norwegian',
  no: 'Norwegian',
  ps: 'Pashto',
  fa: 'Persian (Farsi)',
  pl: 'Polish',
  pt: 'Portuguese',
  pa: 'Punjabi',
  ro: 'Romanian',
  ru: 'Russian',
  sm: 'Samoan',
  sr: 'Serbian',
  si: 'Sinhala',
  so: 'Somali',
  es: 'Spanish',
  sw: 'Swahili',
  sv: 'Swedish',
  ta: 'Tamil',
  te: 'Telugu',
  th: 'Thai',
  ur: 'Urdu',
  vi: 'Vietnamese',
};

const VALID_LANGUAGES = new Set(LANGUAGES);

export function detectBrowserLanguage(navigatorLanguages?: readonly string[]): string {
  const rawList =
    navigatorLanguages ??
    (typeof navigator !== 'undefined'
      ? navigator.languages?.length
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : []);

  for (const entry of rawList) {
    const tag = (entry ?? '').trim().toLowerCase().replace(/_/g, '-');
    if (!tag) continue;

    if (tag.startsWith('zh-hk') || tag.startsWith('zh-mo') || tag === 'yue') {
      return 'Cantonese';
    }
    if (
      tag === 'zh' ||
      tag.startsWith('zh-cn') ||
      tag.startsWith('zh-sg') ||
      tag.startsWith('zh-hans') ||
      tag.startsWith('zh-tw')
    ) {
      return 'Mandarin Chinese';
    }

    const primary = tag.split('-')[0];
    const mapped = PRIMARY_CODE_TO_LANGUAGE[primary];
    if (mapped && VALID_LANGUAGES.has(mapped)) {
      return mapped;
    }
  }

  return 'English';
}

const TIMEZONE_TO_LOCATION: Record<string, DetectedLocation> = {
  'Australia/Sydney': { country: 'Australia', city: 'Sydney' },
  'Australia/Melbourne': { country: 'Australia', city: 'Melbourne' },
  'Australia/Brisbane': { country: 'Australia', city: 'Brisbane' },
  'Australia/Perth': { country: 'Australia', city: 'Perth' },
  'Australia/Adelaide': { country: 'Australia', city: 'Adelaide' },
  'Australia/Hobart': { country: 'Australia', city: 'Hobart' },
  'Australia/Darwin': { country: 'Australia', city: 'Darwin' },
  'Australia/Canberra': { country: 'Australia', city: 'Canberra' },
  'Pacific/Auckland': { country: 'New Zealand', city: 'Auckland' },
  'Pacific/Fiji': { country: 'Fiji', city: 'Suva' },
  'Pacific/Port_Moresby': { country: 'Papua New Guinea', city: 'Port Moresby' },
  'Pacific/Apia': { country: 'Samoa', city: 'Apia' },
  'America/Guayaquil': { country: 'Ecuador', city: 'Guayaquil' },
  'America/Lima': { country: 'Peru', city: 'Lima' },
  'America/Bogota': { country: 'Colombia', city: 'Bogotá' },
  'America/La_Paz': { country: 'Bolivia', city: 'La Paz' },
  'America/Sao_Paulo': { country: 'Brazil', city: 'São Paulo' },
  'America/Santiago': { country: 'Chile', city: 'Santiago' },
  'America/Mexico_City': { country: 'Mexico', city: 'Mexico City' },
  'America/New_York': { country: 'United States', city: 'New York' },
  'America/Chicago': { country: 'United States', city: 'Chicago' },
  'America/Denver': { country: 'United States', city: 'Denver' },
  'America/Los_Angeles': { country: 'United States', city: 'Los Angeles' },
  'America/Toronto': { country: 'Canada', city: 'Toronto' },
  'America/Vancouver': { country: 'Canada', city: 'Vancouver' },
  'Asia/Manila': { country: 'Philippines', city: 'Manila' },
  'Asia/Jakarta': { country: 'Indonesia', city: 'Jakarta' },
  'Asia/Ho_Chi_Minh': { country: 'Viet Nam', city: 'Ho Chi Minh City' },
  'Asia/Bangkok': { country: 'Thailand', city: 'Bangkok' },
  'Asia/Karachi': { country: 'Pakistan', city: 'Karachi' },
  'Asia/Dhaka': { country: 'Bangladesh', city: 'Dhaka' },
  'Asia/Kolkata': { country: 'India', city: 'Mumbai' },
  'Asia/Colombo': { country: 'Sri Lanka', city: 'Colombo' },
  'Asia/Kathmandu': { country: 'Nepal', city: 'Kathmandu' },
  'Asia/Tokyo': { country: 'Japan', city: 'Tokyo' },
  'Asia/Seoul': { country: 'South Korea', city: 'Seoul' },
  'Asia/Singapore': { country: 'Singapore', city: 'Singapore' },
  'Asia/Kuala_Lumpur': { country: 'Malaysia', city: 'Kuala Lumpur' },
  'Asia/Hong_Kong': { country: 'China', city: 'Hong Kong' },
  'Asia/Shanghai': { country: 'China', city: 'Shanghai' },
  'Asia/Taipei': { country: 'Taiwan', city: 'Taipei' },
  'Asia/Yangon': { country: 'Myanmar', city: 'Yangon' },
  'Asia/Phnom_Penh': { country: 'Cambodia', city: 'Phnom Penh' },
  'Africa/Nairobi': { country: 'Kenya', city: 'Nairobi' },
  'Africa/Addis_Ababa': { country: 'Ethiopia', city: 'Addis Ababa' },
  'Africa/Mogadishu': { country: 'Somalia', city: 'Mogadishu' },
  'Africa/Maputo': { country: 'Mozambique', city: 'Maputo' },
  'Africa/Lusaka': { country: 'Zambia', city: 'Lusaka' },
  'Africa/Harare': { country: 'Zimbabwe', city: 'Harare' },
  'Africa/Blantyre': { country: 'Malawi', city: 'Blantyre' },
  'Africa/Johannesburg': { country: 'South Africa', city: 'Johannesburg' },
  'Africa/Lagos': { country: 'Nigeria', city: 'Lagos' },
  'Africa/Cairo': { country: 'Egypt', city: 'Cairo' },
  'Europe/London': { country: 'United Kingdom', city: 'London' },
  'Europe/Dublin': { country: 'Ireland', city: 'Dublin' },
  'Europe/Paris': { country: 'France', city: 'Paris' },
  'Europe/Berlin': { country: 'Germany', city: 'Berlin' },
  'Europe/Madrid': { country: 'Spain', city: 'Madrid' },
  'Europe/Rome': { country: 'Italy', city: 'Rome' },
  'Europe/Amsterdam': { country: 'Netherlands', city: 'Amsterdam' },
  'Europe/Stockholm': { country: 'Sweden', city: 'Stockholm' },
  'Europe/Oslo': { country: 'Norway', city: 'Oslo' },
  'Europe/Copenhagen': { country: 'Denmark', city: 'Copenhagen' },
  'Europe/Helsinki': { country: 'Finland', city: 'Helsinki' },
  'Europe/Warsaw': { country: 'Poland', city: 'Warsaw' },
  'Europe/Athens': { country: 'Greece', city: 'Athens' },
};

export function detectBrowserLocation(
  timeZone?: string,
  navigatorLanguages?: readonly string[],
): DetectedLocation | null {
  let tz = (timeZone ?? '').trim();
  if (timeZone === undefined && typeof Intl !== 'undefined') {
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    } catch {
      tz = '';
    }
  }

  if (tz && TIMEZONE_TO_LOCATION[tz]) {
    return TIMEZONE_TO_LOCATION[tz];
  }

  const rawList =
    navigatorLanguages ??
    (typeof navigator !== 'undefined'
      ? navigator.languages?.length
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : []);

  for (const entry of rawList) {
    const parts = (entry ?? '').trim().replace(/_/g, '-').split('-');
    const region = parts.find((p, idx) => idx > 0 && /^[a-zA-Z]{2}$/.test(p));
    if (region) {
      const area = findBaselineArea(region.toUpperCase());
      if (area) {
        return { country: area.name, city: '' };
      }
    }
  }

  return null;
}

export interface TranslateBannerCopy {
  message: string;
  buttonLabel: string;
  url: string;
  dir: 'ltr' | 'rtl';
  lang: string;
}

const GOOGLE_TRANSLATE_CODE_OVERRIDES: Record<string, string> = {
  'zh-Hans': 'zh-CN',
  fil: 'tl',
  nb: 'no',
  yue: 'zh-TW',
};

const NATIVE_TRANSLATE_STRINGS: Record<string, { message: string; buttonLabel: string }> = {
  spanish: {
    message:
      'Esta guía está en inglés. Puedes traducir toda la página al español con un toque.',
    buttonLabel: 'Traducir esta página',
  },
  portuguese: {
    message:
      'Este guia está em inglês. Você pode traduzir toda a página para o português com um toque.',
    buttonLabel: 'Traduzir esta página',
  },
  french: {
    message:
      'Ce guide est en anglais. Vous pouvez traduire toute la page en français en un geste.',
    buttonLabel: 'Traduire cette page',
  },
  arabic: {
    message:
      'هذا الدليل باللغة الإنجليزية. يمكنك ترجمة الصفحة بالكامل إلى العربية بنقرة واحدة.',
    buttonLabel: 'ترجمة هذه الصفحة',
  },
  indonesian: {
    message:
      'Panduan ini dalam bahasa Inggris. Anda dapat menerjemahkan seluruh halaman ke bahasa Indonesia dengan satu ketukan.',
    buttonLabel: 'Terjemahkan halaman ini',
  },
  'filipino (tagalog)': {
    message:
      'Ang gabay na ito ay nasa Ingles. Maaari mong isalin ang buong pahina sa Filipino sa isang pindot.',
    buttonLabel: 'Isalin ang pahinang ito',
  },
  vietnamese: {
    message:
      'Hướng dẫn này bằng tiếng Anh. Bạn có thể dịch toàn bộ trang sang tiếng Việt chỉ với một chạm.',
    buttonLabel: 'Dịch trang này',
  },
  swahili: {
    message:
      'Mwongozo huu uko kwa Kiingereza. Unaweza kutafsiri ukurasa mzima kwa Kiswahili kwa mguso mmoja.',
    buttonLabel: 'Tafsiri ukurasa huu',
  },
  hindi: {
    message:
      'यह मार्गदर्शिका अंग्रेज़ी में है। आप एक टैप में पूरा पेज हिंदी में अनुवाद कर सकते हैं।',
    buttonLabel: 'इस पेज का अनुवाद करें',
  },
  urdu: {
    message:
      'یہ رہنمائی انگریزی میں ہے۔ آپ ایک کلک میں پورا صفحہ اردو میں ترجمہ کر سکتے ہیں۔',
    buttonLabel: 'اس صفحے کا ترجمہ کریں',
  },
  bengali: {
    message:
      'এই নির্দেশিকাটি ইংরেজিতে আছে। আপনি এক ট্যাপে পুরো পৃষ্ঠাটি বাংলায় অনুবাদ করতে পারেন।',
    buttonLabel: 'এই পৃষ্ঠাটি অনুবাদ করুন',
  },
  'mandarin chinese': {
    message: '本指南为英文版。您可以一键将整个页面翻译成中文。',
    buttonLabel: '翻译此页面',
  },
  burmese: {
    message:
      'ဤလမ်းညွှန်သည် အင်္ဂလိပ်ဘာသာဖြင့်ဖြစ်သည်။ စာမျက်နှာတစ်ခုလုံးကို မြန်မာဘာသာသို့ တစ်ချက်နှိပ်၍ ဘာသာပြန်နိုင်ပါသည်။',
    buttonLabel: 'ဤစာမျက်နှာကို ဘာသာပြန်ပါ',
  },
  nepali: {
    message:
      'यो मार्गदर्शिका अंग्रेजीमा छ। तपाईं एक ट्यापमा पूरा पृष्ठ नेपालीमा अनुवाद गर्न सक्नुहुन्छ।',
    buttonLabel: 'यो पृष्ठ अनुवाद गर्नुहोस्',
  },
  somali: {
    message:
      'Hagahan wuxuu ku qoran yahay Ingiriisi. Waxaad bogga oo dhan ugu turjumi kartaa Af-Soomaali hal taabasho.',
    buttonLabel: 'Turjun boggan',
  },
};

export function getTranslateBannerCopy(
  language: string | null | undefined,
): TranslateBannerCopy | null {
  const clean = (language ?? '').trim();
  if (!clean || clean.toLowerCase() === 'english') {
    return null;
  }

  const { lang, dir } = getLanguageLocale(clean);
  const tl = GOOGLE_TRANSLATE_CODE_OVERRIDES[lang] ?? lang;
  const url = `https://translate.google.com/translate?sl=en&tl=${encodeURIComponent(tl)}&u=${encodeURIComponent('https://www.ensoarchive.info/')}`;
  const nativeCopy = NATIVE_TRANSLATE_STRINGS[clean.toLowerCase()];

  return {
    message:
      nativeCopy?.message ??
      `This guide is written in English. Translate the full page into ${clean} in one tap.`,
    buttonLabel: nativeCopy?.buttonLabel ?? `Translate to ${clean}`,
    url,
    dir,
    lang,
  };
}
