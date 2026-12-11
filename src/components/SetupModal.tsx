import { useEffect, useMemo, useRef, useState } from 'react';
import { CITIES_BY_COUNTRY, filterCountryOptions } from '../data/countries';
import { LANGUAGES } from '../data/languages';
import type { GeoCoords, UserSettings } from '../types';
import {
  detectBrowserLanguage,
  detectBrowserLocation,
  type DetectedLocation,
} from '../utils/locale';
import { normalisePlace } from '../utils/routing';
import { useDialogFocus } from '../utils/useDialogFocus';

interface OpenMeteoGeoResult {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
}

interface SetupModalProps {
  isOpen: boolean;
  initialSettings: UserSettings | null;
  canClose: boolean;
  onSave: (settings: UserSettings) => void;
  onClose: () => void;
}

type SetupStep = 1 | 2 | 3 | 4;

export function SetupModal({
  isOpen,
  initialSettings,
  canClose,
  onSave,
  onClose,
}: SetupModalProps) {
  const [step, setStep] = useState<SetupStep>(1);
  const [countrySearch, setCountrySearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(initialSettings?.country ?? '');
  const [cityInput, setCityInput] = useState(initialSettings?.city ?? '');
  const [selectedRegion, setSelectedRegion] = useState<string | undefined>(initialSettings?.region);
  const [selectedCoords, setSelectedCoords] = useState<GeoCoords | undefined>(
    initialSettings?.coords,
  );
  const [geoResults, setGeoResults] = useState<OpenMeteoGeoResult[]>([]);
  const [isSearchingGeo, setIsSearchingGeo] = useState(false);
  const [languageSearch, setLanguageSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState(initialSettings?.language ?? 'English');
  const [detectedLocation, setDetectedLocation] = useState<DetectedLocation | null>(null);
  const [detectedLanguage, setDetectedLanguage] = useState('English');
  const panelRef = useRef<HTMLDivElement>(null);

  useDialogFocus(isOpen, panelRef, 'input, button');

  useEffect(() => {
    if (isOpen) {
      const autoLang = detectBrowserLanguage();
      const autoLoc = detectBrowserLocation();
      setDetectedLanguage(autoLang);
      setDetectedLocation(autoLoc);
      setStep(1);
      setCountrySearch('');
      setSelectedCountry(initialSettings?.country ?? '');
      setCityInput(initialSettings?.city ?? '');
      setSelectedRegion(initialSettings?.region);
      setSelectedCoords(initialSettings?.coords);
      setGeoResults([]);
      setIsSearchingGeo(false);
      setLanguageSearch('');
      setSelectedLanguage(initialSettings?.language ?? autoLang);
    }
  }, [isOpen, initialSettings]);

  useEffect(() => {
    const query = cityInput.trim();
    if (!isOpen || step !== 2 || !selectedCountry || selectedCountry === 'Global' || query.length < 2) {
      setGeoResults([]);
      setIsSearchingGeo(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsSearchingGeo(true);
      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error('Geocoding lookup failed');
        }
        const data = (await res.json()) as { results?: OpenMeteoGeoResult[] };
        const normCountry = normalisePlace(selectedCountry);
        const baseCountry = normCountry.split(',')[0].trim();
        const filtered = (data.results ?? []).filter((item) => {
          if (!item.country) return false;
          const normItem = normalisePlace(item.country);
          return normItem === normCountry || normItem === baseCountry;
        });
        if (!controller.signal.aborted) {
          setGeoResults(filtered);
        }
      } catch {
        if (!controller.signal.aborted) {
          setGeoResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearchingGeo(false);
        }
      }
    }, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [isOpen, step, selectedCountry, cityInput]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && canClose) {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, canClose, onClose]);

  const filteredCountries = useMemo(() => filterCountryOptions(countrySearch), [countrySearch]);

  const filteredCities = useMemo(() => {
    const suggestions = CITIES_BY_COUNTRY[selectedCountry] ?? [];
    const q = cityInput.trim().toLowerCase();
    if (!q) return suggestions;
    return suggestions.filter(
      (c) => c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q),
    );
  }, [selectedCountry, cityInput]);

  const filteredLanguages = useMemo(() => {
    const q = languageSearch.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter((lang) => lang.toLowerCase().includes(q));
  }, [languageSearch]);

  if (!isOpen) return null;

  function handleSelectCountry(country: string) {
    setSelectedCountry(country);
    if (country === 'Global') {
      setCityInput('');
      setSelectedRegion(undefined);
      setSelectedCoords(undefined);
      setGeoResults([]);
      setStep(3);
    } else {
      if (initialSettings?.country !== country) {
        setCityInput('');
        setSelectedRegion(undefined);
        setSelectedCoords(undefined);
        setGeoResults([]);
      }
      setStep(2);
    }
  }

  function handleCitySubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep(3);
  }

  function handleSelectLanguage(language: string) {
    setSelectedLanguage(language);
    setStep(4);
  }

  function handleSelectAiPreference(aiPromptsEnabled: boolean) {
    onSave({
      country: selectedCountry || 'Global',
      city: selectedCountry === 'Global' ? '' : cityInput.trim(),
      language: selectedLanguage || 'English',
      aiPromptsEnabled,
      ...(selectedCountry !== 'Global' && selectedRegion ? { region: selectedRegion } : {}),
      ...(selectedCountry !== 'Global' && selectedCoords ? { coords: selectedCoords } : {}),
    });
  }

  function handleUseDetected() {
    if (!detectedLocation) return;
    setSelectedCountry(detectedLocation.country);
    setCityInput(detectedLocation.city);
    setSelectedRegion(undefined);
    setSelectedCoords(undefined);
    setSelectedLanguage(detectedLanguage);
    setStep(4);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="setup-modal-title"
      className="fixed inset-0 z-50 bg-[#1D2433]/35 backdrop-blur-[2px] flex items-center justify-center p-[16px]"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="w-full max-w-[540px] bg-[#FFFFFF] rounded-[28px] shadow-[0_24px_60px_rgba(29,36,51,0.2)] p-[24px] sm:p-[32px] text-start"
      >
        <div className="flex items-start justify-between gap-[16px]">
          <h2
            id="setup-modal-title"
            className="font-heading text-[22px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#1D2433]"
          >
            Choose your place and language
          </h2>
          {canClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close location and language setup"
              className="w-[38px] h-[38px] rounded-full flex items-center justify-center bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[20px] leading-none text-[#4A5568] hover:text-[#1D2433] cursor-pointer shrink-0 transition-colors"
            >
              ×
            </button>
          )}
        </div>

        <p className="mt-[8px] text-[15px] leading-[1.5] text-[#4A5568]">
          Pick your country, city or town, and language so we can show local services, emergency numbers, and seasonal weather tips for your area.
        </p>

        {/* Step 1: Country picker */}
        {step === 1 && (
          <div className="mt-[22px] space-y-[12px]" data-testid="setup-step-1">
            {detectedLocation && (
              <div className="rounded-[18px] bg-[#EEF5FF] p-[14px] flex items-center justify-between gap-[12px]">
                <div className="min-w-0">
                  <span className="block text-[12px] font-medium text-[#174EA6]">
                    Detected from your device
                  </span>
                  <span className="block text-[15px] font-bold text-[#1D2433] truncate">
                    {detectedLocation.city
                      ? `${detectedLocation.city}, ${detectedLocation.country}`
                      : detectedLocation.country}{' '}
                    · {detectedLanguage}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleUseDetected}
                  className="h-[36px] px-[14px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Use this
                </button>
              </div>
            )}

            <label
              htmlFor="setup-country-search"
              className="block font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]"
            >
              Where are you?
            </label>

            <div className="relative flex items-center">
              <input
                id="setup-country-search"
                type="text"
                autoComplete="off"
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                placeholder="Type a country, capital, or Global"
                className="w-full h-[46px] ps-[16px] pe-[40px] bg-[#F4F7FC] focus:bg-[#FFFFFF] ring-1 ring-transparent focus:ring-2 focus:ring-[#1565D8] rounded-full text-[15px] text-[#1D2433] placeholder:text-[#5C667A] text-start focus:outline-none transition-colors"
              />
              {countrySearch && (
                <button
                  type="button"
                  aria-label="Clear country search"
                  onClick={() => setCountrySearch('')}
                  className="absolute end-[6px] w-[32px] h-[32px] rounded-full flex items-center justify-center text-[16px] leading-none text-[#4A5568] hover:bg-[#E8F0FE] hover:text-[#1D2433] cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>

            <ul
              aria-label="Countries"
              className="max-h-[264px] fast-scroll rounded-[20px] bg-[#F8FAFD] p-[6px] space-y-[4px] list-none m-0"
            >
              {filteredCountries.length === 0 ? (
                <li className="px-[16px] py-[14px] text-[14px] text-[#4A5568]">
                  No matching countries found.
                </li>
              ) : (
                filteredCountries.map((country) => {
                  const isCurrent = country === selectedCountry;
                  return (
                    <li key={country}>
                      <button
                        type="button"
                        onClick={() => handleSelectCountry(country)}
                        className={`scroll-row w-full text-start px-[16px] py-[12px] rounded-[14px] flex items-center justify-between gap-[12px] text-[15px] leading-[1.4] cursor-pointer transition-colors ${
                          isCurrent
                            ? 'bg-[#E8F0FE] text-[#174EA6] font-semibold'
                            : 'bg-transparent text-[#1D2433] font-normal hover:bg-[#FFFFFF]'
                        }`}
                      >
                        <span>{country}</span>
                        <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[#1565D8]">→</span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        )}

        {/* Step 2: Town, village, suburb, or city */}
        {step === 2 && (
          <form onSubmit={handleCitySubmit} className="mt-[22px] space-y-[14px]" data-testid="setup-step-2">
            <div className="flex items-center justify-between gap-[12px]">
              <label
                htmlFor="setup-city-input"
                className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]"
              >
                Town, village, suburb, or city (optional)
              </label>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-[6px] h-[34px] px-[12px] rounded-full bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>Back</span>
              </button>
            </div>

            <p className="text-[14px] leading-[1.5] text-[#4A5568]">
              Enter your town, village, suburb, or city in {selectedCountry} to see nearby council and state services first.
            </p>

            <div className="relative flex items-center">
              <input
                id="setup-city-input"
                type="text"
                autoComplete="off"
                value={cityInput}
                onChange={(e) => {
                  setCityInput(e.target.value);
                  setSelectedRegion(undefined);
                  setSelectedCoords(undefined);
                }}
                placeholder="Town, village, suburb, or city (e.g. Marrickville, Piura, Cebu, Labasa, Beira)"
                className="w-full h-[46px] ps-[16px] pe-[40px] bg-[#F4F7FC] focus:bg-[#FFFFFF] ring-1 ring-transparent focus:ring-2 focus:ring-[#1565D8] rounded-full text-[15px] text-[#1D2433] placeholder:text-[#5C667A] text-start focus:outline-none transition-colors"
              />
              {cityInput && (
                <button
                  type="button"
                  aria-label="Clear place"
                  onClick={() => {
                    setCityInput('');
                    setSelectedRegion(undefined);
                    setSelectedCoords(undefined);
                    setGeoResults([]);
                  }}
                  className="absolute end-[6px] w-[32px] h-[32px] rounded-full flex items-center justify-center text-[16px] leading-none text-[#4A5568] hover:bg-[#E8F0FE] hover:text-[#1D2433] cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>

            {isSearchingGeo && (
              <p className="text-[13px] text-[#4A5568]">Searching places...</p>
            )}

            {geoResults.length > 0 ? (
              <ul
                aria-label="Matching places"
                className="max-h-[180px] fast-scroll rounded-[20px] bg-[#F8FAFD] p-[6px] space-y-[4px] list-none m-0"
              >
                {geoResults.map((place) => (
                  <li key={place.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setCityInput(place.name);
                        setSelectedRegion(place.admin1);
                        setSelectedCoords({ lat: place.latitude, lng: place.longitude });
                        setStep(3);
                      }}
                      className="scroll-row w-full text-start px-[16px] py-[11px] rounded-[14px] flex items-center justify-between gap-[12px] text-[14px] leading-[1.4] bg-transparent hover:bg-[#FFFFFF] cursor-pointer transition-colors"
                    >
                      <span className="font-medium text-[#1D2433]">{place.name}</span>
                      <span className="text-[#4A5568]">{place.admin1 ?? place.country ?? ''}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              filteredCities.length > 0 && (
                <ul
                  aria-label="Suggested cities or towns"
                  className="max-h-[180px] fast-scroll rounded-[20px] bg-[#F8FAFD] p-[6px] space-y-[4px] list-none m-0"
                >
                  {filteredCities.map((city) => (
                    <li key={`${city.name}-${city.state}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setCityInput(city.name);
                          setSelectedRegion(city.state);
                          setSelectedCoords(city.coords);
                          setStep(3);
                        }}
                        className="scroll-row w-full text-start px-[16px] py-[11px] rounded-[14px] flex items-center justify-between gap-[12px] text-[14px] leading-[1.4] bg-transparent hover:bg-[#FFFFFF] cursor-pointer transition-colors"
                      >
                        <span className="font-medium text-[#1D2433]">{city.name}</span>
                        <span className="text-[#4A5568]">{city.state}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )
            )}

            <div className="flex items-center justify-between gap-[16px] pt-[6px]">
              <button
                type="submit"
                className="h-[44px] px-[26px] bg-[#1565D8] text-[#FFFFFF] rounded-full text-[15px] font-semibold cursor-pointer hover:bg-[#1152B3] transition-colors"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={() => {
                  setCityInput('');
                  setSelectedRegion(undefined);
                  setSelectedCoords(undefined);
                  setStep(3);
                }}
                className="h-[44px] px-[18px] rounded-full bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
              >
                Skip
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Language picker */}
        {step === 3 && (
          <div className="mt-[22px] space-y-[12px]" data-testid="setup-step-3">
            <div className="flex items-center justify-between gap-[12px]">
              <label
                htmlFor="setup-language-search"
                className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]"
              >
                Language
              </label>
              <button
                type="button"
                onClick={() => setStep(selectedCountry === 'Global' ? 1 : 2)}
                className="inline-flex items-center gap-[6px] h-[34px] px-[12px] rounded-full bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>Back</span>
              </button>
            </div>

            <div className="relative flex items-center">
              <input
                id="setup-language-search"
                type="text"
                autoComplete="off"
                value={languageSearch}
                onChange={(e) => setLanguageSearch(e.target.value)}
                placeholder="Type to filter languages"
                className="w-full h-[46px] ps-[16px] pe-[40px] bg-[#F4F7FC] focus:bg-[#FFFFFF] ring-1 ring-transparent focus:ring-2 focus:ring-[#1565D8] rounded-full text-[15px] text-[#1D2433] placeholder:text-[#5C667A] text-start focus:outline-none transition-colors"
              />
              {languageSearch && (
                <button
                  type="button"
                  aria-label="Clear language search"
                  onClick={() => setLanguageSearch('')}
                  className="absolute end-[6px] w-[32px] h-[32px] rounded-full flex items-center justify-center text-[16px] leading-none text-[#4A5568] hover:bg-[#E8F0FE] hover:text-[#1D2433] cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>

            <ul
              aria-label="Languages"
              className="max-h-[264px] fast-scroll rounded-[20px] bg-[#F8FAFD] p-[6px] space-y-[4px] list-none m-0"
            >
              {filteredLanguages.length === 0 ? (
                <li className="px-[16px] py-[14px] text-[14px] text-[#4A5568]">
                  No matching languages found.
                </li>
              ) : (
                filteredLanguages.map((language) => {
                  const isCurrent = language === selectedLanguage;
                  return (
                    <li key={language}>
                      <button
                        type="button"
                        onClick={() => handleSelectLanguage(language)}
                        className={`scroll-row w-full text-start px-[16px] py-[12px] rounded-[14px] flex items-center justify-between gap-[12px] text-[15px] leading-[1.4] cursor-pointer transition-colors ${
                          isCurrent
                            ? 'bg-[#E8F0FE] text-[#174EA6] font-semibold'
                            : 'bg-transparent text-[#1D2433] font-normal hover:bg-[#FFFFFF]'
                        }`}
                      >
                        <span>{language}</span>
                        <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[#1565D8]">→</span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        )}

        {/* Step 4: Optional copyable AI planning prompts */}
        {step === 4 && (
          <div className="mt-[22px] space-y-[16px]" data-testid="setup-step-4">
            <div className="flex items-center justify-between gap-[12px]">
              <h3 className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]">
                Optional AI action-plan prompts
              </h3>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-[6px] h-[34px] px-[12px] rounded-full bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>Back</span>
              </button>
            </div>

            <div className="bg-[#F7FAFF] rounded-[18px] p-[16px] space-y-[8px] text-[14px] leading-[1.55] text-[#4A5568]">
              <p className="text-[#1D2433] font-medium">
                We understand the environmental and privacy impacts of AI, so we do not run or bury AI inside this site.
              </p>
              <p>
                If you have internet access during an emergency and already use an AI assistant, this optional button lets you copy full service details and local emergency numbers into one structured prompt to help plan safe travel, organise contacts, and work through short-term goals step by step in {selectedLanguage}.
              </p>
            </div>

            <div className="space-y-[10px]">
              <button
                type="button"
                onClick={() => handleSelectAiPreference(true)}
                data-testid="setup-ai-enable"
                className={`w-full text-start p-[18px] rounded-[18px] transition-colors cursor-pointer space-y-[4px] ${
                  initialSettings?.aiPromptsEnabled === true
                    ? 'bg-[#E8F0FE] ring-2 ring-[#1565D8]'
                    : 'bg-[#EEF4FF] hover:bg-[#E2ECFF]'
                }`}
              >
                <div className="flex items-center justify-between gap-[12px]">
                  <span className="font-heading text-[15px] font-bold text-[#174EA6]">
                    Yes, show copyable AI prompts
                  </span>
                  <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[#1565D8]">→</span>
                </div>
                <p className="text-[13px] leading-[1.5] text-[#4A5568]">
                  Adds an optional Copy AI prompt button for services, updates, and My List so you can paste full details into your own AI tool.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectAiPreference(false)}
                data-testid="setup-ai-disable"
                className={`w-full text-start p-[18px] rounded-[18px] transition-colors cursor-pointer space-y-[4px] ${
                  initialSettings?.aiPromptsEnabled === false
                    ? 'bg-[#E8F0FE] ring-2 ring-[#1565D8]'
                    : 'bg-[#F4F7FC] hover:bg-[#EAEFF8]'
                }`}
              >
                <div className="flex items-center justify-between gap-[12px]">
                  <span className="font-heading text-[15px] font-bold text-[#1D2433]">
                    No thanks, keep it standard
                  </span>
                  <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[#4A5568]">→</span>
                </div>
                <p className="text-[13px] leading-[1.5] text-[#4A5568]">
                  Keeps the site completely free of AI buttons. You can still copy and share full service details and links anytime.
                </p>
              </button>
            </div>

            <p className="text-[12px] leading-[1.5] text-[#5C667A]">
              You can change this choice anytime from your location button in the top bar or on the About page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
