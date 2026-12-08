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
    <div className="w-full text-start">
      {/* Same soft top hero band and 1080px page rails as the main Relief page */}
      <section className="w-full bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] pt-[24px] sm:pt-[48px] pb-[16px] sm:pb-[20px]">
        <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] space-y-[8px] sm:space-y-[10px]">
          <h1 className="font-heading text-[26px] sm:text-[40px] font-extrabold leading-[1.18] sm:leading-[1.15] tracking-[-0.025em] text-[#1D2433]">
            About The ENSO Archive
          </h1>
          <p className="text-[15px] sm:text-[16px] leading-[1.55] sm:leading-[1.6] text-[#4A5568]">
            Built in response to the 2026–27 El Niño, one of the strongest events on record. We want to put as many free, verified local resources as possible in one place for floods, drought, heatwaves, storms, and the everyday pressures they bring.
          </p>
        </div>
      </section>

      <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] pt-[4px] sm:pt-[8px] pb-[40px] sm:pb-[56px] space-y-[28px] sm:space-y-[40px]">
        <div className="space-y-[22px] sm:space-y-[28px]">
          <section className="space-y-[6px] sm:space-y-[8px]">
            <h2 className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]">
              Everyday life and severe weather
            </h2>
            <div className="space-y-[10px] text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
              <p>
                Extreme weather never stays separate from everyday life. Floods, heat, drought, lost work, and cramped temporary housing put heavy stress on households, and everyday struggles fold straight back into how people survive a crisis.
              </p>
              <p>
                During high-stress periods, domestic and family violence, homelessness, food pressure, and health issues often rise sharply, while families, friends, and neighbours end up leaning on each other to get through. That is why this directory puts women&apos;s and domestic violence shelters, homelessness services, food relief, and accessible local support right alongside emergency weather agencies.
              </p>
            </div>
          </section>

          <section className="space-y-[6px] sm:space-y-[8px]">
            <h2 className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]">
              Local help first
            </h2>
            <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
              We show local council and neighbourhood support first, followed by state and national agencies, Red Cross and Red Crescent societies, and established international humanitarian organisations.
            </p>
          </section>

          <section className="space-y-[6px] sm:space-y-[8px]">
            <h2 className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]">
              Where the information comes from
            </h2>
            <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
              Every service and weather update comes from official government emergency agencies, weather services (NOAA, NASA Earth Observatory, and national weather offices), National Red Cross and Red Crescent societies, verified community shelter and food relief organisations, GDACS, and UN OCHA ReliefWeb.
            </p>
          </section>

          <section className="space-y-[6px] sm:space-y-[8px]">
            <h2 className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#1D2433]">
              Private by default
            </h2>
            <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
              Your location, language, AI prompt choice, and My List bookmarks stay in your browser with no account or sign-in needed. Device location is opt-in and only asked for when you tap Get your location to estimate travel times.
            </p>
          </section>
        </div>

        <div className="space-y-[16px] sm:space-y-[20px]">
          <section
            aria-labelledby="about-ai-heading"
            className="bg-[#EEF4FF] rounded-[24px] p-[20px] sm:p-[32px] space-y-[14px] sm:space-y-[18px]"
            data-testid="about-ai-stance-section"
          >
            <div className="space-y-[10px] sm:space-y-[12px]">
              <h2
                id="about-ai-heading"
                className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#174EA6]"
              >
                Why AI is optional and never built in
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#1D2433]">
                We understand the environmental and privacy impacts of AI, so we deliberately do not run or bury AI inside this interface. The directory works completely on its own with zero AI required.
              </p>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#4A5568]">
                For emergency situations where you have internet access and choose to turn it on, we offer a simple opt-in copyable prompt. It is just a faster way to take full service details and local emergency numbers into your own AI tool to plan safe travel, organise contacts, and map out short-term goals step by step.
              </p>
            </div>
            <div className="pt-[2px] flex flex-wrap items-center gap-[10px] sm:gap-[12px]">
              <button
                type="button"
                onClick={onToggleAiPrompts}
                data-testid="about-ai-toggle"
                className={`inline-flex items-center h-[38px] sm:h-[42px] px-[15px] sm:px-[18px] rounded-full text-[13px] sm:text-[14px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  aiPromptsEnabled
                    ? 'bg-[#FFFFFF] hover:bg-[#DCEBFF] text-[#174EA6]'
                    : 'bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF]'
                }`}
              >
                {aiPromptsEnabled ? 'Turn off AI prompts' : 'Turn on AI prompts'}
              </button>
              <span className="text-[14px] font-medium text-[#4A5568]">
                {aiPromptsEnabled ? 'Currently on' : 'Currently off'}
              </span>
            </div>
          </section>

          <section
            aria-labelledby="open-source-heading"
            className="bg-[#ECF7F0] rounded-[24px] p-[20px] sm:p-[32px] space-y-[14px] sm:space-y-[18px]"
            data-testid="about-open-source-section"
          >
            <div className="space-y-[10px] sm:space-y-[12px]">
              <h2
                id="open-source-heading"
                className="font-heading text-[19px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#145C2E]"
              >
                Free, open source, and community built
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#1D2433]">
                Started by{' '}
                <a
                  href="https://nikolasgannon.com.au"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#145C2E] no-underline hover:opacity-80 transition-opacity"
                >
                  Nikolas Gannon
                </a>{' '}
                in collaboration with National Geographic Young Explorer{' '}
                <a
                  href="https://thewildlifefocus.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#145C2E] no-underline hover:opacity-80 transition-opacity"
                >
                  Erfan Firouzi
                </a>
                , growing out of months of discussing the human impact of El Niño while planning a film project together.
              </p>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] sm:leading-[1.65] text-[#2D4739]">
                No ads, no paywalls, and improvements are welcome. Suggest a verified local service, report a broken link, or fork the repository to propose features and fixes for review.
              </p>
            </div>
            <div className="pt-[2px] flex flex-wrap items-center gap-[8px] sm:gap-[10px]">
              <a
                href="https://github.com/nikolasgannon/theensoarchive"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[6px] h-[38px] sm:h-[42px] px-[15px] sm:px-[18px] rounded-full bg-[#137333] hover:bg-[#0F5C29] text-[#FFFFFF] text-[13px] sm:text-[14px] font-semibold no-underline whitespace-nowrap transition-colors"
              >
                <span>Contribute on GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://github.com/nikolasgannon/theensoarchive/issues/new/choose"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[6px] h-[38px] sm:h-[42px] px-[15px] sm:px-[18px] rounded-full bg-[#FFFFFF] hover:bg-[#E6F4EA] text-[#137333] text-[13px] sm:text-[14px] font-semibold no-underline whitespace-nowrap transition-colors"
              >
                <span>Suggest a service or feature</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        </div>

        <div>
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
