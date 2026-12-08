import { useMemo } from 'react';
import { ENSO_TOPICS, getRegionalRisk, NOAA_ONI_SUMMARY } from '../data/ensoGuide';
import type { EnsoTopic, EnsoTopicId } from '../types';

interface EnsoGuideViewProps {
  country: string;
  onSelectTopic: (topic: EnsoTopic) => void;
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

export function EnsoGuideView({ country, onSelectTopic }: EnsoGuideViewProps) {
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
            ? `The 2026–27 El Niño is one of the strongest on record, and what that means in ${country}`
            : `The Pacific is in El Niño, and what that means in ${country}`
          : isHistoric
            ? 'The 2026–27 El Niño is one of the strongest on record'
            : 'The Pacific Ocean is in an El Niño phase',
        summary: hasSpecificCountry
          ? regionalRisk.elNino
          : 'Extreme Pacific warmth during the 2026–27 El Niño is driving severe weather around the world, bringing coastal flooding and landslides in some places, harsh drought and heat in others, and sudden flash floods when heavy rain hits baked-dry ground.',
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

  return (
    <div className="w-full text-start">
      <section className="w-full bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] pt-[36px] sm:pt-[48px] pb-[20px]">
        <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] space-y-[10px]">
          <h1 className="font-heading text-[32px] sm:text-[42px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#1D2433]">
            Understand El Niño and La Niña
          </h1>
          <p className="text-[16px] leading-[1.6] text-[#4A5568]">
            A plain guide to what ENSO is, why the 2026–27 El Niño matters so much, and how Pacific shifts shape local weather.
          </p>
        </div>
      </section>

      <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] pt-0 pb-[56px] space-y-[44px]">
        {/* Section 1 — What is ENSO? */}
        <section aria-labelledby="what-is-enso-heading" className="space-y-[16px]">
          <h2
            id="what-is-enso-heading"
            className="font-heading text-[22px] sm:text-[26px] font-extrabold leading-[1.2] text-[#1D2433]"
          >
            What is ENSO?
          </h2>
          <div className="space-y-[12px] text-[15px] leading-[1.65] text-[#4A5568]">
            <p>
              ENSO stands for the El Niño–Southern Oscillation, a natural cycle of warming and cooling across the central and eastern Pacific Ocean that shifts where rain, heat, drought, and storms land around the world.
            </p>
            <p>
              Normally, steady winds push warm surface water west towards Australia and Asia. When those winds weaken or reverse, warm water builds in the eastern Pacific instead. The 2026–27 El Niño is one of the strongest warming events on record, landing on top of already warmer oceans and pushing floods, heatwaves, drought, and storms harder than past cycles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] pt-[4px]">
            <div className="rounded-[20px] bg-[#FFF1E5] p-[20px] space-y-[6px]">
              <h3 className="font-heading text-[17px] font-extrabold text-[#9A3C00]">
                El Niño (Warm phase)
              </h3>
              <p className="text-[14px] leading-[1.55] text-[#4A5568]">
                Warm water builds in the eastern Pacific, as we are seeing through 2026–27. Often brings hotter, drier conditions and bushfire risk to Australia and Southeast Asia, and heavy rain or floods to coastal South America.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#E7F6EC] p-[20px] space-y-[6px]">
              <h3 className="font-heading text-[17px] font-extrabold text-[#145C2E]">
                ENSO-Neutral (Near normal)
              </h3>
              <p className="text-[14px] leading-[1.55] text-[#4A5568]">
                Pacific Ocean temperatures sit close to average, so local weather systems and nearby ocean warmth drive day-to-day conditions.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#E8F3FF] p-[20px] space-y-[6px]">
              <h3 className="font-heading text-[17px] font-extrabold text-[#154A96]">
                La Niña (Cool phase)
              </h3>
              <p className="text-[14px] leading-[1.55] text-[#4A5568]">
                Stronger winds push warm water west. Often brings heavier rain, cyclones, and flooding to Australia and the western Pacific, with drier weather across parts of the Americas and East Africa.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2 — The 2026-27 El Niño right now */}
        {latestOni && (
          <section aria-labelledby="enso-right-now-heading" className="space-y-[16px]">
            <h2
              id="enso-right-now-heading"
              className="font-heading text-[22px] sm:text-[26px] font-extrabold leading-[1.2] text-[#1D2433]"
            >
              The 2026–27 El Niño right now
            </h2>
            <div className="bg-[#F7FAFF] rounded-[24px] p-[24px] sm:p-[28px] space-y-[20px]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[16px]">
                <div className="space-y-[6px] max-w-[640px]">
                  <h3 className="font-heading text-[20px] font-extrabold leading-[1.25] text-[#1D2433]">
                    {currentPhaseCopy.headline}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#4A5568]">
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
          </section>
        )}

        {/* Section 3 — Explore each phase in detail */}
        <section aria-labelledby="explore-phases-heading" className="space-y-[16px]">
          <div className="space-y-[6px]">
            <h2
              id="explore-phases-heading"
              className="font-heading text-[22px] sm:text-[26px] font-extrabold leading-[1.2] text-[#1D2433]"
            >
              Explore each phase in detail
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#4A5568]">
              Open any topic below to see how each phase works and how climate change makes the 2026–27 El Niño extremes stronger.
            </p>
          </div>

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
      </div>
    </div>
  );
}
