import { useMemo, useState } from 'react';
import { ENSO_TOPICS, getRegionalRisk, NOAA_ONI_SUMMARY } from '../data/ensoGuide';
import type { EnsoTopic, EnsoTopicId, UpdateItem } from '../types';

interface EducationAndUpdatesColumnProps {
  country: string;
  city?: string;
  updates: UpdateItem[];
  updatesLoading: boolean;
  onSelectTopic: (topic: EnsoTopic) => void;
  onSelectUpdate: (update: UpdateItem) => void;
}

type UpdateFilter = 'all' | 'alerts' | 'outlooks';
type UpdateVisualKind = 'fire' | 'water' | 'outlook';

const ENSO_CARD_STYLES: Record<
  EnsoTopicId,
  { surface: string; hoverSurface: string; heading: string }
> = {
  'el-nino': {
    surface: 'bg-[#FFF1E5]',
    hoverSurface: 'hover:bg-[#FFE5D0]',
    heading: 'text-[#9A3C00]',
  },
  'la-nina': {
    surface: 'bg-[#E8F3FF]',
    hoverSurface: 'hover:bg-[#D9EAFF]',
    heading: 'text-[#154A96]',
  },
  'enso-neutral': {
    surface: 'bg-[#E7F6EC]',
    hoverSurface: 'hover:bg-[#D5EFDE]',
    heading: 'text-[#145C2E]',
  },
  'climate-intensification': {
    surface: 'bg-[#FDECF4]',
    hoverSurface: 'hover:bg-[#FBDCEB]',
    heading: 'text-[#8C1457]',
  },
};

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

function isLiveAlert(item: UpdateItem): boolean {
  return (
    item.source === 'GDACS' ||
    item.source === 'NASA EONET' ||
    item.source === 'UN OCHA ReliefWeb' ||
    item.formattedDate === 'Live official portal' ||
    (item.source === 'Bureau of Meteorology' && !item.id.includes('climate-driver'))
  );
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

export function EducationAndUpdatesColumn({
  country,
  city = '',
  updates,
  updatesLoading,
  onSelectTopic,
  onSelectUpdate,
}: EducationAndUpdatesColumnProps) {
  const [activeFilter, setActiveFilter] = useState<UpdateFilter>('all');
  const [showAllUpdates, setShowAllUpdates] = useState(false);

  const hasSpecificCountry = Boolean(country && country !== 'Global');
  const locationLabel = hasSpecificCountry
    ? city.trim()
      ? `${city.trim()}, ${country}`
      : country
    : '';

  const latestOni = NOAA_ONI_SUMMARY.latest;
  const gaugePercent = latestOni
    ? Math.max(6, Math.min(94, ((latestOni.anomaly + 3) / 6) * 100))
    : 50;

  const regionalRisk = useMemo(() => getRegionalRisk(country), [country]);

  const currentPhaseCopy = useMemo(() => {
    const phase = latestOni?.phase ?? 'ENSO-Neutral';
    const hasSpecificCountry = Boolean(country && country !== 'Global');
    if (phase === 'El Niño') {
      const isHistoric = (latestOni?.anomaly ?? 0) >= 2.0;
      return {
        headline: hasSpecificCountry
          ? isHistoric
            ? `One of the strongest El Niño events on record is building into next year, and what that means in ${country}`
            : `The Pacific is in El Niño, and what that means in ${country}`
          : isHistoric
            ? 'One of the strongest El Niño events on record is building into next year'
            : 'The Pacific Ocean is in an El Niño phase',
        summary: hasSpecificCountry
          ? regionalRisk.elNino
          : 'Extreme Pacific warmth is expected to drive severe, compounding weather across the globe leading into next year, bringing coastal flooding and landslides in some regions, harsh drought and heat in others, and sudden flash floods when rain hits baked-dry ground.',
        topicId: 'el-nino' as EnsoTopicId,
        buttonLabel: 'What this El Niño means',
      };
    }
    if (phase === 'La Niña') {
      return {
        headline: hasSpecificCountry
          ? `The Pacific is in La Niña, and what that means in ${country}`
          : 'The Pacific Ocean is in a La Niña phase',
        summary: hasSpecificCountry
          ? regionalRisk.laNina
          : 'La Niña often brings heavier rains and flood risk to western Pacific and Australasian regions while driving drier spells across parts of the Americas and East Africa.',
        topicId: 'la-nina' as EnsoTopicId,
        buttonLabel: 'What La Niña means',
      };
    }
    return {
      headline: hasSpecificCountry
        ? `The Pacific is near normal, and what to watch in ${country}`
        : 'The Pacific Ocean is near normal right now',
      summary: hasSpecificCountry
        ? regionalRisk.ensoNeutral
        : 'Ocean temperatures are close to average, so local weather patterns and regional ocean warmth are driving most conditions.',
      topicId: 'enso-neutral' as EnsoTopicId,
      buttonLabel: 'What neutral means',
    };
  }, [latestOni, country, regionalRisk]);

  const currentPhaseTopic = useMemo(
    () => ENSO_TOPICS.find((t) => t.id === currentPhaseCopy.topicId) ?? ENSO_TOPICS[0],
    [currentPhaseCopy.topicId],
  );

  const filteredUpdates = useMemo(() => {
    if (activeFilter === 'alerts') {
      return updates.filter((item) => isLiveAlert(item));
    }
    if (activeFilter === 'outlooks') {
      return updates.filter((item) => !isLiveAlert(item));
    }
    return updates;
  }, [updates, activeFilter]);

  const visibleUpdates = showAllUpdates ? filteredUpdates : filteredUpdates.slice(0, 5);
  const hiddenCount = Math.max(0, filteredUpdates.length - visibleUpdates.length);

  return (
    <div className="space-y-[56px]">
      {/* Open Material Design 3 ENSO Guide section */}
      <section id="enso-guide-section" aria-labelledby="enso-guide-heading" className="scroll-mt-[168px] md:scroll-mt-[136px] space-y-[24px]">
        <div>
          <h2
            id="enso-guide-heading"
            className="font-heading text-[26px] sm:text-[30px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1D2433] text-start"
          >
            Understand El Niño and La Niña
          </h2>
          <p className="mt-[6px] text-[15px] leading-[1.55] text-[#4A5568] text-start">
            Why this El Niño is expected to hit communities hard leading into next year, and how Pacific shifts shape local floods, drought, heat, and storms.
          </p>
        </div>

        {/* Plain-English Pacific status card with visual spectrum */}
        {latestOni && (
          <div className="bg-[#FFFFFF] rounded-[24px] p-[24px] sm:p-[28px] shadow-[0_4px_20px_rgba(29,36,51,0.05)] space-y-[20px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[16px]">
              <div className="space-y-[6px] max-w-[640px]">
                <h3 className="font-heading text-[20px] font-extrabold leading-[1.25] text-[#1D2433] text-start">
                  {currentPhaseCopy.headline}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#4A5568] text-start">
                  {currentPhaseCopy.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTopic(currentPhaseTopic)}
                className="inline-flex items-center justify-center gap-[8px] h-[42px] px-[18px] rounded-full bg-[#E8F0FE] hover:bg-[#D2E3FC] text-[14px] font-semibold text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors self-start sm:self-center"
              >
                <span>{currentPhaseCopy.buttonLabel}</span>
                <span aria-hidden="true" className="rtl:rotate-180">
                  →
                </span>
              </button>
            </div>

            <div className="relative pt-[6px]">
              <div
                aria-hidden="true"
                className="h-[12px] w-full rounded-full bg-gradient-to-r from-[#1A73E8] via-[#34A853] via-50% to-[#EA4335]"
              />
              <div
                aria-hidden="true"
                style={{ left: `${gaugePercent}%` }}
                className="absolute top-[1px] -translate-x-1/2 w-[22px] h-[22px] rounded-full bg-[#FFFFFF] ring-4 ring-[#1D2433] shadow-sm"
              />
              <div className="mt-[10px] flex items-center justify-between text-[13px] font-medium text-[#4A5568]">
                <span>Cooler (La Niña)</span>
                <span>Near normal</span>
                <span>Warmer (El Niño)</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
          {ENSO_TOPICS.map((topic) => {
            const style = ENSO_CARD_STYLES[topic.id];
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onSelectTopic(topic)}
                className={`w-full text-start p-[24px] rounded-[24px] ${style.surface} ${style.hoverSurface} hover:-translate-y-[2px] hover:shadow-[0_10px_24px_rgba(29,36,51,0.08)] transition-[background-color,transform,box-shadow] duration-150 flex items-start justify-between gap-[16px] cursor-pointer`}
              >
                <div className="space-y-[8px] min-w-0">
                  <span className={`block font-heading text-[20px] font-extrabold leading-[1.25] ${style.heading}`}>
                    {topic.title}
                  </span>
                  <p className="text-[14px] leading-[1.55] text-[#4A5568]">
                    {topic.summary}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-full bg-[#FFFFFF] text-[16px] text-[#174EA6] shrink-0 rtl:rotate-180"
                >
                  →
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Calm, single-column Weather Updates reading list */}
      <section id="updates-section" aria-labelledby="updates-heading" className="scroll-mt-[168px] md:scroll-mt-[136px] space-y-[20px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
          <div>
            <h2
              id="updates-heading"
              className="font-heading text-[26px] sm:text-[30px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1D2433] text-start"
            >
              {hasSpecificCountry ? `Weather updates for ${locationLabel}` : 'Weather updates'}
            </h2>
            <p className="mt-[6px] text-[15px] leading-[1.55] text-[#4A5568] text-start">
              {updatesLoading && updates.length > 0 && hasSpecificCountry
                ? `Updating alerts and official bulletins for ${locationLabel}…`
                : hasSpecificCountry
                  ? `Local alerts, national weather portals, and seasonal outlooks for ${locationLabel}.`
                  : 'Recent global weather alerts and seasonal El Niño outlooks.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[8px]" role="group" aria-label="Filter weather updates">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'outlooks', label: 'Seasonal outlooks' },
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
                  className={`h-[38px] px-[16px] rounded-full text-[14px] font-semibold leading-none cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#1565D8] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#4A5568] hover:bg-[#E8F0FE] hover:text-[#174EA6]'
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
            <div className="bg-[#FFFFFF] rounded-[22px] p-[24px] text-[15px] text-[#4A5568] text-start">
              Loading recent weather updates…
            </div>
          ) : visibleUpdates.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-[22px] p-[24px] text-[15px] text-[#4A5568] text-start">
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
                  className="group scroll-row w-full text-start p-[18px] sm:p-[22px] rounded-[22px] bg-[#FFFFFF] hover:bg-[#EEF4FF] shadow-[0_2px_10px_rgba(29,36,51,0.04)] transition-colors duration-150 flex items-center gap-[16px] sm:gap-[20px] cursor-pointer"
                >
                  <UpdateKindIcon kind={kind} />

                  <div className="flex-1 min-w-0 space-y-[4px]">
                    <span className="block max-w-[720px] font-heading text-[17px] sm:text-[18px] font-bold leading-[1.3] text-[#1D2433] group-hover:text-[#174EA6] transition-colors">
                      {cleanTitle}
                    </span>
                    <p className="max-w-[720px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4A5568] line-clamp-2">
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
                    className="hidden sm:inline-flex items-center justify-center w-[38px] h-[38px] rounded-full bg-[#F1F5FB] group-hover:bg-[#1565D8] text-[16px] text-[#174EA6] group-hover:text-[#FFFFFF] shrink-0 transition-colors rtl:rotate-180"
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
              className="inline-flex items-center justify-center h-[42px] px-[22px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] shadow-[0_2px_10px_rgba(29,36,51,0.05)] cursor-pointer transition-colors"
            >
              Show {hiddenCount} more {hiddenCount === 1 ? 'update' : 'updates'}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
