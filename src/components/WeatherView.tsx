import { useMemo, useState } from 'react';
import type { LocalForecast, UpdateItem, WeatherIconKind } from '../types';
import { deriveMainWeatherImpact } from '../utils/forecast';
import { getLanguageLocale } from '../utils/locale';

interface WeatherViewProps {
  country: string;
  city?: string;
  language?: string;
  forecast: LocalForecast | null;
  forecastLoading: boolean;
  updates: UpdateItem[];
  updatesLoading: boolean;
  onOpenSetup: () => void;
  onSelectUpdate: (update: UpdateItem) => void;
}

type UpdateFilter = 'all' | 'alerts' | 'outlooks';
type UpdateVisualKind = 'fire' | 'water' | 'outlook';

export function WeatherGlyph({
  kind,
  size = 28,
}: {
  kind: WeatherIconKind;
  size?: number;
}) {
  if (kind === 'sun') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="5" fill="#F9AB00" />
        <path
          d="M12 2.5V4.5M12 19.5V21.5M4.5 12H2.5M21.5 12H19.5M5.3 5.3L6.7 6.7M17.3 17.3L18.7 18.7M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7"
          stroke="#E37400"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 'partly-cloudy') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="15.5" cy="8.5" r="3.8" fill="#F9AB00" />
        <path
          d="M7.5 18.5H16.5C18.4 18.5 20 17 20 15.1C20 13.3 18.6 11.9 16.8 11.8C16.1 9.5 14 7.8 11.5 7.8C8.6 7.8 6.2 10.1 6.1 13C4.6 13.4 3.5 14.7 3.5 16.2C3.5 17.5 5.2 18.5 7.5 18.5Z"
          fill="#4285F4"
          fillOpacity="0.22"
          stroke="#1A73E8"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  if (kind === 'fog') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 13H17.2C18.8 13 20 11.8 20 10.3C20 8.9 18.9 7.8 17.4 7.7C16.8 5.9 15 4.6 13 4.6C10.5 4.6 8.5 6.5 8.4 8.9C7.1 9.2 6.1 10.3 6.1 11.6C6.1 12.4 6.3 13 6.5 13Z"
          fill="#90A4AE"
          fillOpacity="0.4"
        />
        <path
          d="M4.5 16H19.5M6.5 19H17.5"
          stroke="#5C667A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 'rain' || kind === 'heavy-rain') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 15.2H16.8C18.6 15.2 20 13.8 20 12C20 10.3 18.7 9 17 8.9C16.3 6.7 14.3 5.2 11.9 5.2C9.1 5.2 6.8 7.4 6.7 10.1C5.2 10.5 4 11.7 4 13.2C4 14.3 5.3 15.2 7 15.2Z"
          fill="#1A73E8"
          fillOpacity="0.25"
          stroke="#1A73E8"
          strokeWidth="1.6"
        />
        <path
          d={kind === 'heavy-rain' ? 'M8 17.5L6.8 20.5M12 17.5L10.8 20.5M16 17.5L14.8 20.5' : 'M9 17.8L8 20.4M14.5 17.8L13.5 20.4'}
          stroke="#1565D8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 'storm') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 14.8H16.8C18.6 14.8 20 13.4 20 11.6C20 9.9 18.7 8.6 17 8.5C16.3 6.3 14.3 4.8 11.9 4.8C9.1 4.8 6.8 7 6.7 9.7C5.2 10.1 4 11.3 4 12.8C4 13.9 5.3 14.8 7 14.8Z"
          fill="#174EA6"
          fillOpacity="0.24"
          stroke="#174EA6"
          strokeWidth="1.6"
        />
        <path
          d="M12.8 15L10.2 18.5H12.7L11.3 21.5L14.8 17.3H12.3L12.8 15Z"
          fill="#E37400"
        />
      </svg>
    );
  }
  if (kind === 'snow') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 15H16.8C18.6 15 20 13.6 20 11.8C20 10.1 18.7 8.8 17 8.7C16.3 6.5 14.3 5 11.9 5C9.1 5 6.8 7.2 6.7 9.9C5.2 10.3 4 11.5 4 13C4 14.1 5.3 15 7 15Z"
          fill="#4285F4"
          fillOpacity="0.18"
          stroke="#1A73E8"
          strokeWidth="1.6"
        />
        <circle cx="9" cy="18.5" r="1.2" fill="#1A73E8" />
        <circle cx="12.5" cy="20" r="1.2" fill="#1A73E8" />
        <circle cx="15.8" cy="18.5" r="1.2" fill="#1A73E8" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17.5H16.8C18.6 17.5 20 16.1 20 14.3C20 12.6 18.7 11.3 17 11.2C16.3 9 14.3 7.5 11.9 7.5C9.1 7.5 6.8 9.7 6.7 12.4C5.2 12.8 4 14 4 15.5C4 16.6 5.3 17.5 7 17.5Z"
        fill="#64748B"
        fillOpacity="0.24"
        stroke="#4A5568"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function isLiveAlert(item: UpdateItem): boolean {
  return (
    item.source === 'GDACS' ||
    item.source === 'NASA EONET' ||
    item.source === 'UN OCHA ReliefWeb'
  );
}

function classifyUpdateKind(item: UpdateItem): UpdateVisualKind {
  if (!isLiveAlert(item)) {
    return 'outlook';
  }
  const text = `${item.title} ${item.summary}`.toLowerCase();
  if (
    text.includes('fire') ||
    text.includes('wildfire') ||
    text.includes('bushfire') ||
    text.includes('drought') ||
    text.includes('heat')
  ) {
    return 'fire';
  }
  return 'water';
}

function humaniseUpdateTitle(raw: string): string {
  const trimmed = raw.trim();
  const gdacsMatch = trimmed.match(
    /^(?:Green|Orange|Red)\s+(forest fire|wildfire|flood|drought|tropical cyclone|cyclone)\s+(?:notification|alert)\s+in\s+(.+)$/i,
  );
  if (gdacsMatch) {
    const hazard = gdacsMatch[1].toLowerCase();
    const place = gdacsMatch[2].trim();
    if (hazard === 'forest fire' || hazard === 'wildfire') {
      return `Fire update in ${place}`;
    }
    if (hazard === 'flood') {
      return `Flood update in ${place}`;
    }
    if (hazard === 'drought') {
      return `Dry conditions in ${place}`;
    }
    return `Storm update in ${place}`;
  }
  const gdacsCyclone = trimmed.match(
    /^(?:Green|Orange|Red)\s+(?:notification|alert)\s+for\s+tropical cyclone\s+([A-Z0-9-]+)\b/i,
  );
  if (gdacsCyclone) {
    return `Tropical cyclone update for ${gdacsCyclone[1]}`;
  }
  return trimmed;
}

function humaniseUpdateSummary(item: UpdateItem): string {
  const raw = item.summary.trim();
  const gdacsDateRange = raw.match(
    /^On\s+\d{2}\/\d{2}\/\d{4},\s+a\s+(.+?)\s+started\s+in\s+(.+?)(?:,\s+until\s+\d{2}\/\d{2}\/\d{4})?\.?$/i,
  );
  if (gdacsDateRange) {
    const hazard = gdacsDateRange[1].toLowerCase();
    const place = gdacsDateRange[2].trim();
    return `Active ${hazard} activity reported in ${place}. Open for official monitoring details.`;
  }
  return raw;
}

function UpdateKindIcon({ kind }: { kind: UpdateVisualKind }) {
  if (kind === 'fire') {
    return (
      <span
        aria-hidden="true"
        className="w-[44px] h-[44px] rounded-[14px] bg-[#FFF1E5] flex items-center justify-center shrink-0"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12.6 3.2C12.9 6.2 10.6 7.8 9.4 9.5C8.1 11.4 8.5 14.3 10.4 15.6C9.7 13.7 10.7 12.1 12.2 11.1C13.7 12.8 14.4 14.3 13.8 16C15.9 14.9 17 12.3 16.3 9.7C15.7 7.2 14.3 5 12.6 3.2Z"
            fill="#E37400"
          />
          <path
            d="M12 20.8C8.3 20.8 5.5 18 5.5 14.4C5.5 11.5 7.4 8.7 10 6.5C9.6 8.3 10.4 9.7 11.8 10.6C13.4 9.2 14 7.4 13.7 5.5C16.7 7.7 18.5 10.9 18.5 14.4C18.5 18 15.7 20.8 12 20.8Z"
            fill="#F9AB00"
            fillOpacity="0.45"
          />
        </svg>
      </span>
    );
  }
  if (kind === 'water') {
    return (
      <span
        aria-hidden="true"
        className="w-[44px] h-[44px] rounded-[14px] bg-[#E8F3FF] flex items-center justify-center shrink-0"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3.5C12 3.5 6.5 9.6 6.5 13.8C6.5 16.9 9 19.5 12 19.5C15 19.5 17.5 16.9 17.5 13.8C17.5 9.6 12 3.5 12 3.5Z"
            fill="#1A73E8"
          />
          <path
            d="M9.8 14.2C9.8 15.6 10.8 16.7 12.1 16.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="w-[44px] h-[44px] rounded-[14px] bg-[#E7F6EC] flex items-center justify-center shrink-0"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="15" cy="9" r="3.6" fill="#F9AB00" />
        <path
          d="M7.5 18.2H16.2C18 18.2 19.5 16.8 19.5 15C19.5 13.3 18.2 12 16.5 11.9C15.9 9.7 13.9 8.2 11.5 8.2C8.7 8.2 6.4 10.4 6.3 13.1C4.9 13.5 4 14.7 4 16.1C4 17.3 5.5 18.2 7.5 18.2Z"
          fill="#34A853"
        />
      </svg>
    </span>
  );
}

export function WeatherView({
  country,
  city = '',
  language = 'English',
  forecast,
  forecastLoading,
  updates,
  updatesLoading,
  onOpenSetup,
  onSelectUpdate,
}: WeatherViewProps) {
  const [activeFilter, setActiveFilter] = useState<UpdateFilter>('all');
  const [showAllUpdates, setShowAllUpdates] = useState(false);

  const hasSpecificCountry = Boolean(country && country !== 'Global');
  const locationLabel = hasSpecificCountry
    ? city.trim()
      ? `${city.trim()}, ${country}`
      : country
    : '';

  const filteredUpdates = useMemo(() => {
    if (activeFilter === 'alerts') {
      return updates.filter((item) => isLiveAlert(item));
    }
    if (activeFilter === 'outlooks') {
      return updates.filter((item) => !isLiveAlert(item));
    }
    return updates;
  }, [updates, activeFilter]);

  const visibleUpdates = showAllUpdates ? filteredUpdates : filteredUpdates.slice(0, 6);
  const hiddenCount = Math.max(0, filteredUpdates.length - visibleUpdates.length);
  const todayForecast = forecast?.days[0];
  const mainImpact = useMemo(
    () => deriveMainWeatherImpact(forecast, updates, hasSpecificCountry),
    [forecast, updates, hasSpecificCountry],
  );

  return (
    <div className="w-full text-start">
      <section className="w-full bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] pt-[24px] sm:pt-[48px] pb-[16px] sm:pb-[20px]">
        <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px] sm:gap-[16px]">
          <div className="space-y-[8px] sm:space-y-[10px]">
            <h1 className="font-heading text-[26px] sm:text-[40px] font-extrabold leading-[1.18] sm:leading-[1.15] tracking-[-0.025em] text-[#1D2433]">
              {hasSpecificCountry ? `Weather for ${locationLabel}` : 'Local weather'}
            </h1>
            <p className="text-[15px] sm:text-[16px] leading-[1.55] sm:leading-[1.6] text-[#4A5568]">
              {hasSpecificCountry
                ? `Today's weather, 7-day forecast, and local alerts for ${locationLabel}.`
                : 'Local 7-day forecasts, alerts, and official weather updates.'}
            </p>
          </div>

          {mainImpact && (
            <span
              className={`inline-flex items-center h-[34px] sm:h-[40px] px-[14px] sm:px-[18px] rounded-full text-[13px] sm:text-[14px] font-semibold whitespace-nowrap shrink-0 self-start sm:self-center ${
                mainImpact.tone === 'warm'
                  ? 'bg-[#FFF1E5] text-[#9A3C00]'
                  : mainImpact.tone === 'cool'
                    ? 'bg-[#E8F3FF] text-[#174EA6]'
                    : 'bg-[#E7F6EC] text-[#145C2E]'
              }`}
            >
              {mainImpact.label}
            </span>
          )}
        </div>
      </section>

      <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] pt-[4px] sm:pt-[8px] pb-[40px] sm:pb-[56px] space-y-[28px] sm:space-y-[40px]">
        {/* Local 7-day forecast section */}
        <section aria-label="Local 7-day forecast" className="space-y-[18px]">

          {!hasSpecificCountry ? (
            <div className="rounded-[24px] bg-[#F4F8FF] p-[24px] sm:p-[28px] flex flex-col sm:flex-row sm:items-center justify-between gap-[16px]">
              <div className="space-y-[6px]">
                <h3 className="font-heading text-[18px] font-bold text-[#1D2433]">
                  Choose your city or country to see your 7-day local forecast
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#4A5568]">
                  No GPS is needed. Pick your area once and we will load your local temperatures, rain chance, and safety heads-ups.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenSetup}
                className="inline-flex items-center justify-center h-[42px] px-[20px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors self-start sm:self-center"
              >
                Choose location
              </button>
            </div>
          ) : forecastLoading && !forecast ? (
            <div className="rounded-[24px] bg-[#F4F8FF] p-[24px] text-[15px] text-[#4A5568]">
              Loading local 7-day forecast for {locationLabel}…
            </div>
          ) : forecast ? (
            <div className="space-y-[16px]">
              {/* Right now card */}
              <div className="rounded-[24px] bg-[#F4F8FF] p-[18px] sm:p-[28px] flex flex-col md:flex-row md:items-center justify-between gap-[16px] sm:gap-[20px]">
                <div className="flex items-center gap-[14px] sm:gap-[18px]">
                  <span className="w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] rounded-[18px] sm:rounded-[20px] bg-[#FFFFFF] flex items-center justify-center shrink-0 shadow-[0_2px_10px_rgba(21,101,216,0.08)]">
                    <WeatherGlyph kind={forecast.current.iconKind} size={32} />
                  </span>
                  <div className="space-y-[4px]">
                    <div className="flex items-baseline gap-[10px] sm:gap-[12px]">
                      <span className="font-heading text-[34px] sm:text-[44px] font-extrabold leading-none text-[#1D2433] tabular-nums">
                        {forecast.current.tempC}°C
                      </span>
                      <span className="font-heading text-[16px] sm:text-[20px] font-bold text-[#174EA6]">
                        {forecast.current.condition}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#4A5568]">
                      {forecast.resolvedPlace} · Feels like {forecast.current.feelsLikeC}°C
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-[12px] sm:gap-[20px]">
                  {todayForecast && (
                    <div className="rounded-[16px] bg-[#FFFFFF] px-[16px] py-[12px]">
                      <span className="block text-[12px] font-medium text-[#5C667A]">Today</span>
                      <span className="block mt-[2px] text-[15px] font-bold text-[#1D2433] tabular-nums">
                        {todayForecast.tempMaxC}° / {todayForecast.tempMinC}°
                      </span>
                    </div>
                  )}
                  <div className="rounded-[16px] bg-[#FFFFFF] px-[16px] py-[12px]">
                    <span className="block text-[12px] font-medium text-[#5C667A]">Wind</span>
                    <span className="block mt-[2px] text-[15px] font-bold text-[#1D2433] tabular-nums">
                      {forecast.current.windKmh} km/h
                    </span>
                  </div>
                  <div className="rounded-[16px] bg-[#FFFFFF] px-[16px] py-[12px]">
                    <span className="block text-[12px] font-medium text-[#5C667A]">Rain right now</span>
                    <span className="block mt-[2px] text-[15px] font-bold text-[#1D2433] tabular-nums">
                      {forecast.current.rainMm} mm
                    </span>
                  </div>
                </div>
              </div>

              {/* Plain-English heads-up strip when thresholds trigger */}
              {forecast.headsUp.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
                  {forecast.headsUp.map((alert) => {
                    const isWarm = alert.level === 'heat' || alert.level === 'uv';
                    return (
                      <div
                        key={alert.level}
                        className={`rounded-[20px] p-[18px] space-y-[4px] ${
                          isWarm ? 'bg-[#FFF4E5]' : 'bg-[#E8F3FF]'
                        }`}
                      >
                        <h3
                          className={`font-heading text-[16px] font-bold ${
                            isWarm ? 'text-[#9A3C00]' : 'text-[#174EA6]'
                          }`}
                        >
                          {alert.title}
                        </h3>
                        <p className="text-[14px] leading-[1.55] text-[#1D2433]">
                          {alert.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 7-day forecast grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-[10px]">
                {forecast.days.map((day, idx) => {
                  let localizedDayLabel = day.dayLabel;
                  if (idx >= 2 && language && language !== 'English') {
                    try {
                      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day.date.trim());
                      if (match) {
                        const utcDate = new Date(
                          Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12),
                        );
                        localizedDayLabel = new Intl.DateTimeFormat(
                          getLanguageLocale(language).lang,
                          { weekday: 'short', timeZone: 'UTC' },
                        ).format(utcDate);
                      }
                    } catch {
                      localizedDayLabel = day.dayLabel;
                    }
                  }
                  return (
                    <div
                      key={day.date}
                      className={`rounded-[20px] p-[14px] flex flex-col justify-between gap-[10px] ${
                        idx === 0 ? 'bg-[#E8F0FE]' : 'bg-[#F7FAFF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-[8px]">
                        <span className="font-heading text-[15px] font-bold text-[#1D2433]">
                          {localizedDayLabel}
                        </span>
                        <WeatherGlyph kind={day.iconKind} size={24} />
                      </div>
                      <div className="space-y-[4px]">
                        <p className="text-[13px] font-medium text-[#4A5568] leading-[1.35]">
                          {day.condition}
                        </p>
                        <p className="text-[15px] font-bold text-[#1D2433] tabular-nums">
                          {day.tempMaxC}°{' '}
                          <span className="font-normal text-[#5C667A]">/ {day.tempMinC}°</span>
                        </p>
                        <p className="text-[12px] font-medium text-[#174EA6] tabular-nums">
                          {day.rainChancePct}% rain
                          {day.rainMm >= 1 ? ` · ${Math.round(day.rainMm)} mm` : ''}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-[13px] text-[#5C667A]">
                {forecast.attribution}
              </p>
            </div>
          ) : (
            <div className="rounded-[24px] bg-[#F7FAFF] p-[24px] text-[15px] text-[#4A5568]">
              Live forecast is temporarily unavailable for {locationLabel}. Official local alerts and weather offices are listed below.
            </div>
          )}
        </section>

        {/* Official alerts and readable articles */}
        <section aria-labelledby="updates-heading" className="space-y-[20px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
            <div>
              <h2
                id="updates-heading"
                className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]"
              >
                News and alerts
              </h2>
              <p className="mt-[4px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4A5568]">
                {updatesLoading && updates.length > 0 && hasSpecificCountry
                  ? `Updating alerts and news for ${locationLabel}…`
                  : hasSpecificCountry
                    ? `Live weather alerts and climate news for ${locationLabel}.`
                    : 'Live global weather alerts and climate news.'}
              </p>
            </div>

            <div
              className="flex flex-nowrap sm:flex-wrap items-center gap-[6px] sm:gap-[8px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Filter weather updates"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'outlooks', label: 'News' },
                  { id: 'alerts', label: 'Active alerts' },
                ] as const
              ).map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveFilter(tab.id);
                      setShowAllUpdates(false);
                    }}
                    aria-pressed={isSelected}
                    className={`h-[34px] sm:h-[38px] px-[14px] sm:px-[16px] rounded-full text-[13px] sm:text-[14px] font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#1565D8] text-[#FFFFFF]'
                        : 'bg-[#F1F5FB] text-[#4A5568] hover:bg-[#E8F0FE] hover:text-[#174EA6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-[12px]" data-testid="updates-list">
            {updatesLoading && updates.length === 0 ? (
              <div className="bg-[#F7FAFF] rounded-[22px] p-[24px] text-[15px] text-[#4A5568]">
                Loading recent weather updates…
              </div>
            ) : visibleUpdates.length === 0 ? (
              <div className="bg-[#F7FAFF] rounded-[22px] p-[24px] text-[15px] text-[#4A5568]">
                No updates match this view right now.
              </div>
            ) : (
              visibleUpdates.map((item, idx) => {
                const cleanTitle = humaniseUpdateTitle(item.title);
                const cleanSummary = humaniseUpdateSummary(item);
                const kind = classifyUpdateKind(item);
                const readableItem: UpdateItem = {
                  ...item,
                  title: cleanTitle,
                  summary: cleanSummary,
                };

                return (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectUpdate(readableItem)}
                    className="group scroll-row w-full text-start p-[16px] sm:p-[22px] rounded-[22px] bg-[#F7FAFF] hover:bg-[#EEF4FF] transition-colors duration-150 flex items-center gap-[14px] sm:gap-[20px] cursor-pointer"
                  >
                    <UpdateKindIcon kind={kind} />

                    <div className="flex-1 min-w-0 space-y-[4px]">
                      <span className="block max-w-[720px] font-heading text-[16px] sm:text-[18px] font-bold leading-[1.3] text-[#1D2433] group-hover:text-[#174EA6] transition-colors">
                        {cleanTitle}
                      </span>
                      <p className="max-w-[720px] text-[14px] sm:text-[15px] leading-[1.55] sm:leading-[1.6] text-[#4A5568] line-clamp-2">
                        {cleanSummary}
                      </p>
                      <div className="pt-[4px] flex flex-wrap items-center gap-x-[12px] gap-y-[6px] text-[13px] font-medium text-[#5C667A]">
                        {item.scope === 'local' && hasSpecificCountry && (
                          <span className="inline-flex items-center px-[10px] py-[2px] rounded-full bg-[#E6F4EA] text-[#137333] text-[12px] font-semibold">
                            {country}
                          </span>
                        )}
                        {item.scope === 'regional' && hasSpecificCountry && (
                          <span className="inline-flex items-center px-[10px] py-[2px] rounded-full bg-[#F3EBFF] text-[#6A1B9A] text-[12px] font-semibold">
                            Regional
                          </span>
                        )}
                        <span>{item.source}</span>
                        <span>{item.formattedDate}</span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-flex items-center justify-center w-[38px] h-[38px] rounded-full bg-[#FFFFFF] group-hover:bg-[#1565D8] text-[16px] text-[#174EA6] group-hover:text-[#FFFFFF] shrink-0 transition-colors rtl:rotate-180"
                    >
                      →
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {hiddenCount > 0 && (
            <div className="flex justify-center pt-[4px]">
              <button
                type="button"
                onClick={() => setShowAllUpdates(true)}
                className="inline-flex items-center justify-center h-[42px] px-[22px] rounded-full bg-[#F1F5FB] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
              >
                Show {hiddenCount} more {hiddenCount === 1 ? 'update' : 'updates'}
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
