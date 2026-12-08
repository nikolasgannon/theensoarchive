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

const CATEGORY_TILE_STYLES: Record<
  CategoryId,
  { iconBg: string; hoverBorder: string }
> = {
  'food-water': {
    iconBg: 'bg-[#E4F1FA]',
    hoverBorder: 'hover:border-[#A9D2EE]',
  },
  'housing-evacuation': {
    iconBg: 'bg-[#FBECE6]',
    hoverBorder: 'hover:border-[#EBC0AE]',
  },
  'money-help': {
    iconBg: 'bg-[#FBF3DF]',
    hoverBorder: 'hover:border-[#E5CFA0]',
  },
  'support-counselling': {
    iconBg: 'bg-[#F3EBF6]',
    hoverBorder: 'hover:border-[#D5BEDE]',
  },
  'domestic-violence': {
    iconBg: 'bg-[#FCEBEF]',
    hoverBorder: 'hover:border-[#EABAC6]',
  },
  'everyday-needs': {
    iconBg: 'bg-[#E4F4F1]',
    hoverBorder: 'hover:border-[#A8D8CE]',
  },
  'health-wellbeing': {
    iconBg: 'bg-[#FDECEB]',
    hoverBorder: 'hover:border-[#ECB8B5]',
  },
  'advice-advocacy': {
    iconBg: 'bg-[#E8F0F8]',
    hoverBorder: 'hover:border-[#B3CBE3]',
  },
  'work-learning': {
    iconBg: 'bg-[#E9F3EC]',
    hoverBorder: 'hover:border-[#B4D3BD]',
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
          text: `${service.organisation}: ${service.locationText}`,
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
    <section
      aria-labelledby="relief-heading"
      className={`w-full flex-1 min-h-0 lg:h-full bg-[#FFFFFF] ${
        stage === 'categories' ? 'lg:overflow-hidden' : 'lg:fast-scroll'
      }`}
    >
      {/* STAGE 1: Lively 3x3 Ask Izzy-style tactile tiles with 16px gaps and pastel 44px icon squares */}
      {stage === 'categories' && (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 lg:h-full gap-[16px] p-[16px] lg:p-[18px] xl:p-[20px] bg-[#FFFFFF]"
          data-testid="category-list"
        >
          {RELIEF_CATEGORIES.map((category) => {
            const tileStyle = CATEGORY_TILE_STYLES[category.id];
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelectCategory(category.id)}
                className={`px-[18px] py-[16px] bg-[#F7F8FA] hover:bg-[#FFFFFF] border border-transparent ${tileStyle.hoverBorder} rounded-[12px] hover:-translate-y-[2px] hover:shadow-[0_8px_20px_rgba(17,19,21,0.08)] transition-[background-color,border-color,transform,box-shadow] duration-150 flex flex-col items-start justify-start text-start cursor-pointer`}
              >
                <div
                  className={`w-[44px] h-[44px] rounded-[10px] ${tileStyle.iconBg} flex items-center justify-center mb-[10px] shrink-0`}
                >
                  <CategorySpotIcon categoryId={category.id} size={26} />
                </div>
                <div className="font-heading text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#111315]">
                  {category.title}
                </div>
                <p className="mt-[4px] text-[14px] font-normal leading-[1.45] text-[#4B5056]">
                  {category.sublabel}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* STAGE 2: In-Place Sub-Options Drill-Down */}
      {stage === 'sub-options' && selectedCategory && (
        <div
          className="px-[16px] lg:px-[32px] py-[24px] lg:py-[32px] space-y-[16px]"
          data-testid="sub-options-panel"
        >
          {/* Stripped-back neutral context bar: ONLY category icon + category name on start, All categories on end */}
          <div className="bg-[#F4F5F7] rounded-[10px] py-[12px] px-[16px] flex flex-wrap items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[12px] min-w-0">
              <div
                className={`w-[34px] h-[34px] rounded-[8px] ${CATEGORY_TILE_STYLES[selectedCategory.id].iconBg} flex items-center justify-center shrink-0`}
              >
                <CategorySpotIcon categoryId={selectedCategory.id} size={22} />
              </div>
              <span className="font-heading text-[14px] font-semibold leading-[1.5] text-[#111315]">
                {selectedCategory.title}
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetToCategories}
              className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#113619]"
            >
              <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
              <span>All categories</span>
            </button>
          </div>

          <div className="space-y-[6px]">
            {selectedCategory.subOptions.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSubOption(sub.id)}
                className="w-full text-start px-[14px] py-[14px] bg-[#F7F8FA] hover:bg-[#FFFFFF] border border-transparent hover:border-[#DFE2E6] hover:shadow-[0_2px_8px_rgba(17,19,21,0.06)] rounded-[10px] transition-colors flex items-center justify-between gap-[16px] cursor-pointer"
              >
                <span className="text-[14px] font-normal leading-[1.5] text-[#111315]">{sub.label}</span>
                <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[16px] leading-none text-[#4A2545] shrink-0">
                  ›
                </span>
              </button>
            ))}
          </div>

          <div className="pt-[4px]">
            <button
              type="button"
              onClick={handleSkipToAll}
              className="text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
            >
              Skip to all results
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: Verified Service Results */}
      {stage === 'results' && (
        <div
          className="px-[16px] lg:px-[32px] py-[24px] lg:py-[32px] space-y-[16px]"
          data-testid="results-panel"
        >
          {/* Stripped-back neutral context bar */}
          <div className="bg-[#F4F5F7] rounded-[10px] py-[12px] px-[16px] flex flex-wrap items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[12px] min-w-0">
              {selectedCategory ? (
                <>
                  <div
                    className={`w-[34px] h-[34px] rounded-[8px] ${CATEGORY_TILE_STYLES[selectedCategory.id].iconBg} flex items-center justify-center shrink-0`}
                  >
                    <CategorySpotIcon categoryId={selectedCategory.id} size={22} />
                  </div>
                  <span className="font-heading text-[14px] font-semibold leading-[1.5] text-[#111315]">
                    {selectedCategory.title}
                  </span>
                </>
              ) : (
                <span className="font-heading text-[14px] font-semibold leading-[1.5] text-[#111315]">
                  {submittedSearch}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleResetToCategories}
              className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#113619]"
            >
              <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
              <span>All categories</span>
            </button>
          </div>

          {/* Slim opt-in travel time strip */}
          <div className="bg-[#F4F5F7] rounded-[10px] py-[12px] px-[16px] flex flex-wrap items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[10px] text-[14px] font-normal leading-[1.5] text-[#111315]">
              <span className="inline-flex items-center gap-[6px] text-[#4B5056]" aria-hidden="true">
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
              className="text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#113619] disabled:text-[#4B5056]"
            >
              {geoStatus === 'requesting'
                ? 'Locating…'
                : geoStatus === 'active'
                  ? 'Update location'
                  : 'Get your location'}
            </button>
          </div>

          {/* Service result entries on pure white (#FFFFFF) */}
          {results.length === 0 ? (
            <div className="bg-[#FFFFFF] border-b border-[#DFE2E6] py-[24px] space-y-[16px]">
              <p className="text-[14px] font-normal leading-[1.5] text-[#111315]">
                No verified services matched that search for your saved location.
              </p>
              <button
                type="button"
                onClick={handleResetToCategories}
                className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>All categories</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col" data-testid="service-results-list">
              {results.map((service) => {
                const isSaved = savedIdSet.has(service.id);
                const travel = userCoords ? estimateTravelTimes(userCoords, service.coords) : null;

                return (
                  <article
                    key={service.id}
                    data-jurisdiction={service.jurisdiction}
                    className="scroll-item bg-[#FFFFFF] border-b border-[#DFE2E6] py-[24px] space-y-[16px] text-start"
                  >
                    {/* Top row: Underlined 16px civic plum title link + borderless Share and Save (+ / ✓) icon controls */}
                    <div className="flex items-start justify-between gap-[16px]">
                      <div className="min-w-0">
                        <a
                          href={service.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#4A2545] underline underline-offset-4 hover:text-[#113619]"
                        >
                          {service.name}
                        </a>
                        <p className="mt-[4px] text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                          {service.organisation}
                        </p>
                      </div>

                      <div className="flex items-center gap-[4px] shrink-0">
                        {copiedId === service.id && (
                          <span className="text-[14px] font-normal leading-[1.5] text-[#113619] me-[4px]" role="status">
                            Copied
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleShareService(service)}
                          aria-label={`Share ${service.name}`}
                          title="Share service link"
                          className="w-[34px] h-[34px] flex items-center justify-center bg-transparent hover:bg-[#F4F5F7] rounded-[8px] text-[#4B5056] hover:text-[#4A2545] cursor-pointer transition-colors"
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
                          className={`w-[34px] h-[34px] flex items-center justify-center bg-transparent hover:bg-[#F4F5F7] rounded-[8px] text-[18px] font-semibold leading-none cursor-pointer transition-colors ${
                            isSaved ? 'text-[#4A2545]' : 'text-[#4B5056] hover:text-[#113619]'
                          }`}
                        >
                          {isSaved ? '✓' : '+'}
                        </button>
                      </div>
                    </div>

                    {/* Inline location pin & operating hours */}
                    <div className="space-y-[6px] text-[14px] font-normal leading-[1.5] text-[#111315]">
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#4B5056]"><PinIcon /></span>
                        <span>{service.locationText}</span>
                      </div>
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#4B5056]"><ClockIcon /></span>
                        <span>{service.hours}</span>
                      </div>
                    </div>

                    {/* Plain pure white service descriptions */}
                    <div className="space-y-[14px] text-[14px] font-normal leading-[1.5] text-[#111315] bg-[#FFFFFF]">
                      <p>{service.servicesProvidedInline}</p>
                      <p className="text-[#4B5056]">{service.summary}</p>
                    </div>

                    {/* Eligibility section */}
                    <div>
                      <h3 className="font-sans text-[14px] font-semibold leading-[1.5] text-[#111315]">
                        Eligibility
                      </h3>
                      <ul className="mt-[6px] list-disc ps-[20px] space-y-[4px] text-[14px] font-normal leading-[1.5] text-[#111315]">
                        {service.eligibility.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Dedicated accessibility & practical access footer line (+ travel times when active) */}
                    <div className="pt-[16px] border-t border-[#DFE2E6] space-y-[8px]">
                      <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[8px] text-[14px] font-normal leading-[1.5] text-[#111315]">
                        {service.accessFeatures.map((feature) => (
                          <span key={feature.label} className="inline-flex items-center gap-[6px]">
                            <span className="text-[#4B5056]">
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
                        <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[6px] text-[14px] font-normal leading-[1.5] text-[#4B5056] tabular-nums">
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
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {localDirectories.length > 0 && (
            <section
              aria-labelledby="more-local-services-heading"
              className="mt-[24px] bg-[#F4F5F7] rounded-[12px] p-[24px] space-y-[14px] text-start"
            >
              <h2
                id="more-local-services-heading"
                className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315]"
              >
                Looking for more local services in {locationDisplay}?
              </h2>
              <p className="text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                We list verified national and regional relief above. For day-to-day local shelters, food vans, and community hubs updated daily, check these official directories.
              </p>
              <div className="divide-y divide-[#DFE2E6]">
                {localDirectories.map((directory) => (
                  <div key={directory.url} className="py-[12px] first:pt-[4px] last:pb-0 space-y-[4px]">
                    <a
                      href={directory.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-heading text-[16px] font-semibold leading-[1.3] text-[#4A2545] underline underline-offset-4 hover:text-[#113619]"
                    >
                      {directory.name}
                    </a>
                    <p className="text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                      {directory.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </section>
  );
}
