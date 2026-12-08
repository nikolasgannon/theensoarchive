import type { UserSettings } from '../types';

const SETTINGS_KEY = 'enso_archive_settings_v1';
const SAVED_LIST_KEY = 'enso_archive_my_list_v1';

export function loadUserSettings(): UserSettings | null {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    if (typeof parsed.country === 'string' && parsed.country.trim() && typeof parsed.language === 'string' && parsed.language.trim()) {
      return {
        country: parsed.country.trim(),
        city: typeof parsed.city === 'string' ? parsed.city.trim() : '',
        language: parsed.language.trim(),
        aiPromptsEnabled: parsed.aiPromptsEnabled === true,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveUserSettings(settings: UserSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadSavedServiceIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

export function saveServiceIds(ids: string[]): void {
  try {
    window.localStorage.setItem(SAVED_LIST_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
