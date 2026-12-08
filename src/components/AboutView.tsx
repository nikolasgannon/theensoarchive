interface AboutViewProps {
  onReturnToRelief: () => void;
}

export function AboutView({ onReturnToRelief }: AboutViewProps) {
  return (
    <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] py-[40px] sm:py-[56px] text-start">
      <div className="bg-[#FFFFFF] rounded-[28px] p-[28px] sm:p-[40px] shadow-[0_6px_28px_rgba(29,36,51,0.06)] space-y-[24px]">
        <div className="space-y-[14px] max-w-[740px]">
          <h1 className="font-heading text-[28px] sm:text-[32px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1D2433]">
            About The ENSO Archive
          </h1>

          <p className="text-[15px] leading-[1.6] text-[#1D2433]">
            The ENSO Archive was built in response to one of the strongest El Niño events on record, expected to hit communities across the globe hard leading into next year.
          </p>

          <p className="text-[15px] leading-[1.6] text-[#4A5568]">
            Started by{' '}
            <a
              href="https://www.nikolasgannon.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#174EA6] underline underline-offset-4 hover:text-[#1565D8]"
            >
              Nikolas Gannon
            </a>{' '}
            in collaboration with National Geographic Young Explorer{' '}
            <a
              href="https://thewildlifefocus.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#174EA6] underline underline-offset-4 hover:text-[#1565D8]"
            >
              Erfan Firouzi
            </a>
            , this project grew out of months of discussing the real-world impacts of El Niño while planning a film project together.
          </p>

          <p className="text-[15px] leading-[1.6] text-[#4A5568]">
            As extreme ocean warmth drives severe floods, landslides, prolonged drought, bushfires, heatwaves, and power or food disruptions on different continents at the same time, people need fast access to real local support without digging through clunky websites. We point people to local council and municipal services first, followed by regional and national agencies, Red Cross and Red Crescent societies, and established international humanitarian organisations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
          <div className="bg-[#F7FAFF] rounded-[20px] p-[22px] space-y-[8px]">
            <h2 className="font-heading text-[18px] font-bold leading-[1.3] text-[#1D2433]">
              Where the information comes from
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#4A5568]">
              Every service and live update comes strictly from official government emergency agencies, meteorological services (including NOAA, NASA Earth Observatory, and the Bureau of Meteorology), National Red Cross and Red Crescent societies, GDACS, and UN OCHA ReliefWeb. We never list commercial directories or unverified blogs.
            </p>
          </div>

          <div className="bg-[#F7FAFF] rounded-[20px] p-[22px] space-y-[8px]">
            <h2 className="font-heading text-[18px] font-bold leading-[1.3] text-[#1D2433]">
              Private by default
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#4A5568]">
              Your chosen place, language, and My List bookmarks stay right in your browser with no account or sign-in needed. Device location is opt-in and only requested when you tap Get your location to estimate travel times.
            </p>
          </div>
        </div>

        <section
          aria-labelledby="open-source-heading"
          className="bg-[#ECF7F0] rounded-[22px] p-[24px] space-y-[12px]"
          data-testid="about-open-source-section"
        >
          <h2
            id="open-source-heading"
            className="font-heading text-[19px] font-bold leading-[1.3] text-[#145C2E]"
          >
            Free, open source, and community built
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#1D2433]">
            The ENSO Archive is a free, open-source tool made to genuinely help people search for local support during severe weather. No paywalls, no ads, and no commercial listings.
          </p>
          <p className="text-[15px] leading-[1.6] text-[#4A5568]">
            Improvements are always welcome. If you know a verified council or community service we should add, spot an outdated number, or want to build new features, accessibility improvements, or language tools for review, you are invited to contribute.
          </p>
          <div className="pt-[4px] flex flex-wrap items-center gap-[10px]">
            <a
              href="https://github.com/nikolasgannon/ensoarchive-info"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[6px] h-[40px] px-[18px] rounded-full bg-[#137333] hover:bg-[#0F5C29] text-[#FFFFFF] text-[14px] font-semibold no-underline transition-colors"
            >
              <span>Contribute on GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/nikolasgannon/ensoarchive-info/issues/new/choose"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[6px] h-[40px] px-[18px] rounded-full bg-[#FFFFFF] hover:bg-[#E6F4EA] text-[#137333] text-[14px] font-semibold no-underline transition-colors"
            >
              <span>Suggest a service or feature</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <div className="pt-[4px]">
          <button
            type="button"
            onClick={onReturnToRelief}
            className="inline-flex items-center gap-[8px] h-[44px] px-[22px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[15px] font-semibold cursor-pointer transition-colors"
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
            <span>Back to Relief directory</span>
          </button>
        </div>
      </div>
    </div>
  );
}
