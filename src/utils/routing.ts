import { mergeWithBaselineServices } from '../data/baseline';
import { findCitySuggestion } from '../data/countries';
import type {
  ActionHorizon,
  CategoryId,
  JurisdictionLevel,
  ReliefService,
  UserSettings,
} from '../types';
import { calculateDistanceKm } from './travel';

/**
 * Normalises a place name for accent-insensitive, case-insensitive matching.
 */
export function normalisePlace(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const RECOVERY_ONLY_CATEGORIES: CategoryId[] = ['advice-advocacy', 'work-learning'];

export function getServiceActionHorizon(service: ReliefService): ActionHorizon {
  if (service.actionHorizon) return service.actionHorizon;
  const hasRecoveryOnly = service.categories.every((c) => RECOVERY_ONLY_CATEGORIES.includes(c));
  if (hasRecoveryOnly) return 'recovery';
  const hasImmediateSignal =
    service.categories.includes('housing-evacuation') ||
    service.categories.includes('domestic-violence') ||
    service.categories.includes('food-water') ||
    service.categories.includes('health-wellbeing');
  const hasRecoverySignal =
    service.categories.includes('money-help') ||
    service.categories.includes('advice-advocacy') ||
    service.categories.includes('work-learning') ||
    service.categories.includes('support-counselling');
  if (hasImmediateSignal && hasRecoverySignal) return 'both';
  return hasImmediateSignal ? 'immediate' : 'both';
}

const JURISDICTION_RANK: Record<JurisdictionLevel, number> = {
  local: 0,
  state: 1,
  national: 2,
  international: 3,
};

export interface FilterServicesParams {
  services: ReliefService[];
  settings: UserSettings;
  categoryId?: CategoryId | null;
  subOptionId?: string | null;
  searchQuery?: string;
  actionHorizonFilter?: 'all' | 'immediate' | 'recovery';
}

/**
 * Resolves and orders verified relief services hierarchically for the user's saved location:
 * Local / Municipal -> State / Provincial -> National -> International.
 */
export function filterAndSortServices({
  services,
  settings,
  categoryId,
  subOptionId,
  searchQuery = '',
  actionHorizonFilter = 'all',
}: FilterServicesParams): ReliefService[] {
  const country = settings.country || 'Global';
  const normalizedCity = normalisePlace(settings.city);
  const normalizedRegion = settings.region ? normalisePlace(settings.region) : '';
  const matchedCityMeta = findCitySuggestion(country, settings.city);
  const matchedState = matchedCityMeta?.state ? normalisePlace(matchedCityMeta.state) : undefined;
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const queryTerms = trimmedQuery ? trimmedQuery.split(/\s+/).filter(Boolean) : [];
  const pool =
    country !== 'Global' ? mergeWithBaselineServices(services, country) : services;

  const matched = pool.filter((service) => {
    // 1. Country / jurisdiction match (allow nearby local hubs within radius on Global when live GPS coords exist)
    const isInternational = service.countries.includes('*');
    const isGlobalRadiusHit =
      country === 'Global' &&
      service.jurisdiction === 'local' &&
      Boolean(settings.coords && service.coords) &&
      calculateDistanceKm(settings.coords!, service.coords!) <= (service.serviceRadiusKm ?? 75);
    const isCountryMatch =
      country === 'Global'
        ? isInternational || isGlobalRadiusHit
        : isInternational || service.countries.includes(country);

    if (!isCountryMatch) {
      return false;
    }

    // 2. Local & State scoping when country is specific
    if (country !== 'Global') {
      if (service.jurisdiction === 'local') {
        const placeEntries = [...(service.cities ?? []), ...(service.districts ?? [])]
          .map(normalisePlace)
          .filter(Boolean);
        const cityHit =
          normalizedCity.length > 0 &&
          placeEntries.some(
            (entry) =>
              entry === normalizedCity ||
              normalizedCity.includes(entry) ||
              entry.includes(normalizedCity),
          );
        const radiusHit =
          Boolean(settings.coords && service.coords) &&
          calculateDistanceKm(settings.coords!, service.coords!) <=
            (service.serviceRadiusKm ?? 75);
        const stateEntries = (service.states ?? []).map(normalisePlace).filter(Boolean);
        const regionHit =
          normalizedRegion.length > 0 &&
          stateEntries.some(
            (entry) =>
              entry === normalizedRegion ||
              normalizedRegion.includes(entry) ||
              entry.includes(normalizedRegion),
          );
        if (!cityHit && !radiusHit && !regionHit) {
          return false;
        }
      } else if (service.jurisdiction === 'state' && normalizedCity && matchedState) {
        // If user entered a known city with a state, prefer matching state services
        const states = (service.states ?? []).map(normalisePlace);
        const cities = (service.cities ?? []).map(normalisePlace);
        const stateHit = states.includes(matchedState);
        const cityHit = cities.some((c) => c === normalizedCity);
        if (states.length > 0 && !stateHit && !cityHit) {
          return false;
        }
      }
    }

    // 3. Category filter
    if (categoryId && !service.categories.includes(categoryId)) {
      return false;
    }

    // 3b. Action horizon filter (Right now vs Longer-term recovery)
    if (actionHorizonFilter !== 'all') {
      const horizon = getServiceActionHorizon(service);
      if (horizon !== 'both' && horizon !== actionHorizonFilter) {
        return false;
      }
    }

    // 4. Search query filter
    if (queryTerms.length > 0) {
      const searchable = [
        service.name,
        service.organisation,
        service.jurisdictionLabel,
        service.locationText,
        service.servicesProvidedInline,
        service.summary,
        service.eligibility.join(' '),
        service.categories.join(' '),
        (service.subOptions ?? []).join(' '),
      ]
        .join(' ')
        .toLowerCase();

      const allMatch = queryTerms.every((term) => searchable.includes(term));
      if (!allMatch) {
        return false;
      }
    }

    return true;
  });

  // Sort strictly by Jurisdiction Hierarchy first (Local -> State -> National -> International),
  // then by proximity for local services when user coords are available,
  // then by whether the service directly matches the selected sub-option, then alphabetically.
  return [...matched].sort((a, b) => {
    const rankDiff = JURISDICTION_RANK[a.jurisdiction] - JURISDICTION_RANK[b.jurisdiction];
    if (rankDiff !== 0) {
      return rankDiff;
    }

    if (a.jurisdiction === 'local' && b.jurisdiction === 'local' && settings.coords) {
      const distA = a.coords
        ? calculateDistanceKm(settings.coords, a.coords)
        : Number.POSITIVE_INFINITY;
      const distB = b.coords
        ? calculateDistanceKm(settings.coords, b.coords)
        : Number.POSITIVE_INFINITY;
      if (distA !== distB) {
        return distA - distB;
      }
    }

    if (subOptionId) {
      const aSub = a.subOptions?.includes(subOptionId) ? 0 : 1;
      const bSub = b.subOptions?.includes(subOptionId) ? 0 : 1;
      if (aSub !== bSub) {
        return aSub - bSub;
      }
    }

    return a.name.localeCompare(b.name);
  });
}

/**
 * Formats the flat context strip parts separated strictly by vertical pipes (" | "),
 * never commas.
 */
export function buildContextStripParts(params: {
  categoryTitle?: string;
  subOptionLabel?: string;
  searchQuery?: string;
  settings: UserSettings;
}): string[] {
  const parts: string[] = [];

  if (params.searchQuery && params.searchQuery.trim()) {
    parts.push(`Search: ${params.searchQuery.trim()}`);
  } else if (params.categoryTitle) {
    parts.push(params.categoryTitle);
    if (params.subOptionLabel) {
      parts.push(params.subOptionLabel);
    }
  }

  const city = params.settings.city.trim();
  const country = params.settings.country || 'Global';
  if (city && country !== 'Global') {
    parts.push(`${city} | ${country}`);
  } else {
    parts.push(country);
  }

  return parts;
}
