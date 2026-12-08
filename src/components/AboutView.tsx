interface AboutViewProps {
  aiPromptsEnabled: boolean;
  onToggleAiPrompts: () => void;
  onReturnToRelief: () => void;
}

export function AboutView({
  aiPromptsEnabled,
  onToggleAiPrompts,
  onReturnToRelief,
}: AboutViewProps) {
  return (
    <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] py-[40px] sm:py-[56px] text-start">
      <div className="bg-[#FFFFFF] rounded-[28px] p-[28px] sm:p-[40px] shadow-[0_6px_28px_rgba(29,36,51,0.06)] space-y-[24px]">
        <header className="space-y-[10px] max-w-[740px]">
          <h1 className="font-heading text-[28px] sm:text-[34px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#1D2433]">
            About The ENSO Archive
          </h1>
          <p className="text-[16px] leading-[1.6] text-[#4A5568]">
            Built in response to one of the strongest El Niño events on record heading into next year. A free public-interest directory helping communities find verified local support during floods, landslides, drought, heatwaves, and storms.
          </p>
        </header>

        <section
          aria-labelledby="open-source-heading"
          className="bg-[#ECF7F0] rounded-[22px] p-[24px] sm:p-[28px] space-y-[16px]"
          data-testid="about-open-source-section"
        >
          <div className="space-y-[10px] max-w-[780px]">
            <h2
              id="open-source-heading"
              className="font-heading text-[19px] font-bold leading-[1.3] text-[#145C2E]"
            >
              Free, open source, and community built
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#1D2433]">
              Started by{' '}
              <a
                href="https://www.nikolasgannon.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#145C2E] underline underline-offset-4 hover:text-[#0F5C29]"
              >
                Nikolas Gannon
              </a>{' '}
              in collaboration with National Geographic Young Explorer{' '}
              <a
                href="https://thewildlifefocus.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#145C2E] underline underline-offset-4 hover:text-[#0F5C29]"
              >
                Erfan Firouzi
              </a>
              , growing out of months of discussing the human impact of El Niño while planning a film project together.
            </p>
            <p className="text-[15px] leading-[1.6] text-[#2D4739]">
              No ads, no paywalls, and improvements are welcome. Suggest a verified local service, report a broken link, or fork the repository to propose features and fixes for review.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-[10px]">
            <a
              href="https://github.com/nikolasgannon/ensoarchive-info"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[6px] h-[42px] px-[18px] rounded-full bg-[#137333] hover:bg-[#0F5C29] text-[#FFFFFF] text-[14px] font-semibold no-underline whitespace-nowrap transition-colors"
            >
              <span>Contribute on GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/nikolasgannon/ensoarchive-info/issues/new/choose"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[6px] h-[42px] px-[18px] rounded-full bg-[#FFFFFF] hover:bg-[#E6F4EA] text-[#137333] text-[14px] font-semibold no-underline whitespace-nowrap transition-colors"
            >
              <span>Suggest a service or feature</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
          <section className="bg-[#F7FAFF] rounded-[22px] p-[22px] space-y-[8px]">
            <h2 className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]">
              Local help first
            </h2>
            <p className="text-[14px] leading-[1.6] text-[#4A5568]">
              We surface local council and municipal support first, followed by regional and national agencies, Red Cross and Red Crescent societies, and established international humanitarian organisations.
            </p>
          </section>

          <section className="bg-[#F7FAFF] rounded-[22px] p-[22px] space-y-[8px]">
            <h2 className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]">
              Where the information comes from
            </h2>
            <p className="text-[14px] leading-[1.6] text-[#4A5568]">
              Every service and weather update comes strictly from official government emergency agencies, meteorological services (NOAA, NASA Earth Observatory, and national weather offices), National Red Cross and Red Crescent societies, GDACS, and UN OCHA ReliefWeb.
            </p>
          </section>

          <section
            className="bg-[#F7FAFF] rounded-[22px] p-[22px] space-y-[10px]"
            data-testid="about-ai-stance-section"
          >
            <h2 className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]">
              Why AI is optional and never built in
            </h2>
            <p className="text-[14px] leading-[1.6] text-[#4A5568]">
              We understand the environmental and privacy impacts of AI, so we deliberately do not run or bury AI inside this interface. The directory works completely on its own with zero AI required.
            </p>
            <p className="text-[14px] leading-[1.6] text-[#4A5568]">
              For emergency situations where you have internet access and choose to enable it, we offer a simple opt-in copyable prompt. It is just a faster way to take full service details and local emergency numbers into your own AI tool to plan safe travel, organise contacts, and map out short-term goals step by step.
            </p>
            <div className="pt-[2px] flex flex-wrap items-center gap-[10px]">
              <button
                type="button"
                onClick={onToggleAiPrompts}
                data-testid="about-ai-toggle"
                className={`inline-flex items-center h-[36px] px-[16px] rounded-full text-[13px] font-semibold cursor-pointer transition-colors ${
                  aiPromptsEnabled
                    ? 'bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[#174EA6]'
                    : 'bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF]'
                }`}
              >
                {aiPromptsEnabled ? 'Turn off AI prompts' : 'Turn on AI prompts'}
              </button>
              <span className="text-[13px] font-medium text-[#5C667A]">
                {aiPromptsEnabled ? 'Currently on' : 'Currently off'}
              </span>
            </div>
          </section>

          <section className="bg-[#F7FAFF] rounded-[22px] p-[22px] space-y-[8px]">
            <h2 className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]">
              Private by default
            </h2>
            <p className="text-[14px] leading-[1.6] text-[#4A5568]">
              Your chosen location, language, AI prompt preference, and My List bookmarks stay right in your browser with no account or sign-in needed. Device location is opt-in and only requested when you tap Get your location to estimate travel times.
            </p>
          </section>
        </div>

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
