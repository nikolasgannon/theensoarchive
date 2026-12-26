import { useEffect, useMemo, useState } from 'react';
import { getLocalDirectoriesForCountry } from '../data/baseline';
import { RELIEF_CATEGORIES } from '../data/categories';
import { findCitySuggestion } from '../data/countries';
import { RELIEF_SERVICES } from '../data/services';
import { getUiStrings, type UiKey } from '../i18n/ui';
import type {
  AccessFeatureType,
  CategoryId,
  GeoCoords,
  JurisdictionLevel,
  ReliefService,
  UserSettings,
} from '../types';
import { filterAndSortServices } from '../utils/routing';
import {
  buildServiceLanguagePrompt,
  buildServiceShareText,
  copyTextToClipboard,
  shareOrCopyLink,
} from '../utils/share';
import { estimateTravelTimes, formatDuration } from '../utils/travel';
import {
  AccessFeatureIcon,
  CarIcon,
  CategorySpotIcon,
  ClockIcon,
  PhoneIcon,
  PinIcon,
  ShareIcon,
  TransitIcon,
  WalkIcon,
} from './CategoryIcons';

interface ReliefColumnProps {
  settings: UserSettings;
  savedServiceIds: string[];
  submittedSearch: string;
  searchTriggerCount: number;
  resetTrigger?: number;
  onStageChange?: (stage: DrillStage) => void;
  onClearSearch: () => void;
  onToggleSave: (serviceId: string) => void;
}

export type DrillStage = 'categories' | 'sub-options' | 'results';
type GeoStatus = 'idle' | 'requesting' | 'active' | 'denied';
type ActionHorizonFilter = 'all' | 'immediate' | 'recovery';

const ACCESS_FILTER_OPTIONS: { type: AccessFeatureType; label: string }[] = [
  { type: 'wheelchair', label: 'Wheelchair accessible' },
  { type: 'free', label: 'Free' },
  { type: 'no-referral', label: 'No referral' },
  { type: 'confidential', label: 'Confidential' },
  { type: 'multilingual', label: 'Multilingual' },
  { type: 'phone-online', label: 'Phone or online' },
];

const SCOPE_BADGE: Record<JurisdictionLevel, { label: string; className: string }> = {
  local: { label: 'Local', className: 'bg-[#E6F4EA] text-[#137333]' },
  state: { label: 'Regional', className: 'bg-[#F3EBFF] text-[#6A1B9A]' },
  national: { label: 'National', className: 'bg-[#E8F0FE] text-[#174EA6]' },
  international: { label: 'International', className: 'bg-[#EDF2F7] text-[#4A5568]' },
};

function formatTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned || phone}`;
}

/**
 * Cheerful Material Design 3 pastel surface tints for the 9 relief categories.
 * Zero harsh grey wireframe borders, high WCAG AAA text contrast (#1D2433).
 */
const CATEGORY_TILE_STYLES: Record<
  CategoryId,
  { surface: string; hoverSurface: string; badgeBg: string }
> = {
  'food-water': {
    surface: 'bg-[#E8F3FF]',
    hoverSurface: 'hover:bg-[#DCEBFF]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'housing-evacuation': {
    surface: 'bg-[#FFF1E5]',
    hoverSurface: 'hover:bg-[#FFE6D1]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'money-help': {
    surface: 'bg-[#FFF7DC]',
    hoverSurface: 'hover:bg-[#FFEFBF]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'support-counselling': {
    surface: 'bg-[#F3EBFF]',
    hoverSurface: 'hover:bg-[#E9DCFF]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'domestic-violence': {
    surface: 'bg-[#FDECF4]',
    hoverSurface: 'hover:bg-[#FBDCEB]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'everyday-needs': {
    surface: 'bg-[#E4F7F4]',
    hoverSurface: 'hover:bg-[#D2F2ED]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'health-wellbeing': {
    surface: 'bg-[#FDECEB]',
    hoverSurface: 'hover:bg-[#FCDCD9]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'advice-advocacy': {
    surface: 'bg-[#EAF0FF]',
    hoverSurface: 'hover:bg-[#DCE6FF]',
    badgeBg: 'bg-[#FFFFFF]',
  },
  'work-learning': {
    surface: 'bg-[#E7F6EC]',
    hoverSurface: 'hover:bg-[#D5EFDE]',
    badgeBg: 'bg-[#FFFFFF]',
  },
};

export function ReliefColumn({
  settings,
  savedServiceIds,
  submittedSearch,
  searchTriggerCount,
  resetTrigger = 0,
  onStageChange,
  onClearSearch,
  onToggleSave,
}: ReliefColumnProps) {
  const aiPromptsEnabled = Boolean(settings.aiPromptsEnabled);
  const ui = getUiStrings(settings.language);
  const [stage, setStage] = useState<DrillStage>('categories');
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | null>(null);
  const [selectedSubOptionId, setSelectedSubOptionId] = useState<string | null>(null);
  const [actionHorizonFilter, setActionHorizonFilter] = useState<ActionHorizonFilter>('all');
  const [accessFilters, setAccessFilters] = useState<AccessFeatureType[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [expandedShareId, setExpandedShareId] = useState<string | null>(null);
  const [openedServiceIds, setOpenedServiceIds] = useState<Record<string, boolean>>({});

  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');
  const [userCoords, setUserCoords] = useState<GeoCoords | null>(null);
  const [geoNotice, setGeoNotice] = useState('');

  const effectiveCoords = userCoords ?? settings.coords ?? null;

  useEffect(() => {
    onStageChange?.(stage);
    if (typeof window !== 'undefined' && (stage === 'sub-options' || stage === 'results') && window.scrollY > 120) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, [stage, onStageChange]);

  useEffect(() => {
    if (resetTrigger === 0) return;
    setSelectedCategoryId(null);
    setSelectedSubOptionId(null);
    setActionHorizonFilter('all');
    setAccessFilters([]);
    setStage('categories');
  }, [resetTrigger]);

  useEffect(() => {
    if (searchTriggerCount === 0) return;
    if (submittedSearch.trim()) {
      setSelectedCategoryId(null);
      setSelectedSubOptionId(null);
      setActionHorizonFilter('all');
      setAccessFilters([]);
      setStage('results');
    } else {
      setSelectedCategoryId(null);
      setSelectedSubOptionId(null);
      setActionHorizonFilter('all');
      setAccessFilters([]);
      setStage('categories');
    }
  }, [submittedSearch, searchTriggerCount]);

  const selectedCategory = useMemo(
    () => RELIEF_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? null,
    [selectedCategoryId],
  );

  const savedIdSet = useMemo(() => new Set(savedServiceIds), [savedServiceIds]);

  const localDirectories = useMemo(
    () => getLocalDirectoriesForCountry(settings.country),
    [settings.country],
  );

  const locationDisplay = settings.city.trim()
    ? `${settings.city.trim()}, ${settings.country}`
    : settings.country;

  const results = useMemo(() => {
    if (stage !== 'results') return [];
    const effectiveSettings = effectiveCoords ? { ...settings, coords: effectiveCoords } : settings;
    const base = filterAndSortServices({
      services: RELIEF_SERVICES,
      settings: effectiveSettings,
      categoryId: submittedSearch ? null : selectedCategoryId,
      subOptionId: submittedSearch ? null : selectedSubOptionId,
      searchQuery: submittedSearch,
      actionHorizonFilter,
    });
    if (accessFilters.length === 0) return base;
    return base.filter((service) =>
      accessFilters.every((required) =>
        service.accessFeatures.some((feature) => feature.type === required),
      ),
    );
  }, [
    stage,
    settings,
    effectiveCoords,
    selectedCategoryId,
    selectedSubOptionId,
    submittedSearch,
    actionHorizonFilter,
    accessFilters,
  ]);

  function handleToggleAccessFilter(type: AccessFeatureType) {
    setAccessFilters((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type],
    );
  }

  function handleQuickExit() {
    if (typeof window !== 'undefined') {
      window.location.replace('https://www.bom.gov.au/');
    }
  }

  function handleSelectCategory(categoryId: CategoryId) {
    if (submittedSearch) {
      onClearSearch();
    }
    setSelectedCategoryId(categoryId);
    setSelectedSubOptionId(null);
    setActionHorizonFilter('all');
    setStage('sub-options');
  }

  function handleSelectSubOption(subOptionId: string) {
    setSelectedSubOptionId(subOptionId);
    setActionHorizonFilter('all');
    setStage('results');
  }

  function handleSkipToAll() {
    setSelectedSubOptionId(null);
    setActionHorizonFilter('all');
    setStage('results');
  }

  function handleResetToCategories() {
    setSelectedCategoryId(null);
    setSelectedSubOptionId(null);
    setActionHorizonFilter('all');
    onClearSearch();
    setStage('categories');
  }

  function handleRequestLocation() {
    setGeoStatus('requesting');
    setGeoNotice('');

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      const cityMeta = findCitySuggestion(settings.country, settings.city);
      if (cityMeta) {
        setUserCoords(cityMeta.coords);
        setGeoStatus('active');
        setGeoNotice(`Using ${cityMeta.name} town centre coordinates for estimated travel times.`);
      } else {
        setGeoStatus('denied');
        setGeoNotice('Browser location is unavailable on this device.');
      }
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setGeoStatus('active');
        setGeoNotice('Updated results to show nearby local services and estimated travel times from your location.');
      },
      () => {
        const cityMeta = findCitySuggestion(settings.country, settings.city);
        if (cityMeta) {
          setUserCoords(cityMeta.coords);
          setGeoStatus('active');
          setGeoNotice(
            `Location permission was unavailable. Showing estimates from ${cityMeta.name} town centre.`,
          );
        } else {
          setGeoStatus('denied');
          setGeoNotice(
            'Could not access your device location. Enter a city or town in your location settings to see local services.',
          );
        }
      },
      { enableHighAccuracy: false, timeout: 6000 },
    );
  }

  async function handleShareService(service: ReliefService) {
    const shareText = buildServiceShareText(service, settings);
    await shareOrCopyLink({
      title: service.name,
      text: shareText,
      url: service.url,
    });
    setCopiedId(service.id);
    setTimeout(() => setCopiedId((prev) => (prev === service.id ? null : prev)), 2500);
  }

  async function handleCopyServicePrompt(service: ReliefService) {
    const promptText = buildServiceLanguagePrompt(service, settings, selectedCategory);
    await copyTextToClipboard(promptText);
    setCopiedPromptId(service.id);
    setTimeout(() => setCopiedPromptId((prev) => (prev === service.id ? null : prev)), 2500);
  }

  function handleLinkTapped(serviceId: string) {
    setOpenedServiceIds((prev) => ({ ...prev, [serviceId]: true }));
    setExpandedShareId(serviceId);
  }

  return (
    <section aria-label="Relief categories and services" className="w-full">
      {/* Stage 1: Cheerful 3x3 Material Design 3 pastel tiles (zero wireframe borders) */}
      {stage === 'categories' && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[12px] sm:gap-[18px]"
          data-testid="category-list"
        >
          {RELIEF_CATEGORIES.map((category) => {
            const tileStyle = CATEGORY_TILE_STYLES[category.id];
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelectCategory(category.id)}
                className={`p-[24px] ${tileStyle.surface} ${tileStyle.hoverSurface} rounded-[24px] hover:-translate-y-[3px] hover:shadow-[0_12px_28px_rgba(29,36,51,0.09)] transition-[background-color,transform,box-shadow] duration-150 flex flex-col items-start justify-start text-start cursor-pointer`}
              >
                <div
                  className={`w-[54px] h-[54px] rounded-[16px] ${tileStyle.badgeBg} shadow-[0_2px_8px_rgba(29,36,51,0.06)] flex items-center justify-center mb-[16px] shrink-0`}
                >
                  <CategorySpotIcon categoryId={category.id} size={34} />
                </div>
                <div className="font-heading text-[18px] font-bold leading-[1.25] tracking-[-0.01em] text-[#1D2433]">
                  {ui[`cat.${category.id}` as UiKey]}
                </div>
                <p className="mt-[6px] text-[14px] font-normal leading-[1.5] text-[#4A5568]">
                  {category.sublabel}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Stage 2: Friendly pill-style sub-options drill-down (zero divider lines) */}
      {stage === 'sub-options' && selectedCategory && (
        <div className="w-full space-y-[18px]" data-testid="sub-options-panel">
          <div
            className={`${CATEGORY_TILE_STYLES[selectedCategory.id].surface} rounded-[22px] py-[16px] px-[20px] flex flex-wrap items-center justify-between gap-[12px]`}
          >
            <div className="flex items-center gap-[14px] min-w-0">
              <div className="w-[44px] h-[44px] rounded-[14px] bg-[#FFFFFF] shadow-[0_2px_6px_rgba(29,36,51,0.06)] flex items-center justify-center shrink-0">
                <CategorySpotIcon categoryId={selectedCategory.id} size={28} />
              </div>
              <h2 className="font-heading text-[20px] font-bold leading-[1.25] text-[#1D2433]">
                {selectedCategory.title}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-[8px] shrink-0">
              {selectedCategory?.id === 'domestic-violence' && (
                <button
                  type="button"
                  onClick={handleQuickExit}
                  data-testid="quick-exit-button"
                  className="inline-flex items-center h-[34px] sm:h-[38px] px-[13px] sm:px-[16px] rounded-full bg-[#B3261E] hover:bg-[#931E18] text-[#FFFFFF] text-[13px] sm:text-[14px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                >
                  Quick Exit
                </button>
              )}
              <button
                type="button"
                onClick={handleResetToCategories}
                className="inline-flex items-center gap-[6px] h-[34px] sm:h-[38px] px-[13px] sm:px-[16px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[13px] sm:text-[14px] font-semibold text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>All categories</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            {selectedCategory.subOptions.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSubOption(sub.id)}
                className="w-full text-start px-[22px] py-[18px] bg-[#F4F7FC] hover:bg-[#E8F0FE] rounded-[18px] transition-colors flex items-center justify-between gap-[16px] cursor-pointer"
              >
                <span className="text-[15px] font-medium leading-[1.4] text-[#1D2433]">
                  {sub.label}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block rtl:rotate-180 text-[18px] leading-none text-[#1565D8] shrink-0"
                >
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="pt-[4px]">
            <button
              type="button"
              onClick={handleSkipToAll}
              className="h-[42px] px-[22px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer transition-colors"
            >
              Show all results
            </button>
          </div>
        </div>
      )}

      {/* Stage 3: Clean tonal service cards (zero grey divider lines) */}
      {stage === 'results' && (
        <div className="w-full space-y-[18px]" data-testid="results-panel">
          <div
            className={`${
              selectedCategory ? CATEGORY_TILE_STYLES[selectedCategory.id].surface : 'bg-[#EEF4FF]'
            } rounded-[22px] py-[16px] px-[20px] flex flex-wrap items-center justify-between gap-[12px]`}
          >
            <div className="flex items-center gap-[14px] min-w-0">
              {selectedCategory ? (
                <>
                  <div className="w-[44px] h-[44px] rounded-[14px] bg-[#FFFFFF] shadow-[0_2px_6px_rgba(29,36,51,0.06)] flex items-center justify-center shrink-0">
                    <CategorySpotIcon categoryId={selectedCategory.id} size={28} />
                  </div>
                  <h2 className="font-heading text-[20px] font-bold leading-[1.25] text-[#1D2433]">
                    {selectedCategory.title}
                  </h2>
                </>
              ) : (
                <h2 className="font-heading text-[20px] font-bold leading-[1.25] text-[#1D2433]">
                  {submittedSearch}
                </h2>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-[8px] shrink-0">
              {selectedCategory?.id === 'domestic-violence' && (
                <button
                  type="button"
                  onClick={handleQuickExit}
                  data-testid="quick-exit-button"
                  className="inline-flex items-center h-[34px] sm:h-[38px] px-[13px] sm:px-[16px] rounded-full bg-[#B3261E] hover:bg-[#931E18] text-[#FFFFFF] text-[13px] sm:text-[14px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                >
                  Quick Exit
                </button>
              )}
              <button
                type="button"
                onClick={handleResetToCategories}
                className="inline-flex items-center gap-[6px] h-[34px] sm:h-[38px] px-[13px] sm:px-[16px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[13px] sm:text-[14px] font-semibold text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>All categories</span>
              </button>
            </div>
          </div>

          {selectedCategory && (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-[14px] text-start"
              data-testid="category-action-guide"
            >
              <div className="bg-[#EEF4FF] rounded-[20px] p-[22px] space-y-[10px]">
                <h3 className="font-heading text-[16px] font-bold leading-[1.3] text-[#174EA6]">
                  Right now
                </h3>
                <ul className="list-disc ps-[18px] space-y-[8px] text-[15px] leading-[1.65] text-[#1D2433]">
                  {selectedCategory.shortTermSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#ECF7F0] rounded-[20px] p-[22px] space-y-[10px]">
                <h3 className="font-heading text-[16px] font-bold leading-[1.3] text-[#137333]">
                  Over the next weeks and months
                </h3>
                <ul className="list-disc ps-[18px] space-y-[8px] text-[15px] leading-[1.65] text-[#1D2433]">
                  {selectedCategory.longTermSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="space-y-[12px]">
            <div
              className="flex flex-wrap items-center justify-between gap-[10px] sm:gap-[12px]"
              data-testid="action-horizon-filters"
            >
              <div
                className="w-full sm:w-auto flex flex-nowrap sm:flex-wrap items-center gap-[6px] sm:gap-[8px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="group"
                aria-label="Filter support by timeframe"
              >
                {(
                  [
                    { id: 'all', label: ui['action.all'] },
                    { id: 'immediate', label: ui['action.rightNow'] },
                    { id: 'recovery', label: ui['action.nextWeeks'] },
                  ] as const
                ).map((option) => {
                  const isActive = actionHorizonFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setActionHorizonFilter(option.id)}
                      aria-pressed={isActive}
                      className={`h-[34px] sm:h-[38px] px-[12px] sm:px-[16px] rounded-full text-[13px] sm:text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#1565D8] text-[#FFFFFF]'
                          : 'bg-[#F1F5FB] text-[#1D2433] hover:bg-[#E8F0FE] hover:text-[#174EA6]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <span role="status" aria-live="polite" aria-atomic="true" className="text-[13px] sm:text-[14px] font-medium text-[#4A5568] tabular-nums">
                {results.length} {results.length === 1 ? 'service' : 'services'} for {locationDisplay}
              </span>
            </div>

            <div
              className="flex flex-nowrap sm:flex-wrap items-center gap-[6px] sm:gap-[8px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Filter by accessibility and service features"
              data-testid="accessibility-filters"
            >
              {ACCESS_FILTER_OPTIONS.map((option) => {
                const isSelected = accessFilters.includes(option.type);
                return (
                  <button
                    key={option.type}
                    type="button"
                    onClick={() => handleToggleAccessFilter(option.type)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-[5px] sm:gap-[6px] h-[32px] sm:h-[36px] px-[11px] sm:px-[14px] rounded-full text-[12px] sm:text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#137333] text-[#FFFFFF]'
                        : 'bg-[#F4F7FC] text-[#1D2433] hover:bg-[#E6F4EA] hover:text-[#137333]'
                    }`}
                  >
                    <span className={isSelected ? 'text-[#FFFFFF]' : 'text-[#137333]'}>
                      <AccessFeatureIcon type={option.type} />
                    </span>
                    <span>{option.label}</span>
                  </button>
                );
              })}
              {accessFilters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setAccessFilters([])}
                  className="h-[32px] sm:h-[36px] px-[10px] sm:px-[12px] rounded-full bg-transparent hover:bg-[#F1F5FB] text-[12px] sm:text-[13px] font-semibold text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="bg-[#F4F7FC] rounded-[20px] py-[14px] px-[20px] flex flex-wrap items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[10px] text-[14px] leading-[1.5] text-[#1D2433]">
              <span className="inline-flex items-center gap-[6px] text-[#1565D8]" aria-hidden="true">
                <WalkIcon />
                <TransitIcon />
                <CarIcon />
              </span>
              <span aria-live="polite">
                {geoStatus === 'active' && geoNotice
                  ? geoNotice
                  : geoStatus === 'denied' && geoNotice
                    ? geoNotice
                    : 'Want to see estimated travel times for the services below?'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleRequestLocation}
              disabled={geoStatus === 'requesting'}
              className="h-[36px] px-[16px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors disabled:opacity-60"
            >
              {geoStatus === 'requesting'
                ? 'Locating…'
                : geoStatus === 'active'
                  ? 'Update location'
                  : 'Get your location'}
            </button>
          </div>

          {results.length === 0 ? (
            <div className="bg-[#F8FAFD] rounded-[24px] p-[28px] space-y-[16px] text-start">
              <p className="text-[15px] leading-[1.6] text-[#1D2433]">
                {accessFilters.length > 0
                  ? 'No listed services matched all of those accessibility filters for your saved location.'
                  : actionHorizonFilter !== 'all'
                    ? 'No verified services matched that timeframe filter for your saved location.'
                    : 'No verified services matched that search for your saved location.'}
              </p>
              <div className="flex flex-wrap items-center gap-[10px]">
                {accessFilters.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setAccessFilters([])}
                    className="inline-flex items-center gap-[6px] h-[40px] px-[18px] rounded-full bg-[#137333] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer hover:bg-[#0F5C29] transition-colors"
                  >
                    Clear accessibility filters
                  </button>
                )}
                {actionHorizonFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setActionHorizonFilter('all')}
                    className="inline-flex items-center gap-[6px] h-[40px] px-[18px] rounded-full bg-[#1565D8] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer hover:bg-[#1152B3] transition-colors"
                  >
                    Show all support
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetToCategories}
                  className="inline-flex items-center gap-[6px] h-[40px] px-[18px] rounded-full bg-[#FFFFFF] text-[#174EA6] text-[14px] font-semibold cursor-pointer hover:bg-[#E8F0FE] transition-colors"
                >
                  <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                  <span>Back to all categories</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-[16px]" data-testid="service-results-list">
              {results.map((service) => {
                const isSaved = savedIdSet.has(service.id);
                const saveLabel = isSaved ? ui['action.saved'] : ui['action.save'];
                const saveAriaLabel = saveLabel.replace(/[+✓]/g, '').trim();
                const travel = effectiveCoords ? estimateTravelTimes(effectiveCoords, service.coords) : null;
                const isShareOpen = expandedShareId === service.id || Boolean(openedServiceIds[service.id]);

                return (
                  <article
                    key={service.id}
                    data-jurisdiction={service.jurisdiction}
                    className="scroll-item bg-[#F8FAFD] rounded-[24px] p-[18px] sm:p-[28px] space-y-[14px] sm:space-y-[18px] text-start"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-[10px] sm:gap-[16px]">
                      <div className="min-w-0 max-w-[68ch]">
                        <a
                          href={service.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => handleLinkTapped(service.id)}
                          className="font-heading text-[18px] sm:text-[20px] font-bold leading-[1.3] text-[#174EA6] underline underline-offset-4 hover:text-[#1565D8]"
                        >
                          {service.name}
                        </a>
                        <p className="mt-[4px] text-[14px] sm:text-[15px] font-medium leading-[1.5] text-[#4A5568]">
                          {service.organisation}
                        </p>
                      </div>

                      <div className="flex items-center gap-[6px] shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedShareId((prev) => (prev === service.id ? null : service.id))
                          }
                          aria-expanded={isShareOpen}
                          aria-label={
                            aiPromptsEnabled
                              ? `${ui['action.share']} or copy AI prompt (${service.name})`
                              : `${ui['action.share']} (${service.name})`
                          }
                          className={`inline-flex items-center gap-[6px] h-[34px] sm:h-[38px] px-[12px] sm:px-[14px] rounded-full text-[13px] sm:text-[14px] font-semibold leading-none whitespace-nowrap cursor-pointer transition-colors ${
                            isShareOpen
                              ? 'bg-[#E8F0FE] text-[#174EA6]'
                              : 'bg-[#FFFFFF] text-[#4A5568] hover:bg-[#E8F0FE] hover:text-[#174EA6]'
                          }`}
                        >
                          <ShareIcon />
                          <span>{ui['action.share']}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(service.id)}
                          aria-label={`${saveAriaLabel} (${service.name})`}
                          aria-pressed={isSaved}
                          title={isSaved ? 'Saved in My List' : 'Save to My List'}
                          className={`h-[34px] sm:h-[38px] px-[12px] sm:px-[14px] rounded-full text-[13px] sm:text-[14px] font-semibold leading-none whitespace-nowrap cursor-pointer transition-colors ${
                            isSaved
                              ? 'bg-[#1565D8] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] text-[#174EA6] hover:bg-[#E8F0FE]'
                          }`}
                        >
                          {saveLabel}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-[8px] max-w-[68ch] text-[14px] sm:text-[15px] leading-[1.6] text-[#1D2433]">
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[4px] text-[#1565D8] shrink-0"><PinIcon /></span>
                        <span>{service.locationText}</span>
                      </div>
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[4px] text-[#1565D8] shrink-0"><ClockIcon /></span>
                        <span>{service.hours}</span>
                      </div>
                      {service.phone && (
                        <div className="pt-[2px]">
                          <a
                            href={formatTelHref(service.phone)}
                            className="inline-flex items-center gap-[6px] h-[34px] sm:h-[36px] px-[12px] sm:px-[14px] rounded-full bg-[#E8F0FE] hover:bg-[#D2E3FC] text-[13px] sm:text-[14px] font-bold leading-none text-[#174EA6] no-underline whitespace-nowrap transition-colors"
                          >
                            <PhoneIcon />
                            <span translate="no" dir="ltr">Call {service.phone}</span>
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="space-y-[8px] sm:space-y-[10px] max-w-[68ch] text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#1D2433]">
                      <p>{service.servicesProvidedInline}</p>
                      <p className="text-[#4A5568]">{service.summary}</p>
                    </div>

                    <div className="max-w-[68ch] space-y-[6px]">
                      <h3 className="font-heading text-[14px] sm:text-[15px] font-bold leading-[1.4] text-[#1D2433]">
                        Who can use this service
                      </h3>
                      <ul className="list-disc ps-[20px] space-y-[4px] text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                        {service.eligibility.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-[2px] flex flex-wrap items-center gap-[6px] sm:gap-[8px]">
                      <span
                        className={`inline-flex items-center px-[10px] sm:px-[12px] py-[5px] sm:py-[6px] rounded-full text-[12px] sm:text-[13px] font-semibold leading-none whitespace-nowrap ${SCOPE_BADGE[service.jurisdiction].className}`}
                      >
                        {SCOPE_BADGE[service.jurisdiction].label}
                      </span>
                      {service.accessFeatures.map((feature) => (
                        <span
                          key={feature.label}
                          className="inline-flex items-center gap-[5px] sm:gap-[6px] px-[10px] sm:px-[12px] py-[5px] sm:py-[6px] rounded-full bg-[#FFFFFF] text-[12px] sm:text-[13px] font-medium leading-none text-[#1D2433] whitespace-nowrap"
                        >
                          <span className="text-[#137333]">
                            <AccessFeatureIcon type={feature.type} />
                          </span>
                          <span>
                            {feature.type === 'multilingual' && settings.language !== 'English'
                              ? `${feature.label} (${settings.language} interpreter access)`
                              : feature.label}
                          </span>
                        </span>
                      ))}
                    </div>

                    {isShareOpen && (
                      <div
                        className="bg-[#EEF4FF] rounded-[18px] p-[18px] space-y-[12px]"
                        data-testid="post-tap-share-bar"
                      >
                        <div className="space-y-[4px]">
                          <p className="font-heading text-[15px] font-bold leading-[1.3] text-[#174EA6]">
                            {openedServiceIds[service.id]
                              ? aiPromptsEnabled
                                ? 'Opened in a new tab. Share full details or copy an action-plan prompt'
                                : 'Opened in a new tab. Share or copy full service details'
                              : aiPromptsEnabled
                                ? 'Share full details or copy a step-by-step AI action prompt'
                                : 'Share or copy full service details'}
                          </p>
                          <p className="text-[13px] leading-[1.5] text-[#4A5568]">
                            {aiPromptsEnabled
                              ? `Copies all service details and local emergency numbers into a safety-first prompt in ${settings.language} to help plan travel, organise contacts, and contact this organisation step by step.`
                              : 'Copies the full organisation details, opening hours, eligibility, official link, and local emergency numbers.'}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-[10px]">
                          <button
                            type="button"
                            onClick={() => handleShareService(service)}
                            className="inline-flex items-center gap-[6px] h-[38px] px-[16px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
                          >
                            <ShareIcon />
                            <span>{copiedId === service.id ? 'Full details copied ✓' : 'Share full details'}</span>
                          </button>
                          {aiPromptsEnabled && (
                            <button
                              type="button"
                              onClick={() => handleCopyServicePrompt(service)}
                              className="inline-flex items-center gap-[6px] h-[38px] px-[16px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[14px] font-semibold text-[#FFFFFF] cursor-pointer transition-colors"
                            >
                              <span>
                                {copiedPromptId === service.id
                                  ? `Prompt copied in ${settings.language} ✓`
                                  : `Copy AI prompt (${settings.language})`}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {travel && (
                      <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[6px] text-[14px] font-medium text-[#4A5568] tabular-nums">
                        {travel.isRemote ? (
                          <span>Available by phone, online, or via regional centres nationwide</span>
                        ) : (
                          <>
                            <span className="inline-flex items-center gap-[6px]">
                              <WalkIcon />
                              <span>{formatDuration(travel.walkMinutes)} walk</span>
                            </span>
                            <span className="inline-flex items-center gap-[6px]">
                              <TransitIcon />
                              <span>{formatDuration(travel.transitMinutes)} public transport</span>
                            </span>
                            <span className="inline-flex items-center gap-[6px]">
                              <CarIcon />
                              <span>{formatDuration(travel.driveMinutes)} drive</span>
                            </span>
                          </>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {localDirectories.length > 0 && (
            <section
              aria-labelledby="more-local-services-heading"
              className="bg-[#EEF4FF] rounded-[24px] p-[24px] sm:p-[28px] space-y-[16px] text-start"
            >
              <div>
                <h2
                  id="more-local-services-heading"
                  className="font-heading text-[20px] font-bold leading-[1.25] text-[#1D2433]"
                >
                  Looking for more local services in {locationDisplay}?
                </h2>
                <p className="mt-[6px] text-[14px] leading-[1.55] text-[#4A5568]">
                  We list verified national and regional relief above. For day-to-day local shelters, food vans, and community hubs updated daily, try these official directories.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
                {localDirectories.map((directory) => (
                  <a
                    key={directory.url}
                    href={directory.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-[#FFFFFF] hover:bg-[#F7FAFF] rounded-[18px] p-[18px] transition-colors space-y-[6px]"
                  >
                    <div className="font-heading text-[16px] font-bold leading-[1.3] text-[#174EA6] underline underline-offset-4">
                      {directory.name}
                    </div>
                    <p className="text-[14px] leading-[1.5] text-[#4A5568]">
                      {directory.description}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </section>
  );
}
