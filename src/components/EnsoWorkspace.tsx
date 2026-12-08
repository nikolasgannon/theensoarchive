import { useEffect, useMemo, useRef, useState } from 'react';
import { findBaselineServiceById } from '../data/baseline';
import { ENSO_TOPICS } from '../data/ensoGuide';
import { RELIEF_SERVICES } from '../data/services';
import type { EnsoTopic, UpdateItem, UserSettings } from '../types';
import { getLanguageLocale } from '../utils/locale';
import {
  loadSavedServiceIds,
  loadUserSettings,
  saveServiceIds,
  saveUserSettings,
} from '../utils/storage';
import { AboutView } from './AboutView';
import { EducationAndUpdatesColumn } from './EducationAndUpdatesColumn';
import { Header, type ActiveNavSection } from './Header';
import { MyListDrawer } from './MyListDrawer';
import { ReaderDrawer, type ReaderContent } from './ReaderDrawer';
import { ReliefColumn } from './ReliefColumn';
import { SetupModal } from './SetupModal';

const DEFAULT_SETTINGS: UserSettings = {
  country: 'Global',
  city: '',
  language: 'English',
};

export default function EnsoWorkspace() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [isSetupOpen, setIsSetupOpen] = useState<boolean>(false);
  const [savedServiceIds, setSavedServiceIds] = useState<string[]>([]);
  const [isMyListOpen, setIsMyListOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNavSection>('relief');
  const [readerContent, setReaderContent] = useState<ReaderContent>(null);
  const navLockUntilRef = useRef(0);

  const [updates, setUpdates] = useState<UpdateItem[]>([]);
  const [updatesLoading, setUpdatesLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [searchTriggerCount, setSearchTriggerCount] = useState(0);

  useEffect(() => {
    const existing = loadUserSettings();
    let resolved: UserSettings | null = existing;
    if (!resolved && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        resolved = { country: 'Australia', city: 'Sydney', language: 'English' };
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
    const { lang, dir } = getLanguageLocale(effectiveSettings.language);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [effectiveSettings.language]);

  useEffect(() => {
    if (activeNav === 'about' || typeof window === 'undefined') return;

    let rafId = 0;
    const syncActiveNavFromScroll = () => {
      rafId = 0;
      if (Date.now() < navLockUntilRef.current) return;

      const ensoEl = document.getElementById('enso-guide-section');
      const updatesEl = document.getElementById('updates-section');
      const activationLine = 190;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      let next: ActiveNavSection = 'relief';
      if (
        updatesEl &&
        (nearBottom || updatesEl.getBoundingClientRect().top <= activationLine)
      ) {
        next = 'updates';
      } else if (ensoEl && ensoEl.getBoundingClientRect().top <= activationLine) {
        next = 'enso-guide';
      }

      setActiveNav((prev) => (prev === 'about' || prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncActiveNavFromScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [activeNav === 'about']);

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
    const wasAbout = activeNav === 'about';
    navLockUntilRef.current = Date.now() + 700;
    setActiveNav(section);
    const scrollToTarget = () => {
      if (section === 'enso-guide') {
        const target = document.getElementById('enso-guide-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          setReaderContent({ kind: 'enso', topic: ENSO_TOPICS[0] });
        }
      } else if (section === 'updates') {
        const target = document.getElementById('updates-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else if (section === 'relief') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (wasAbout && (section === 'enso-guide' || section === 'updates')) {
      requestAnimationFrame(scrollToTarget);
    } else {
      scrollToTarget();
    }
  }

  function handleSelectTopic(topic: EnsoTopic) {
    setActiveNav('enso-guide');
    setReaderContent({ kind: 'enso', topic });
  }

  function handleSelectUpdate(item: UpdateItem) {
    setActiveNav('updates');
    setReaderContent({ kind: 'update', item });
  }

  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] text-[#1D2433] flex flex-col">
      <Header
        settings={settings}
        activeNav={activeNav}
        savedCount={savedServices.length}
        onSelectNav={handleSelectNav}
        onOpenMyList={() => setIsMyListOpen(true)}
        onOpenSetup={() => setIsSetupOpen(true)}
      />

      {activeNav === 'about' ? (
        <main className="flex-1 w-full bg-[#F8FAFD]">
          <AboutView onReturnToRelief={() => setActiveNav('relief')} />
        </main>
      ) : (
        <main className="flex-1 w-full">
          {/* Bright, welcoming Google-style search hero aligned to the same 1080px page rails */}
          <section
            aria-labelledby="relief-heading"
            className="w-full bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] pt-[36px] sm:pt-[48px] pb-[28px]"
          >
            <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] text-center">
              <h1
                id="relief-heading"
                className="font-heading text-[32px] sm:text-[42px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#1D2433]"
              >
                What do you need help with?
              </h1>
              <p className="mt-[10px] max-w-[680px] mx-auto text-[16px] leading-[1.55] text-[#4A5568]">
                Built in response to one of the strongest El Niño events on record heading into next year. Find local relief for floods, drought, heat, and storms.
              </p>

              <form
                onSubmit={handleHeroSearchSubmit}
                className="mt-[24px] w-full bg-[#FFFFFF] rounded-full p-[6px] ps-[22px] flex items-center gap-[8px] shadow-[0_8px_28px_rgba(21,101,216,0.12)] ring-1 ring-[#D7E3F8] focus-within:ring-2 focus-within:ring-[#1565D8] transition-shadow"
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
                    placeholder="Search food, shelter, grants, water, or support"
                    className="w-full h-[46px] pe-[38px] bg-transparent border-0 text-[15px] leading-[1.5] text-[#1D2433] placeholder:text-[#5C667A] text-start focus:outline-none"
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
                  className="h-[46px] px-[26px] bg-[#1565D8] text-[#FFFFFF] rounded-full text-[15px] font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#1152B3] transition-colors"
                >
                  Search
                </button>
              </form>
            </div>
          </section>

          {/* Open full-width Relief Finder aligned to the same 1080px rails */}
          <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] pb-[48px]">
            <ReliefColumn
              settings={effectiveSettings}
              savedServiceIds={savedServiceIds}
              submittedSearch={submittedSearch}
              searchTriggerCount={searchTriggerCount}
              onClearSearch={handleClearSearch}
              onToggleSave={handleToggleSaveService}
            />
          </div>

          {/* Open, sunny ENSO Guide and Weather Updates aligned to the same 1080px rails */}
          <div className="w-full bg-[#F7FAFF] py-[48px] sm:py-[56px]">
            <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px]">
              <EducationAndUpdatesColumn
                country={effectiveSettings.country}
                city={effectiveSettings.city}
                updates={orderedUpdates}
                updatesLoading={updatesLoading}
                onSelectTopic={handleSelectTopic}
                onSelectUpdate={handleSelectUpdate}
              />
            </div>
          </div>

          <footer className="w-full bg-[#FFFFFF] py-[28px]">
            <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px] text-[14px] leading-[1.55] text-[#4A5568] text-start">
              <p>
                Started by{' '}
                <a
                  href="https://www.nikolasgannon.com.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#174EA6] hover:underline underline-offset-4"
                >
                  Nikolas Gannon
                </a>{' '}
                in collaboration with National Geographic Young Explorer{' '}
                <a
                  href="https://thewildlifefocus.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#174EA6] hover:underline underline-offset-4"
                >
                  Erfan Firouzi
                </a>{' '}
                while planning an El Niño film project.
              </p>
              <div className="flex flex-wrap items-center gap-[12px] shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="font-semibold text-[#174EA6] hover:underline underline-offset-4 cursor-pointer"
                >
                  About
                </button>
              </div>
            </div>
          </footer>
        </main>
      )}

      <SetupModal
        isOpen={isSetupOpen}
        initialSettings={settings}
        canClose={settings !== null}
        onSave={handleSaveSettings}
        onClose={() => setIsSetupOpen(false)}
      />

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
    </div>
  );
}
