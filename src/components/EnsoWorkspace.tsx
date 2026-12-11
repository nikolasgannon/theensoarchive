import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { findBaselineServiceById } from '../data/baseline';
import { RELIEF_SERVICES } from '../data/services';
import { getUiStrings } from '../i18n/ui';
import type { LocalForecast, UpdateItem, UserSettings } from '../types';
import { fetchClientForecast } from '../utils/forecast';
import { getLanguageLocale, getTranslateBannerCopy } from '../utils/locale';
import {
  loadSavedServiceIds,
  loadUserSettings,
  saveServiceIds,
  saveUserSettings,
} from '../utils/storage';
import { Header, type ActiveNavSection } from './Header';
import type { ReaderContent } from './ReaderDrawer';
import { ReliefColumn, type DrillStage } from './ReliefColumn';
import { SetupModal } from './SetupModal';
import { WeatherGlyph } from './WeatherGlyph';

const AboutView = lazy(() => import('./AboutView').then((m) => ({ default: m.AboutView })));
const EnsoGuideView = lazy(() =>
  import('./EnsoGuideView').then((m) => ({ default: m.EnsoGuideView })),
);
const WeatherView = lazy(() => import('./WeatherView').then((m) => ({ default: m.WeatherView })));
const MyListDrawer = lazy(() => import('./MyListDrawer').then((m) => ({ default: m.MyListDrawer })));
const ReaderDrawer = lazy(() => import('./ReaderDrawer').then((m) => ({ default: m.ReaderDrawer })));

const DEFAULT_SETTINGS: UserSettings = {
  country: 'Global',
  city: '',
  language: 'English',
  aiPromptsEnabled: false,
};

export default function EnsoWorkspace() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [isSetupOpen, setIsSetupOpen] = useState<boolean>(false);
  const [savedServiceIds, setSavedServiceIds] = useState<string[]>([]);
  const [isMyListOpen, setIsMyListOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNavSection>('relief');
  const [readerContent, setReaderContent] = useState<ReaderContent>(null);

  const [updates, setUpdates] = useState<UpdateItem[]>([]);
  const [updatesLoading, setUpdatesLoading] = useState(true);
  const [forecast, setForecast] = useState<LocalForecast | null>(null);
  const [forecastLoading, setForecastLoading] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [searchTriggerCount, setSearchTriggerCount] = useState(0);
  const [reliefStage, setReliefStage] = useState<DrillStage>('categories');
  const [reliefResetCount, setReliefResetCount] = useState(0);
  const [dismissedTranslateLang, setDismissedTranslateLang] = useState<string | null>(null);

  useEffect(() => {
    const existing = loadUserSettings();
    if (existing && typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem('enso_archive_settings_v1');
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<UserSettings>;
          if (typeof parsed.region === 'string' && parsed.region.trim()) {
            existing.region = parsed.region.trim();
          }
          if (
            parsed.coords &&
            typeof parsed.coords.lat === 'number' &&
            Number.isFinite(parsed.coords.lat) &&
            typeof parsed.coords.lng === 'number' &&
            Number.isFinite(parsed.coords.lng)
          ) {
            existing.coords = { lat: parsed.coords.lat, lng: parsed.coords.lng };
          }
        }
      } catch {
        // Ignore storage read errors cleanly
      }
    }
    let resolved: UserSettings | null = existing;
    if (!resolved && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        resolved = {
          country: 'Australia',
          city: 'Sydney',
          language: 'English',
          aiPromptsEnabled: true,
        };
      }
    }
    setSettings(resolved);
    setIsSetupOpen(resolved === null);
    setSavedServiceIds(loadSavedServiceIds());
  }, []);

  const effectiveSettings = settings ?? DEFAULT_SETTINGS;

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    async function fetchUpdates() {
      setUpdatesLoading(true);
      try {
        const query =
          effectiveSettings.country && effectiveSettings.country !== 'Global'
            ? `?country=${encodeURIComponent(effectiveSettings.country)}`
            : '';
        const res = await fetch(`/api/updates${query}`, { signal: controller.signal });
        if (!res.ok) throw new Error('Failed to load updates');
        const data = (await res.json()) as { items?: UpdateItem[] };
        if (!cancelled && Array.isArray(data.items)) {
          setUpdates(data.items);
        }
      } catch {
        // Keep current updates cleanly if offline or aborted during location switch
      } finally {
        if (!cancelled) {
          setUpdatesLoading(false);
        }
      }
    }
    fetchUpdates();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [effectiveSettings.country]);

  useEffect(() => {
    if (!effectiveSettings.country || effectiveSettings.country === 'Global') {
      setForecast(null);
      setForecastLoading(false);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    async function fetchForecast() {
      setForecastLoading(true);
      try {
        const params = new URLSearchParams({
          country: effectiveSettings.country,
        });
        if (effectiveSettings.city.trim()) {
          params.set('city', effectiveSettings.city.trim());
        }
        const res = await fetch(`/api/forecast?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = res.ok
          ? ((await res.json()) as { forecast?: LocalForecast | null })
          : { forecast: null };
        let resolvedForecast = data.forecast ?? null;
        if (!resolvedForecast && !controller.signal.aborted) {
          resolvedForecast = await fetchClientForecast(
            effectiveSettings.country,
            effectiveSettings.city,
            controller.signal,
          );
        }
        if (!cancelled) {
          setForecast(resolvedForecast);
        }
      } catch {
        // Ignore aborts during location switch
      } finally {
        if (!cancelled) {
          setForecastLoading(false);
        }
      }
    }
    fetchForecast();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [effectiveSettings.country, effectiveSettings.city]);

  const translateBanner = useMemo(
    () => getTranslateBannerCopy(effectiveSettings.language),
    [effectiveSettings.language],
  );

  const locale = useMemo(
    () => getLanguageLocale(effectiveSettings.language),
    [effectiveSettings.language],
  );

  const ui = useMemo(() => getUiStrings(settings?.language), [settings?.language]);

  const savedServices = useMemo(() => {
    return savedServiceIds
      .map(
        (id) =>
          RELIEF_SERVICES.find((service) => service.id === id) ?? findBaselineServiceById(id),
      )
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
  }, [savedServiceIds]);

  const orderedUpdates = useMemo(() => {
    const city = effectiveSettings.city.trim().toLowerCase();
    if (!city || updates.length === 0) return updates;
    const cityMatches: UpdateItem[] = [];
    const rest: UpdateItem[] = [];
    for (const item of updates) {
      const text = `${item.title} ${item.summary}`.toLowerCase();
      if (item.scope === 'local' && text.includes(city)) {
        cityMatches.push(item);
      } else {
        rest.push(item);
      }
    }
    return cityMatches.length > 0 ? [...cityMatches, ...rest] : updates;
  }, [updates, effectiveSettings.city]);

  function handleSaveSettings(nextSettings: UserSettings) {
    setSettings(nextSettings);
    saveUserSettings(nextSettings);
    setIsSetupOpen(false);
  }

  function handleToggleAiPrompts() {
    const next: UserSettings = {
      ...effectiveSettings,
      aiPromptsEnabled: !effectiveSettings.aiPromptsEnabled,
    };
    setSettings(next);
    saveUserSettings(next);
  }

  function handleToggleSaveService(serviceId: string) {
    setSavedServiceIds((prev) => {
      const next = prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId];
      saveServiceIds(next);
      return next;
    });
  }

  function handleRemoveSavedService(serviceId: string) {
    setSavedServiceIds((prev) => {
      const next = prev.filter((id) => id !== serviceId);
      saveServiceIds(next);
      return next;
    });
  }

  function handleClearSavedServices() {
    setSavedServiceIds([]);
    saveServiceIds([]);
  }

  function handleHeroSearchSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchInput.trim();
    setSubmittedSearch(trimmed);
    setSearchTriggerCount((c) => c + 1);
  }

  function handleClearSearch() {
    setSearchInput('');
    setSubmittedSearch('');
  }

  function handleSelectNav(section: ActiveNavSection) {
    setActiveNav(section);
    if (section === 'relief' && reliefStage !== 'categories') {
      setSearchInput('');
      setSubmittedSearch('');
      setReliefStage('categories');
      setReliefResetCount((c) => c + 1);
    }
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  function handleSelectUpdate(item: UpdateItem) {
    setReaderContent({ kind: 'update', item });
  }

  return (
    <div dir={locale.dir} className="min-h-screen w-full bg-[#FFFFFF] text-[#1D2433] flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-[12px] focus:start-[12px] focus:z-50 focus:px-[16px] focus:py-[10px] focus:rounded-full focus:bg-[#1565D8] focus:text-[#FFFFFF] focus:text-[14px] focus:font-semibold focus:shadow-lg">Skip to main content</a>
      <Header
        settings={settings}
        activeNav={activeNav}
        savedCount={savedServices.length}
        onSelectNav={handleSelectNav}
        onOpenMyList={() => setIsMyListOpen(true)}
        onOpenSetup={() => setIsSetupOpen(true)}
      />

      {translateBanner && dismissedTranslateLang !== effectiveSettings.language && (
        <div className="w-full bg-[#EEF5FF]">
          <div
            lang={translateBanner.lang}
            dir={translateBanner.dir}
            className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] py-[10px] flex flex-wrap items-center justify-between gap-[10px]"
          >
            <p className="text-[14px] leading-[1.5] text-[#1D2433]">
              {translateBanner.message}
            </p>
            <div className="flex items-center gap-[8px] shrink-0">
              <a
                href={translateBanner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[6px] h-[34px] px-[14px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[13px] font-semibold no-underline whitespace-nowrap transition-colors"
              >
                <span>{translateBanner.buttonLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                aria-label="Dismiss translate banner"
                onClick={() => setDismissedTranslateLang(effectiveSettings.language)}
                className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[16px] leading-none text-[#4A5568] hover:bg-[#D2E3FC] hover:text-[#1D2433] cursor-pointer transition-colors"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      {activeNav === 'about' ? (
        <main id="main-content" tabIndex={-1} className="flex-1 w-full bg-[#FFFFFF]">
          <Suspense fallback={<div className="max-w-[1080px] mx-auto px-[24px] py-[48px]" />}>
            <AboutView
              aiPromptsEnabled={Boolean(effectiveSettings.aiPromptsEnabled)}
              onToggleAiPrompts={handleToggleAiPrompts}
              onReturnToRelief={() => handleSelectNav('relief')}
            />
          </Suspense>
        </main>
      ) : activeNav === 'weather' ? (
        <main id="main-content" tabIndex={-1} className="flex-1 w-full bg-[#FFFFFF]">
          <Suspense fallback={<div className="max-w-[1080px] mx-auto px-[24px] py-[48px]" />}>
            <WeatherView
              country={effectiveSettings.country}
              city={effectiveSettings.city}
              language={effectiveSettings.language}
              forecast={forecast}
              forecastLoading={forecastLoading}
              updates={orderedUpdates}
              updatesLoading={updatesLoading}
              onOpenSetup={() => setIsSetupOpen(true)}
              onSelectUpdate={handleSelectUpdate}
            />
          </Suspense>
        </main>
      ) : activeNav === 'enso-guide' ? (
        <main id="main-content" tabIndex={-1} className="flex-1 w-full bg-[#FFFFFF]">
          <Suspense fallback={<div className="max-w-[1080px] mx-auto px-[24px] py-[48px]" />}>
            <EnsoGuideView country={effectiveSettings.country} />
          </Suspense>
        </main>
      ) : (
        <main id="main-content" tabIndex={-1} className="flex-1 w-full">
          {/* Bright, welcoming Google-style search hero aligned to the same 1080px page rails */}
          <section
            aria-labelledby="relief-heading"
            className="w-full bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] pt-[24px] sm:pt-[48px] pb-[20px] sm:pb-[28px]"
          >
            <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] text-center">
              <h1
                id="relief-heading"
                className="font-heading text-[26px] sm:text-[40px] font-extrabold leading-[1.18] sm:leading-[1.15] tracking-[-0.025em] text-[#1D2433]"
              >
                {ui['hero.title']}
              </h1>
              <p dir="ltr" className="mt-[8px] sm:mt-[10px] max-w-[680px] mx-auto text-[15px] sm:text-[16px] leading-[1.55] sm:leading-[1.6] text-[#4A5568]">
                Built in response to the 2026–27 El Niño, one of the strongest events on record. Putting as many local resources as possible in one place for floods, drought, heat, storms, and everyday support.
              </p>

              <form
                onSubmit={handleHeroSearchSubmit}
                className="mt-[18px] sm:mt-[24px] w-full bg-[#FFFFFF] rounded-full p-[5px] sm:p-[6px] ps-[16px] sm:ps-[22px] flex items-center gap-[8px] shadow-[0_8px_28px_rgba(21,101,216,0.12)] ring-1 ring-[#D7E3F8] focus-within:ring-2 focus-within:ring-[#1565D8] transition-shadow"
                role="search"
              >
                <label htmlFor="relief-search-input" className="sr-only">
                  Search severe weather relief services
                </label>
                <div className="relative flex-1 flex items-center min-w-0">
                  <input
                    id="relief-search-input"
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder={ui['hero.searchPlaceholder']}
                    className="w-full h-[42px] sm:h-[46px] pe-[38px] bg-transparent border-0 text-[14px] sm:text-[15px] leading-[1.5] text-[#1D2433] placeholder:text-[#5C667A] text-start focus:outline-none"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      aria-label="Clear search query"
                      onClick={() => {
                        handleClearSearch();
                        if (submittedSearch) {
                          setSearchTriggerCount((c) => c + 1);
                        }
                      }}
                      className="absolute end-[2px] w-[34px] h-[34px] rounded-full flex items-center justify-center text-[18px] leading-none text-[#4A5568] hover:bg-[#F1F5FB] hover:text-[#1D2433] cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="h-[42px] sm:h-[46px] px-[18px] sm:px-[26px] bg-[#1565D8] text-[#FFFFFF] rounded-full text-[14px] sm:text-[15px] font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#1152B3] transition-colors"
                >
                  {ui['hero.searchButton']}
                </button>
              </form>
            </div>
          </section>

          {/* Open full-width Relief Finder aligned to the same 1080px rails */}
          <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] pb-[28px] sm:pb-[40px]">
            <ReliefColumn
              settings={effectiveSettings}
              savedServiceIds={savedServiceIds}
              submittedSearch={submittedSearch}
              searchTriggerCount={searchTriggerCount}
              resetTrigger={reliefResetCount}
              onStageChange={setReliefStage}
              onClearSearch={handleClearSearch}
              onToggleSave={handleToggleSaveService}
            />
          </div>

          {/* Compact 2-card strip on Home linking cleanly to Weather and ENSO Guide */}
          {reliefStage === 'categories' && (
            <section
              aria-label="Local weather and El Niño guide"
              className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] pb-[40px] sm:pb-[56px]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] sm:gap-[16px]">
                <button
                  type="button"
                  onClick={() => handleSelectNav('weather')}
                  className="w-full text-start rounded-[24px] bg-[#EEF5FF] hover:bg-[#E2EEFF] p-[18px] sm:p-[24px] flex items-center justify-between gap-[14px] sm:gap-[16px] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-[14px] min-w-0">
                    {forecast && (
                      <span className="w-[44px] h-[44px] sm:w-[46px] sm:h-[46px] rounded-[14px] bg-[#FFFFFF] flex items-center justify-center shrink-0">
                        <WeatherGlyph kind={forecast.current.iconKind} size={26} />
                      </span>
                    )}
                    <div className="space-y-[4px] min-w-0">
                      <span className="block font-heading text-[16px] sm:text-[18px] font-bold leading-[1.3] text-[#174EA6]">
                        {forecast
                          ? `${forecast.current.tempC}°C, ${forecast.current.condition}`
                          : 'Local weather'}
                      </span>
                      <p className="text-[14px] sm:text-[15px] leading-[1.55] text-[#334155]">
                        {forecast
                          ? `See the 7-day forecast and alerts for ${forecast.locationLabel}`
                          : 'Check your 7-day local forecast and weather alerts'}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-full bg-[#FFFFFF] text-[16px] text-[#174EA6] shrink-0 rtl:rotate-180"
                  >
                    →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectNav('enso-guide')}
                  className="w-full text-start rounded-[24px] bg-[#FFF1E5] hover:bg-[#FFE5D0] p-[18px] sm:p-[24px] flex items-center justify-between gap-[14px] sm:gap-[16px] transition-colors cursor-pointer"
                >
                  <div className="space-y-[4px] min-w-0">
                    <span className="block font-heading text-[16px] sm:text-[18px] font-bold leading-[1.3] text-[#9A3C00]">
                      Understand El Niño and La Niña
                    </span>
                    <p className="text-[14px] sm:text-[15px] leading-[1.55] text-[#4A3B32]">
                      See how the 2026–27 El Niño affects local floods, heat, and drought
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-full bg-[#FFFFFF] text-[16px] text-[#9A3C00] shrink-0 rtl:rotate-180"
                  >
                    →
                  </span>
                </button>
              </div>
            </section>
          )}
        </main>
      )}

      <SetupModal
        isOpen={isSetupOpen}
        initialSettings={settings}
        canClose={settings !== null}
        onSave={handleSaveSettings}
        onClose={() => setIsSetupOpen(false)}
      />

      <Suspense fallback={null}>
        <MyListDrawer
          isOpen={isMyListOpen}
          savedServices={savedServices}
          settings={effectiveSettings}
          onClose={() => setIsMyListOpen(false)}
          onRemoveService={handleRemoveSavedService}
          onClearAll={handleClearSavedServices}
        />

        <ReaderDrawer
          content={readerContent}
          settings={effectiveSettings}
          onClose={() => setReaderContent(null)}
          onSwitchTopic={(topic) => setReaderContent({ kind: 'enso', topic })}
        />
      </Suspense>
    </div>
  );
}
