import { useEffect, useMemo, useState } from 'react';
import { getLocalDirectoriesForCountry } from '../data/baseline';
import { RELIEF_CATEGORIES } from '../data/categories';
import { findCitySuggestion } from '../data/countries';
import { RELIEF_SERVICES } from '../data/services';
import type { CategoryId, GeoCoords, ReliefService, UserSettings } from '../types';
import { filterAndSortServices } from '../utils/routing';
import { estimateTravelTimes, formatDuration } from '../utils/travel';
import {
  AccessFeatureIcon,
  CarIcon,
  CategorySpotIcon,
  ClockIcon,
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
  onClearSearch: () => void;
  onToggleSave: (serviceId: string) => void;
}

type DrillStage = 'categories' | 'sub-options' | 'results';
type GeoStatus = 'idle' | 'requesting' | 'active' | 'denied';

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
  onClearSearch,
  onToggleSave,
}: ReliefColumnProps) {
  const [stage, setStage] = useState<DrillStage>('categories');
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | null>(null);
  const [selectedSubOptionId, setSelectedSubOptionId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');
  const [userCoords, setUserCoords] = useState<GeoCoords | null>(null);
  const [geoNotice, setGeoNotice] = useState('');

  useEffect(() => {
    if (searchTriggerCount === 0) return;
    if (submittedSearch.trim()) {
      setSelectedCategoryId(null);
      setSelectedSubOptionId(null);
      setStage('results');
    } else {
      setSelectedCategoryId(null);
      setSelectedSubOptionId(null);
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
    return filterAndSortServices({
      services: RELIEF_SERVICES,
      settings,
      categoryId: submittedSearch ? null : selectedCategoryId,
      subOptionId: submittedSearch ? null : selectedSubOptionId,
      searchQuery: submittedSearch,
    });
  }, [stage, settings, selectedCategoryId, selectedSubOptionId, submittedSearch]);

  function handleSelectCategory(categoryId: CategoryId) {
    if (submittedSearch) {
      onClearSearch();
    }
    setSelectedCategoryId(categoryId);
    setSelectedSubOptionId(null);
    setStage('sub-options');
  }

  function handleSelectSubOption(subOptionId: string) {
    setSelectedSubOptionId(subOptionId);
    setStage('results');
  }

  function handleSkipToAll() {
    setSelectedSubOptionId(null);
    setStage('results');
  }

  function handleResetToCategories() {
    setSelectedCategoryId(null);
    setSelectedSubOptionId(null);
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
        setGeoNotice('Estimated travel times from your current location are shown below.');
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
    const shareText = `${service.name} (${service.organisation})\n${service.url}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: service.name,
          text: `${service.organisation} (${service.locationText})`,
          url: service.url,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(shareText);
      } catch {
        // Ignore clipboard errors cleanly
      }
    }
    setCopiedId(service.id);
    setTimeout(() => setCopiedId((prev) => (prev === service.id ? null : prev)), 2000);
  }

  return (
    <section aria-labelledby="relief-heading" className="w-full">
      {/* Stage 1: Cheerful 3x3 Material Design 3 pastel tiles (zero wireframe borders) */}
      {stage === 'categories' && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]"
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
                  {category.title}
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
        <div className="max-w-[780px] mx-auto space-y-[18px]" data-testid="sub-options-panel">
          <div
            className={`${CATEGORY_TILE_STYLES[selectedCategory.id].surface} rounded-[22px] py-[16px] px-[20px] flex flex-wrap items-center justify-between gap-[12px]`}
          >
            <div className="flex items-center gap-[14px] min-w-0">
              <div className="w-[44px] h-[44px] rounded-[14px] bg-[#FFFFFF] shadow-[0_2px_6px_rgba(29,36,51,0.06)] flex items-center justify-center shrink-0">
                <CategorySpotIcon categoryId={selectedCategory.id} size={28} />
              </div>
              <span className="font-heading text-[20px] font-bold leading-[1.25] text-[#1D2433]">
                {selectedCategory.title}
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetToCategories}
              className="inline-flex items-center gap-[6px] h-[38px] px-[16px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
              <span>All categories</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
            {selectedCategory.subOptions.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSubOption(sub.id)}
                className="w-full text-start px-[20px] py-[18px] bg-[#F4F7FC] hover:bg-[#E8F0FE] rounded-[18px] transition-colors flex items-center justify-between gap-[16px] cursor-pointer"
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
        <div className="max-w-[840px] mx-auto space-y-[18px]" data-testid="results-panel">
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
                  <span className="font-heading text-[20px] font-bold leading-[1.25] text-[#1D2433]">
                    {selectedCategory.title}
                  </span>
                </>
              ) : (
                <span className="font-heading text-[20px] font-bold leading-[1.25] text-[#1D2433]">
                  {submittedSearch}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleResetToCategories}
              className="inline-flex items-center gap-[6px] h-[38px] px-[16px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
              <span>All categories</span>
            </button>
          </div>

          <div className="bg-[#F4F7FC] rounded-[20px] py-[14px] px-[20px] flex flex-wrap items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[10px] text-[14px] leading-[1.5] text-[#1D2433]">
              <span className="inline-flex items-center gap-[6px] text-[#1565D8]" aria-hidden="true">
                <WalkIcon />
                <TransitIcon />
                <CarIcon />
              </span>
              <span>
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
              <p className="text-[15px] leading-[1.55] text-[#1D2433]">
                No verified services matched that search for your saved location.
              </p>
              <button
                type="button"
                onClick={handleResetToCategories}
                className="inline-flex items-center gap-[6px] h-[40px] px-[18px] rounded-full bg-[#1565D8] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer hover:bg-[#1152B3] transition-colors"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>Back to all categories</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-[16px]" data-testid="service-results-list">
              {results.map((service) => {
                const isSaved = savedIdSet.has(service.id);
                const travel = userCoords ? estimateTravelTimes(userCoords, service.coords) : null;

                return (
                  <article
                    key={service.id}
                    data-jurisdiction={service.jurisdiction}
                    className="scroll-item bg-[#F8FAFD] rounded-[24px] p-[24px] space-y-[16px] text-start"
                  >
                    <div className="flex items-start justify-between gap-[16px]">
                      <div className="min-w-0">
                        <a
                          href={service.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-heading text-[19px] font-bold leading-[1.3] text-[#174EA6] underline underline-offset-4 hover:text-[#1565D8]"
                        >
                          {service.name}
                        </a>
                        <p className="mt-[4px] text-[14px] font-medium leading-[1.5] text-[#4A5568]">
                          {service.organisation}
                        </p>
                      </div>

                      <div className="flex items-center gap-[6px] shrink-0">
                        {copiedId === service.id && (
                          <span className="text-[13px] font-semibold text-[#137333] me-[4px]" role="status">
                            Copied
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleShareService(service)}
                          aria-label={`Share ${service.name}`}
                          title="Share service link"
                          className="w-[38px] h-[38px] flex items-center justify-center bg-[#FFFFFF] hover:bg-[#E8F0FE] rounded-full text-[#4A5568] hover:text-[#174EA6] cursor-pointer transition-colors"
                        >
                          <ShareIcon />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(service.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${service.name} from My List`
                              : `Save ${service.name} to My List`
                          }
                          aria-pressed={isSaved}
                          title={isSaved ? 'Saved in My List' : 'Save to My List'}
                          className={`h-[38px] px-[14px] rounded-full text-[14px] font-semibold leading-none cursor-pointer transition-colors ${
                            isSaved
                              ? 'bg-[#1565D8] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] text-[#174EA6] hover:bg-[#E8F0FE]'
                          }`}
                        >
                          {isSaved ? 'Saved ✓' : 'Save +'}
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-[24px] gap-y-[8px] text-[14px] leading-[1.5] text-[#1D2433]">
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#1565D8]"><PinIcon /></span>
                        <span>{service.locationText}</span>
                      </div>
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#1565D8]"><ClockIcon /></span>
                        <span>{service.hours}</span>
                      </div>
                    </div>

                    <div className="space-y-[10px] text-[15px] leading-[1.55] text-[#1D2433]">
                      <p>{service.servicesProvidedInline}</p>
                      <p className="text-[#4A5568]">{service.summary}</p>
                    </div>

                    <div className="bg-[#FFFFFF] rounded-[16px] p-[16px]">
                      <h3 className="font-heading text-[15px] font-bold leading-[1.3] text-[#1D2433]">
                        Who can use this service
                      </h3>
                      <ul className="mt-[8px] list-disc ps-[20px] space-y-[4px] text-[14px] leading-[1.5] text-[#4A5568]">
                        {service.eligibility.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-[8px]">
                      {service.accessFeatures.map((feature) => (
                        <span
                          key={feature.label}
                          className="inline-flex items-center gap-[6px] px-[12px] py-[6px] rounded-full bg-[#FFFFFF] text-[13px] font-medium text-[#1D2433]"
                        >
                          <span className="text-[#1E8E3E]">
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
