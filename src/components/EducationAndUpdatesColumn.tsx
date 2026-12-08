import { ENSO_TOPICS, NOAA_ONI_SUMMARY } from '../data/ensoGuide';
import type { EnsoTopic, EnsoTopicId, UpdateItem } from '../types';

interface EducationAndUpdatesColumnProps {
  updates: UpdateItem[];
  updatesLoading: boolean;
  onSelectTopic: (topic: EnsoTopic) => void;
  onSelectUpdate: (update: UpdateItem) => void;
}

const ENSO_ACCENT_BAR: Record<EnsoTopicId, string> = {
  'el-nino': 'bg-[#D95D39]',
  'la-nina': 'bg-[#1D6396]',
  'enso-neutral': 'bg-[#3B7A57]',
  'climate-intensification': 'bg-[#8C2D40]',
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

  return (
    <aside className="w-full flex-1 min-h-0 lg:h-full lg:fast-scroll bg-[#F4F5F7] px-[20px] py-[24px] lg:p-[28px] xl:p-[32px] space-y-[32px]">
      <section id="enso-guide-section" aria-labelledby="enso-guide-heading">
        <h2
          id="enso-guide-heading"
          className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315] text-start px-[12px]"
        >
          Understand the ENSO Cycle
        </h2>

        {latestOni && formattedAnomaly && (
          <p className="mt-[8px] px-[12px] text-[14px] font-normal leading-[1.5] text-[#4B5056] text-start">
            Latest NOAA Oceanic Niño Index reading ({latestOni.season} {latestOni.year}) is{' '}
            <strong className="font-semibold text-[#111315] tabular-nums">{formattedAnomaly}</strong> ({latestOni.phase}).{' '}
            <a
              href={NOAA_ONI_SUMMARY.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A2545] underline underline-offset-4 hover:text-[#113619]"
            >
              NOAA CPC source
            </a>
          </p>
        )}

        <div className="mt-[12px] space-y-[6px]">
          {ENSO_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic)}
              className="w-full text-start px-[12px] py-[12px] rounded-[10px] bg-transparent hover:bg-[#FFFFFF] hover:shadow-[0_2px_10px_rgba(17,19,21,0.06)] transition-colors duration-150 flex items-stretch justify-between gap-[12px] cursor-pointer"
            >
              <div className="flex items-stretch gap-[12px] min-w-0">
                <span
                  aria-hidden="true"
                  className={`w-[3px] self-stretch rounded-[2px] shrink-0 ${ENSO_ACCENT_BAR[topic.id]}`}
                />
                <div className="min-w-0">
                  <div className="font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111315]">
                    {topic.title}
                  </div>
                  <p className="mt-[4px] text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                    {topic.summary}
                  </p>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="inline-block rtl:rotate-180 mt-[2px] text-[16px] leading-[1.3] text-[#4A2545] shrink-0"
              >
                →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Section 2: Updates with clean spacing and soft 10px rounded hover states (zero rigid 1px table lines) */}
      <section id="updates-section" aria-labelledby="updates-heading">
        <h2
          id="updates-heading"
          className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315] text-start px-[12px]"
        >
          Updates
        </h2>

        <div className="mt-[10px] space-y-[4px]" data-testid="updates-list">
          {updatesLoading && updates.length === 0 ? (
            <div className="px-[12px] py-[10px] text-[14px] font-normal leading-[1.5] text-[#4B5056] text-start">
              Loading verified scientific and humanitarian reports…
            </div>
          ) : updates.length === 0 ? (
            <div className="px-[12px] py-[10px] text-[14px] font-normal leading-[1.5] text-[#4B5056] text-start">
              No updates are available at the moment.
            </div>
          ) : (
            updates.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectUpdate(item)}
                className="scroll-row w-full text-start px-[12px] py-[10px] rounded-[10px] bg-transparent hover:bg-[#FFFFFF] hover:shadow-[0_2px_10px_rgba(17,19,21,0.06)] transition-colors duration-150 block cursor-pointer"
              >
                <span className="text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 hover:text-[#113619]">
                  {item.title}
                </span>
              </button>
            ))
          )}
        </div>
      </section>
    </aside>
  );
}
