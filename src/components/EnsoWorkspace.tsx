import { useEffect, useMemo, useState } from 'react';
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
  const [settings, setSettings] = useState<UserSettings | null>(() => {
    const existing = loadUserSettings();
    if (existing) return existing;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return { country: 'Australia', city: 'Sydney', language: 'English' };
      }
    }
    return null;
  });

  const [isSetupOpen, setIsSetupOpen] = useState<boolean>(() => settings === null);
  const [savedServiceIds, setSavedServiceIds] = useState<string[]>(() => loadSavedServiceIds());
  const [isMyListOpen, setIsMyListOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNavSection>('relief');
  const [readerContent, setReaderContent] = useState<ReaderContent>(null);

  const [updates, setUpdates] = useState<UpdateItem[]>([]);
  const [updatesLoading, setUpdatesLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [searchTriggerCount, setSearchTriggerCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function fetchUpdates() {
      setUpdatesLoading(true);
      try {
        const res = await fetch('/api/updates');
        if (!res.ok) throw new Error('Failed to load updates');
        const data = (await res.json()) as { items?: UpdateItem[] };
        if (!cancelled && Array.isArray(data.items)) {
          setUpdates(data.items);
        }
      } catch {
        // Keep empty state cleanly if offline
      } finally {
        if (!cancelled) {
          setUpdatesLoading(false);
        }
      }
    }
    fetchUpdates();
    return () => {
      cancelled = true;
    };
  }, []);

  const effectiveSettings = settings ?? DEFAULT_SETTINGS;

  useEffect(() => {
    const { lang, dir } = getLanguageLocale(effectiveSettings.language);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [effectiveSettings.language]);

  const savedServices = useMemo(() => {
    return savedServiceIds
      .map(
        (id) =>
          RELIEF_SERVICES.find((service) => service.id === id) ?? findBaselineServiceById(id),
      )
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
  }, [savedServiceIds]);

  const orderedUpdates = useMemo(() => {
    const country = effectiveSettings.country;
    if (!country || country === 'Global' || updates.length === 0) return updates;
    const needle = country.toLowerCase();
    const matching: UpdateItem[] = [];
    const rest: UpdateItem[] = [];
    for (const item of updates) {
      const text = `${item.title} ${item.summary}`.toLowerCase();
      if (text.includes(needle)) {
        matching.push(item);
      } else {
        rest.push(item);
      }
    }
    return matching.length > 0 ? [...matching, ...rest] : updates;
  }, [updates, effectiveSettings.country]);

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
    <div className="min-h-screen lg:h-screen lg:overflow-hidden w-full bg-[#FFFFFF] text-[#111315] flex flex-col">
      <div className="shrink-0">
        <Header
          settings={settings}
          activeNav={activeNav}
          savedCount={savedServices.length}
          onSelectNav={handleSelectNav}
          onOpenMyList={() => setIsMyListOpen(true)}
          onOpenSetup={() => setIsSetupOpen(true)}
        />
      </div>

      {activeNav === 'about' ? (
        <div className="flex-1 min-h-0 fast-scroll">
          <AboutView onReturnToRelief={() => setActiveNav('relief')} />
        </div>
      ) : (
        <>
          <section
            aria-labelledby="relief-heading"
            className="shrink-0 w-full bg-[#113619] py-[20px] xl:py-[24px] px-[16px] lg:px-[32px]"
          >
            <div className="max-w-[780px]">
              <h1
                id="relief-heading"
                className="font-heading text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#FFFFFF] text-start"
              >
                What do you need help with?
              </h1>

              <form
                onSubmit={handleHeroSearchSubmit}
                className="mt-[14px] bg-[#FFFFFF] rounded-[10px] p-[5px] flex items-center gap-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.16)]"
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
                    placeholder="Search evacuation centres, grants, water, or counselling"
                    className="w-full h-[42px] ps-[14px] pe-[38px] bg-transparent border-0 rounded-[7px] text-[14px] leading-[1.5] text-[#111315] placeholder:text-[#5F666E] text-start focus:outline-none"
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
                      className="absolute end-[4px] w-[30px] h-[30px] rounded-[6px] flex items-center justify-center text-[14px] leading-none text-[#4B5056] hover:bg-[#F4F5F7] hover:text-[#111315] cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="h-[42px] px-[24px] bg-[#D95D39] text-[#FFFFFF] rounded-[7px] text-[14px] font-semibold leading-[1.5] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#C24F2E] transition-colors"
                >
                  Search
                </button>
              </form>
            </div>
          </section>

          <main className="w-full flex-1 min-h-0 lg:overflow-hidden grid grid-cols-1 lg:grid-cols-[62%_38%] items-stretch">
            <div className="min-w-0 min-h-0 lg:h-full bg-[#FFFFFF] lg:border-e lg:border-[#DFE2E6] flex flex-col">
              <ReliefColumn
                settings={effectiveSettings}
                savedServiceIds={savedServiceIds}
                submittedSearch={submittedSearch}
                searchTriggerCount={searchTriggerCount}
                onClearSearch={handleClearSearch}
                onToggleSave={handleToggleSaveService}
              />
            </div>

            <div className="min-w-0 min-h-0 lg:h-full bg-[#F4F5F7] border-t border-[#DFE2E6] lg:border-t-0 flex flex-col">
              <EducationAndUpdatesColumn
                updates={orderedUpdates}
                updatesLoading={updatesLoading}
                onSelectTopic={handleSelectTopic}
                onSelectUpdate={handleSelectUpdate}
              />
            </div>
          </main>
        </>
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
