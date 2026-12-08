import { ENSO_TOPICS, NOAA_ONI_SUMMARY } from '../data/ensoGuide';
import type { EnsoTopic, EnsoTopicId, UpdateItem } from '../types';

interface EducationAndUpdatesColumnProps {
  updates: UpdateItem[];
  updatesLoading: boolean;
  onSelectTopic: (topic: EnsoTopic) => void;
  onSelectUpdate: (update: UpdateItem) => void;
}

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

export function EducationAndUpdatesColumn({
  updates,
  updatesLoading,
  onSelectTopic,
  onSelectUpdate,
}: EducationAndUpdatesColumnProps) {
  const latestOni = NOAA_ONI_SUMMARY.latest;
  const formattedAnomaly = latestOni
    ? `${latestOni.anomaly >= 0 ? '+' : ''}${latestOni.anomaly.toFixed(2)}°C`
    : null;

  // Map anomaly in [-3.0, +3.0] to a visual gauge percentage [4%, 96%]
  const gaugePercent = latestOni
    ? Math.max(4, Math.min(96, ((latestOni.anomaly + 3) / 6) * 100))
    : 50;

  return (
    <div className="space-y-[56px]">
      {/* Open Material Design 3 ENSO Guide section (zero Shadcn sidebar, zero divider lines) */}
      <section id="enso-guide-section" aria-labelledby="enso-guide-heading" className="space-y-[24px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
          <div className="max-w-[560px]">
            <h2
              id="enso-guide-heading"
              className="font-heading text-[26px] sm:text-[30px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1D2433] text-start"
            >
              Understand El Niño and La Niña
            </h2>
            <p className="mt-[6px] text-[15px] leading-[1.55] text-[#4A5568] text-start">
              Simple, plain-language guides to how Pacific ocean temperatures shape rainfall, storms, heat, and drought.
            </p>
          </div>
        </div>

        {/* Friendly Google Weather style visual NOAA Pacific temperature gauge */}
        {latestOni && formattedAnomaly && (
          <div className="bg-[#FFFFFF] rounded-[24px] p-[24px] shadow-[0_4px_20px_rgba(29,36,51,0.05)] space-y-[14px]">
            <div className="flex flex-wrap items-baseline justify-between gap-[12px]">
              <p className="text-[15px] leading-[1.5] text-[#1D2433]">
                Latest NOAA Pacific reading ({latestOni.season} {latestOni.year}) is{' '}
                <strong className="font-heading text-[18px] font-extrabold text-[#1D2433] tabular-nums">
                  {formattedAnomaly}
                </strong>{' '}
                ({latestOni.phase}).
              </p>
              <a
                href={NOAA_ONI_SUMMARY.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-semibold text-[#174EA6] underline underline-offset-4 hover:text-[#1565D8]"
              >
                Check NOAA Climate Prediction Center ↗
              </a>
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
                <span>Near average</span>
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

      {/* Open, airy Latest Updates grid (zero divider lines, zero microheadings) */}
      <section id="updates-section" aria-labelledby="updates-heading" className="space-y-[20px]">
        <div>
          <h2
            id="updates-heading"
            className="font-heading text-[26px] sm:text-[30px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1D2433] text-start"
          >
            Latest weather updates
          </h2>
          <p className="mt-[6px] text-[15px] leading-[1.55] text-[#4A5568] text-start">
            Live climate bulletins and weather alerts from NOAA, NASA, Bureau of Meteorology, GDACS, and ReliefWeb.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]" data-testid="updates-list">
          {updatesLoading && updates.length === 0 ? (
            <div className="md:col-span-2 bg-[#FFFFFF] rounded-[20px] p-[22px] text-[15px] text-[#4A5568] text-start">
              Loading the latest weather and humanitarian bulletins…
            </div>
          ) : updates.length === 0 ? (
            <div className="md:col-span-2 bg-[#FFFFFF] rounded-[20px] p-[22px] text-[15px] text-[#4A5568] text-start">
              No updates are available at the moment.
            </div>
          ) : (
            updates.map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => onSelectUpdate(item)}
                className="scroll-row w-full text-start p-[20px] rounded-[20px] bg-[#FFFFFF] hover:bg-[#EDF4FF] shadow-[0_2px_10px_rgba(29,36,51,0.04)] transition-colors duration-150 flex flex-col justify-between gap-[8px] cursor-pointer"
              >
                <span className="font-heading text-[16px] font-bold leading-[1.35] text-[#174EA6]">
                  {item.title}
                </span>
                <span className="text-[14px] leading-[1.5] text-[#4A5568] line-clamp-2">
                  {item.summary}
                </span>
              </button>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
