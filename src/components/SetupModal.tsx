import { useEffect, useMemo, useState } from 'react';
import { CITIES_BY_COUNTRY, filterCountryOptions } from '../data/countries';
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
      setStep(3);
    } else {
      if (initialSettings?.country !== country) {
        setCityInput('');
      }
      setStep(2);
    }
  }

  function handleCitySubmit(event: React.SyntheticEvent<HTMLFormElement>) {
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
      className="fixed inset-0 z-50 bg-[#1D2433]/35 backdrop-blur-[2px] flex items-center justify-center p-[16px]"
    >
      <div className="w-full max-w-[540px] bg-[#FFFFFF] rounded-[28px] shadow-[0_24px_60px_rgba(29,36,51,0.2)] p-[24px] sm:p-[32px] text-start">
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

            <div
              role="list"
              aria-label="Countries"
              className="max-h-[264px] fast-scroll rounded-[20px] bg-[#F8FAFD] p-[6px] space-y-[4px]"
            >
              {filteredCountries.length === 0 ? (
                <div className="px-[16px] py-[14px] text-[14px] text-[#4A5568]">
                  No matching countries found.
                </div>
              ) : (
                filteredCountries.map((country) => {
                  const isCurrent = country === selectedCountry;
                  return (
                    <button
                      key={country}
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
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Step 2: City or town */}
        {step === 2 && (
          <form onSubmit={handleCitySubmit} className="mt-[22px] space-y-[14px]" data-testid="setup-step-2">
            <div className="flex items-center justify-between gap-[12px]">
              <label
                htmlFor="setup-city-input"
                className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]"
              >
                City or town (optional)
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
              Enter your city or town in {selectedCountry} to see nearby council and state services first.
            </p>

            <div className="relative flex items-center">
              <input
                id="setup-city-input"
                type="text"
                autoComplete="off"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Enter your city or town"
                className="w-full h-[46px] ps-[16px] pe-[40px] bg-[#F4F7FC] focus:bg-[#FFFFFF] ring-1 ring-transparent focus:ring-2 focus:ring-[#1565D8] rounded-full text-[15px] text-[#1D2433] placeholder:text-[#5C667A] text-start focus:outline-none transition-colors"
              />
              {cityInput && (
                <button
                  type="button"
                  aria-label="Clear city or town"
                  onClick={() => setCityInput('')}
                  className="absolute end-[6px] w-[32px] h-[32px] rounded-full flex items-center justify-center text-[16px] leading-none text-[#4A5568] hover:bg-[#E8F0FE] hover:text-[#1D2433] cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>

            {filteredCities.length > 0 && (
              <div
                role="list"
                aria-label="Suggested cities or towns"
                className="max-h-[180px] fast-scroll rounded-[20px] bg-[#F8FAFD] p-[6px] space-y-[4px]"
              >
                {filteredCities.map((city) => (
                  <button
                    key={`${city.name}-${city.state}`}
                    type="button"
                    onClick={() => {
                      setCityInput(city.name);
                      setStep(3);
                    }}
                    className="scroll-row w-full text-start px-[16px] py-[11px] rounded-[14px] flex items-center justify-between gap-[12px] text-[14px] leading-[1.4] bg-transparent hover:bg-[#FFFFFF] cursor-pointer transition-colors"
                  >
                    <span className="font-medium text-[#1D2433]">{city.name}</span>
                    <span className="text-[#4A5568]">{city.state}</span>
                  </button>
                ))}
              </div>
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

            <div
              role="list"
              aria-label="Languages"
              className="max-h-[264px] fast-scroll rounded-[20px] bg-[#F8FAFD] p-[6px] space-y-[4px]"
            >
              {filteredLanguages.length === 0 ? (
                <div className="px-[16px] py-[14px] text-[14px] text-[#4A5568]">
                  No matching languages found.
                </div>
              ) : (
                filteredLanguages.map((language) => {
                  const isCurrent = language === initialSettings?.language;
                  return (
                    <button
                      key={language}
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
