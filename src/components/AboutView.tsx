interface AboutViewProps {
  onReturnToRelief: () => void;
}

export function AboutView({ onReturnToRelief }: AboutViewProps) {
  return (
    <main className="w-full px-[16px] lg:px-[32px] py-[24px] lg:py-[32px] text-start">
      <div className="max-w-[760px] bg-[#FFFFFF] space-y-[16px]">
        <h1 className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315]">
          About The ENSO Archive
        </h1>

        <p className="text-[14px] font-normal leading-[1.5] text-[#111315]">
          The ENSO Archive is a global public-interest relief directory and climate education hub built for people and communities facing severe weather linked to the El Niño–Southern Oscillation (ENSO) cycle.
        </p>

        <p className="text-[14px] font-normal leading-[1.5] text-[#111315]">
          Severe floods, cyclones, droughts, bushfires, and heatwaves require calm, fast, and reliable information. Our directory routes people to local municipal recovery centres first, followed by state or provincial disaster authorities, national government agencies, Red Cross and Red Crescent societies, and established international humanitarian agencies.
        </p>

        <h2 className="pt-[8px] font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111315]">
          Verification standards
        </h2>

        <p className="text-[14px] font-normal leading-[1.5] text-[#111315]">
          Every relief listing and update source in The ENSO Archive is limited strictly to verified government emergency agencies, statutory disaster recovery authorities, national Red Cross and Red Crescent societies, meteorological services (including NOAA, NASA Earth Observatory, and the Bureau of Meteorology), and established humanitarian organisations (IFRC, UN OCHA, World Food Programme, Direct Relief, WHO, and UNHCR). We never list commercial directories or unverified blogs.
        </p>

        <h2 className="pt-[8px] font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111315]">
          Privacy and zero-login design
        </h2>

        <p className="text-[14px] font-normal leading-[1.5] text-[#111315]">
          Your saved location, language preference, and My List bookmarks are stored locally in your browser. No account creation, sign-in, or personal tracking is required. Device geolocation is strictly opt-in and only requested when you select Get your location to estimate travel times.
        </p>

        <div className="pt-[16px] border-t border-[#DFE2E6]">
          <button
            type="button"
            onClick={onReturnToRelief}
            className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
            <span>Return to Relief directory</span>
          </button>
        </div>
      </div>
    </main>
  );
}
