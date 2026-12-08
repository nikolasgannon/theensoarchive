import { useEffect, useMemo, useState } from 'react';
import { CITIES_BY_COUNTRY, COUNTRY_OPTIONS } from '../data/countries';
import { LANGUAGES } from '../data/languages';
import type { UserSettings } from '../types';

interface SetupModalProps {
  isOpen: boolean;
  initialSettings: UserSettings | null;
  canClose: boolean;
  onSave: (settings: UserSettings) => void;
  onClose: () => void;
}

type SetupStep = 1 | 2 | 3;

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
  const [languageSearch, setLanguageSearch] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setCountrySearch('');
      setSelectedCountry(initialSettings?.country ?? '');
      setCityInput(initialSettings?.city ?? '');
      setLanguageSearch('');
    }
  }, [isOpen, initialSettings]);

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

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return COUNTRY_OPTIONS;
    return COUNTRY_OPTIONS.filter((c) => c.toLowerCase().includes(q));
  }, [countrySearch]);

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
      setStep(3);
    } else {
      if (initialSettings?.country !== country) {
        setCityInput('');
      }
      setStep(2);
    }
  }

  function handleCitySubmit(event: React.FormEvent) {
    event.preventDefault();
    setStep(3);
  }

  function handleSelectLanguage(language: string) {
    onSave({
      country: selectedCountry || 'Global',
      city: selectedCountry === 'Global' ? '' : cityInput.trim(),
      language,
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="setup-modal-title"
      className="fixed inset-0 z-50 bg-[#111315]/40 flex items-center justify-center p-[16px]"
    >
      <div className="w-full max-w-[540px] bg-[#FFFFFF] border border-[#DFE2E6] border-t-4 border-t-[#113619] rounded-[12px] shadow-[0_16px_40px_rgba(17,19,21,0.16)] p-[24px] sm:p-[32px] text-start">
        <div className="flex items-start justify-between gap-[16px]">
          <h2
            id="setup-modal-title"
            className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315]"
          >
            Set your location and language
          </h2>
          {canClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close location and language setup"
              className="w-[32px] h-[32px] rounded-[8px] flex items-center justify-center bg-transparent hover:bg-[#F4F5F7] text-[18px] leading-none text-[#4B5056] hover:text-[#111315] cursor-pointer shrink-0"
            >
              ×
            </button>
          )}
        </div>

        <p className="mt-[12px] text-[14px] font-normal leading-[1.5] text-[#4B5056]">
          Choose your country, city or town, and language independently to localise local, state, and national relief services, emergency numbers, and ENSO climate guidance.
        </p>

        {/* STEP 1: Where are you? (249 countries + Global) */}
        {step === 1 && (
          <div className="mt-[20px] space-y-[12px]" data-testid="setup-step-1">
            <label
              htmlFor="setup-country-search"
              className="block font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111315]"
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
                placeholder="Type to filter countries or Global"
                className="w-full h-[42px] ps-[12px] pe-[36px] bg-[#FFFFFF] border border-[#DFE2E6] focus:border-[#113619] rounded-[8px] text-[14px] font-normal leading-[1.5] text-[#111315] placeholder:text-[#4B5056] text-start"
              />
              {countrySearch && (
                <button
                  type="button"
                  aria-label="Clear country search"
                  onClick={() => setCountrySearch('')}
                  className="absolute end-[4px] w-[30px] h-[30px] rounded-[6px] flex items-center justify-center text-[14px] leading-none text-[#4B5056] hover:text-[#111315] cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>

            <div
              role="list"
              aria-label="Countries"
              className="max-h-[264px] overflow-y-auto border border-[#DFE2E6] rounded-[10px] bg-[#FFFFFF]"
            >
              {filteredCountries.length === 0 ? (
                <div className="px-[16px] py-[12px] text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                  No matching countries found.
                </div>
              ) : (
                filteredCountries.map((country, index) => {
                  const isCurrent = country === selectedCountry;
                  return (
                    <button
                      key={country}
                      type="button"
                      onClick={() => handleSelectCountry(country)}
                      className={`w-full text-start px-[16px] py-[12px] flex items-center justify-between gap-[12px] text-[14px] leading-[1.5] cursor-pointer transition-colors ${
                        index > 0 ? 'border-t border-[#DFE2E6]' : ''
                      } ${
                        isCurrent
                          ? 'bg-[#F4F5F7] text-[#113619] font-semibold'
                          : 'bg-[#FFFFFF] text-[#111315] font-normal hover:bg-[#F4F5F7]'
                      }`}
                    >
                      <span>{country}</span>
                      <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[#4B5056]">›</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* STEP 2: City or town (optional) */}
        {step === 2 && (
          <form onSubmit={handleCitySubmit} className="mt-[20px] space-y-[16px]" data-testid="setup-step-2">
            <div className="flex items-center justify-between gap-[12px]">
              <label
                htmlFor="setup-city-input"
                className="font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111315]"
              >
                City or town (optional)
              </label>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
              >
                <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                <span>Back</span>
              </button>
            </div>

            <p className="text-[14px] font-normal leading-[1.5] text-[#4B5056]">
              Enter your city or town in {selectedCountry} to localise municipal and state relief services.
            </p>

            <div className="relative flex items-center">
              <input
                id="setup-city-input"
                type="text"
                autoComplete="off"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Enter your city or town"
                className="w-full h-[42px] ps-[12px] pe-[36px] bg-[#FFFFFF] border border-[#DFE2E6] focus:border-[#113619] rounded-[8px] text-[14px] font-normal leading-[1.5] text-[#111315] placeholder:text-[#4B5056] text-start"
              />
              {cityInput && (
                <button
                  type="button"
                  aria-label="Clear city or town"
                  onClick={() => setCityInput('')}
                  className="absolute end-[4px] w-[30px] h-[30px] rounded-[6px] flex items-center justify-center text-[14px] leading-none text-[#4B5056] hover:text-[#111315] cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>

            {filteredCities.length > 0 && (
              <div
                role="list"
                aria-label="Suggested cities or towns"
                className="max-h-[176px] overflow-y-auto border border-[#DFE2E6] rounded-[10px] bg-[#FFFFFF]"
              >
                {filteredCities.map((city, index) => (
                  <button
                    key={`${city.name}-${city.state}`}
                    type="button"
                    onClick={() => {
                      setCityInput(city.name);
                      setStep(3);
                    }}
                    className={`w-full text-start px-[16px] py-[10px] flex items-center justify-between gap-[12px] text-[14px] font-normal leading-[1.5] bg-[#FFFFFF] hover:bg-[#F4F5F7] cursor-pointer transition-colors ${
                      index > 0 ? 'border-t border-[#DFE2E6]' : ''
                    }`}
                  >
                    <span className="text-[#111315]">{city.name}</span>
                    <span className="text-[#4B5056]">{city.state}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between gap-[16px] pt-[4px]">
              <button
                type="submit"
                className="h-[42px] px-[24px] bg-[#113619] text-[#FFFFFF] rounded-[8px] text-[14px] font-semibold leading-[1.5] cursor-pointer hover:bg-[#1B4D25] transition-colors"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={() => {
                  setCityInput('');
                  setStep(3);
                }}
                className="text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
              >
                Skip
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Language (all 50 languages, independent of country) */}
        {step === 3 && (
          <div className="mt-[20px] space-y-[12px]" data-testid="setup-step-3">
            <div className="flex items-center justify-between gap-[12px]">
              <label
                htmlFor="setup-language-search"
                className="font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111315]"
              >
                Language
              </label>
              <button
                type="button"
                onClick={() => setStep(selectedCountry === 'Global' ? 1 : 2)}
                className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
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
                className="w-full h-[42px] ps-[12px] pe-[36px] bg-[#FFFFFF] border border-[#DFE2E6] focus:border-[#113619] rounded-[8px] text-[14px] font-normal leading-[1.5] text-[#111315] placeholder:text-[#4B5056] text-start"
              />
              {languageSearch && (
                <button
                  type="button"
                  aria-label="Clear language search"
                  onClick={() => setLanguageSearch('')}
                  className="absolute end-[4px] w-[30px] h-[30px] rounded-[6px] flex items-center justify-center text-[14px] leading-none text-[#4B5056] hover:text-[#111315] cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>

            <div
              role="list"
              aria-label="Languages"
              className="max-h-[264px] overflow-y-auto border border-[#DFE2E6] rounded-[10px] bg-[#FFFFFF]"
            >
              {filteredLanguages.length === 0 ? (
                <div className="px-[16px] py-[12px] text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                  No matching languages found.
                </div>
              ) : (
                filteredLanguages.map((language, index) => {
                  const isCurrent = language === initialSettings?.language;
                  return (
                    <button
                      key={language}
                      type="button"
                      onClick={() => handleSelectLanguage(language)}
                      className={`w-full text-start px-[16px] py-[12px] flex items-center justify-between gap-[12px] text-[14px] leading-[1.5] cursor-pointer transition-colors ${
                        index > 0 ? 'border-t border-[#DFE2E6]' : ''
                      } ${
                        isCurrent
                          ? 'bg-[#F4F5F7] text-[#113619] font-semibold'
                          : 'bg-[#FFFFFF] text-[#111315] font-normal hover:bg-[#F4F5F7]'
                      }`}
                    >
                      <span>{language}</span>
                      <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[#4B5056]">›</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
