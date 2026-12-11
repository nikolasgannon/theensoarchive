import { useMemo } from 'react';
import { getRegionalRisk, NOAA_ONI_SUMMARY } from '../data/ensoGuide';

interface EnsoGuideViewProps {
  country: string;
}

export function EnsoGuideView({ country }: EnsoGuideViewProps) {
  const latestOni = NOAA_ONI_SUMMARY.latest;
  const gaugePercent = latestOni
    ? Math.max(6, Math.min(94, ((latestOni.anomaly + 3) / 6) * 100))
    : 50;

  const regionalRisk = useMemo(() => getRegionalRisk(country), [country]);

  const currentPhaseCopy = useMemo(() => {
    const phase = latestOni?.phase ?? 'ENSO-Neutral';
    const hasSpecificCountry = Boolean(country && country !== 'Global');
    if (phase === 'El Niño') {
      return {
        headline: hasSpecificCountry
          ? `What it means in ${country}`
          : 'One of the strongest events on record',
        summary: hasSpecificCountry
          ? regionalRisk.elNino
          : 'Extreme Pacific warmth during the 2026–27 El Niño is driving severe weather around the world, bringing coastal flooding and landslides in some places, harsh drought and heat in others, and sudden flash floods when heavy rain hits baked-dry ground.',
      };
    }
    if (phase === 'La Niña') {
      return {
        headline: hasSpecificCountry
          ? `What La Niña means in ${country}`
          : 'The Pacific Ocean is in a La Niña phase',
        summary: hasSpecificCountry
          ? regionalRisk.laNina
          : 'La Niña often brings heavier rains and flood risk to western Pacific and Australasian regions while driving drier spells across parts of the Americas and East Africa.',
      };
    }
    return {
      headline: hasSpecificCountry
        ? `What to watch in ${country}`
        : 'Near normal in the Pacific',
      summary: hasSpecificCountry
        ? regionalRisk.ensoNeutral
        : 'Ocean temperatures are close to average, so local weather patterns and regional ocean warmth are driving most conditions.',
    };
  }, [latestOni, country, regionalRisk]);

  return (
    <div className="w-full text-start">
      <section className="w-full bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] pt-[24px] sm:pt-[48px] pb-[16px] sm:pb-[20px]">
        <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] space-y-[8px] sm:space-y-[10px]">
          <h1 className="font-heading text-[26px] sm:text-[40px] font-extrabold leading-[1.18] sm:leading-[1.15] tracking-[-0.025em] text-[#1D2433]">
            Understand El Niño and La Niña
          </h1>
          <p className="text-[15px] sm:text-[16px] leading-[1.55] sm:leading-[1.6] text-[#4A5568]">
            A plain guide to what ENSO is, how the Pacific cycle works, and why we built The ENSO Archive for the 2026–27 El Niño.
          </p>
        </div>
      </section>

      <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] pt-[4px] sm:pt-[8px] pb-[40px] sm:pb-[56px] space-y-[28px] sm:space-y-[40px]">
        <section aria-labelledby="what-is-enso-heading" className="space-y-[8px] sm:space-y-[10px]">
          <h2
            id="what-is-enso-heading"
            className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]"
          >
            What is ENSO?
          </h2>
          <div className="space-y-[10px] text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
            <p>
              ENSO stands for the El Niño–Southern Oscillation, a natural cycle of warming and cooling across the central and eastern Pacific Ocean that shifts where rain, heat, drought, and storms land around the world.
            </p>
            <p>
              Normally, steady winds push warm surface water west towards Australia and Asia. When those winds weaken or reverse, warm water builds in the eastern Pacific instead, redirecting storm tracks and rain belts thousands of kilometres away. Because those shifts affect communities weeks and months before and after a storm hits, The ENSO Archive brings local weather, clear guidance, and everyday support together in one place.
            </p>
          </div>
        </section>

        <section aria-labelledby="three-phases-heading" className="space-y-[12px] sm:space-y-[16px]">
          <h2
            id="three-phases-heading"
            className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]"
          >
            The three phases
          </h2>

          <div className="space-y-[12px] sm:space-y-[16px]">
            <article className="rounded-[24px] bg-[#FFF1E5] p-[18px] sm:p-[28px] space-y-[8px] sm:space-y-[10px]">
              <h3 className="font-heading text-[16px] sm:text-[18px] font-bold leading-[1.3] text-[#9A3C00]">
                El Niño
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                El Niño happens when Pacific winds weaken and warm surface water spreads east towards South America. The 2026–27 El Niño is one of the strongest on record, often bringing hotter, drier conditions, heatwaves, and bushfire risk to Australia and Southeast Asia while driving heavy rain and coastal flooding in Peru and Ecuador.
              </p>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                Local geography decides how it feels on the ground. Coastal towns can flood at the same time nearby mountain basins run dry, and even in drought-hit cities, sudden downpours hitting baked-dry soil or concrete can still trigger fast flash flooding.
              </p>
            </article>

            <article className="rounded-[24px] bg-[#E8F3FF] p-[18px] sm:p-[28px] space-y-[8px] sm:space-y-[10px]">
              <h3 className="font-heading text-[16px] sm:text-[18px] font-bold leading-[1.3] text-[#154A96]">
                La Niña
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                La Niña is the cool phase, when stronger winds pile extra warm water around Australia, Indonesia, Papua New Guinea, and the Philippines. That fuels heavier multi-day rain, swollen rivers, and more tropical cyclones across eastern Australia and the western Pacific.
              </p>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                At the same time, parts of the Horn of Africa, southern South America, and the southern United States often see drier weather and farm stress, while back-to-back La Niña seasons leave catchments soaked so even smaller storms can flood.
              </p>
            </article>

            <article className="rounded-[24px] bg-[#E7F6EC] p-[18px] sm:p-[28px] space-y-[8px] sm:space-y-[10px]">
              <h3 className="font-heading text-[16px] sm:text-[18px] font-bold leading-[1.3] text-[#145C2E]">
                ENSO-Neutral
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                Between El Niño and La Niña, Pacific temperatures sit close to average and local weather systems take over. Neutral periods are not risk-free, so quieter months are the best time to clear gutters, check in on neighbours, and note down accessible local shelters before the next severe season arrives.
              </p>
            </article>
          </div>
        </section>

        {latestOni && (
          <section aria-labelledby="enso-right-now-heading" className="space-y-[12px] sm:space-y-[14px]">
            <h2
              id="enso-right-now-heading"
              className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]"
            >
              The 2026–27 El Niño right now
            </h2>
            <div className="bg-[#F7FAFF] rounded-[24px] p-[18px] sm:p-[32px] space-y-[18px] sm:space-y-[22px]">
              <div className="space-y-[6px] sm:space-y-[8px]">
                <h3 className="font-heading text-[16px] sm:text-[18px] font-bold leading-[1.3] text-[#1D2433]">
                  {currentPhaseCopy.headline}
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                  {currentPhaseCopy.summary}
                </p>
              </div>

              <div
                dir="ltr"
                role="img"
                aria-label={`Pacific ocean temperature gauge showing ${latestOni.phase} at ${latestOni.anomaly > 0 ? '+' : ''}${latestOni.anomaly.toFixed(1)} degrees Celsius anomaly`}
                className="relative pt-[8px] pb-[4px]"
              >
                <div
                  aria-hidden="true"
                  className="h-[14px] w-full rounded-full bg-gradient-to-r from-[#1A73E8] via-[#34A853] via-50% to-[#EA4335]"
                />
                <div
                  aria-hidden="true"
                  style={{ left: `${gaugePercent}%` }}
                  className="absolute top-[3px] -translate-x-1/2 w-[24px] h-[24px] rounded-full bg-[#FFFFFF] ring-4 ring-[#1D2433] shadow-sm"
                />
                <div className="mt-[12px] flex items-center justify-between text-[12px] sm:text-[13px] font-medium text-[#4A5568]">
                  <span>Cooler (La Niña)</span>
                  <span>Near normal</span>
                  <span>Warmer (El Niño)</span>
                </div>
              </div>

              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                Even after Pacific ocean heat peaks, impacts linger for months across rivers, dry soil, crops, reservoirs, and local power supplies. That is why this directory covers both immediate emergency help and longer-term local recovery.
              </p>
            </div>
          </section>
        )}

        <section aria-labelledby="stronger-extremes-heading" className="space-y-[8px] sm:space-y-[10px]">
          <h2
            id="stronger-extremes-heading"
            className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]"
          >
            Why extremes are getting stronger
          </h2>
          <div className="space-y-[10px] text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
            <p>
              Oceans have absorbed most of the extra heat trapped by greenhouse gases, raising the starting temperature for every El Niño and La Niña. Warmer seas feed more energy into cyclones and storms, while warmer air holds more moisture and turns rain bands into heavier downpours that overwhelm local drains.
            </p>
            <p>
              In drying regions, hotter air pulls moisture out of soil and bushland much faster, drying out landscapes earlier in the year and pushing heatwaves and fire danger higher, making clear local warnings and easy-to-find support more important than ever.
            </p>
          </div>
        </section>

        <section aria-labelledby="everyday-life-heading" className="space-y-[8px] sm:space-y-[10px]">
          <h2
            id="everyday-life-heading"
            className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]"
          >
            How severe weather folds into everyday life
          </h2>
          <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
            Floods, heat, and drought never stay separate from daily life. They fold straight into rent stress, lost work, higher food prices, power outages, and crowded temporary housing. During high-stress periods, domestic and family violence, homelessness, food pressure, and health strain often rise while families and neighbours lean on each other to get through. That is why this directory puts shelters, women&apos;s and domestic violence support, homelessness lines, and food relief right alongside weather warnings.
          </p>
        </section>
      </div>
    </div>
  );
}
