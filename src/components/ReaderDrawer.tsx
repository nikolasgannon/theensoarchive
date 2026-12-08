import { useEffect } from 'react';
import { ENSO_TOPICS, getRegionalRisk } from '../data/ensoGuide';
import type { EnsoTopic, UpdateItem, UserSettings } from '../types';

export type ReaderContent =
  | { kind: 'enso'; topic: EnsoTopic }
  | { kind: 'update'; item: UpdateItem }
  | null;

interface ReaderDrawerProps {
  content: ReaderContent;
  settings: UserSettings;
  onClose: () => void;
  onSwitchTopic: (topic: EnsoTopic) => void;
}

export function ReaderDrawer({
  content,
  settings,
  onClose,
  onSwitchTopic,
}: ReaderDrawerProps) {
  useEffect(() => {
    if (!content) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  const regionalRisk = getRegionalRisk(settings.country);

  const regionalRiskText =
    content.kind === 'enso'
      ? content.topic.id === 'el-nino'
        ? regionalRisk.elNino
        : content.topic.id === 'la-nina'
          ? regionalRisk.laNina
          : content.topic.id === 'enso-neutral'
            ? regionalRisk.ensoNeutral
            : regionalRisk.climateIntensification
      : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-drawer-title"
      className="fixed inset-0 z-50 bg-[#111315]/40 flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[680px] h-full bg-[#FFFFFF] border-s border-[#DFE2E6] flex flex-col text-start">
        <div className="bg-[#FFFFFF] border-b border-[#DFE2E6] px-[24px] py-[16px] flex items-center justify-between gap-[16px]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
            <span>Back to archive</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="w-[36px] h-[36px] rounded-[8px] flex items-center justify-center bg-transparent hover:bg-[#F4F5F7] text-[18px] leading-none text-[#4B5056] hover:text-[#111315] cursor-pointer"
          >
            ×
          </button>
        </div>

        <article className="flex-1 overflow-y-auto p-[24px] sm:p-[32px] space-y-[24px]">
          {content.kind === 'enso' ? (
            <>
              <header className="space-y-[12px] pb-[16px] border-b border-[#DFE2E6]">
                <h2
                  id="reader-drawer-title"
                  className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315]"
                >
                  {content.topic.title}
                </h2>
                <p className="text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                  {content.topic.summary}
                </p>
              </header>

              {/* Localised seasonal risk section for user's saved country */}
              <section className="bg-[#F4F5F7] rounded-[12px] p-[20px] space-y-[8px]">
                <h3 className="font-heading text-[14px] font-semibold leading-[1.5] text-[#113619]">
                  Seasonal risks for {settings.city ? `${settings.city} | ${regionalRisk.regionLabel}` : regionalRisk.regionLabel}
                </h3>
                <p className="text-[14px] font-normal leading-[1.5] text-[#111315]">
                  {regionalRiskText}
                </p>
              </section>

              <div className="space-y-[24px]">
                {content.topic.sections.map((section) => (
                  <section key={section.heading} className="space-y-[14px]">
                    <h3 className="font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111315]">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-[14px] font-normal leading-[1.5] text-[#111315]">
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              {/* Clean switcher across the 4 ENSO Guide topics */}
              <nav
                aria-label="Other ENSO Guide topics"
                className="pt-[24px] border-t border-[#DFE2E6] space-y-[10px]"
              >
                <div className="font-heading text-[14px] font-semibold leading-[1.5] text-[#111315]">
                  Continue reading
                </div>
                <div className="space-y-[6px]">
                  {ENSO_TOPICS.filter((t) => t.id !== content.topic.id).map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSwitchTopic(topic)}
                      className="w-full text-start px-[14px] py-[12px] rounded-[10px] bg-[#F7F8FA] hover:bg-[#FFFFFF] border border-transparent hover:border-[#DFE2E6] hover:shadow-[0_2px_8px_rgba(17,19,21,0.06)] transition-all flex items-center justify-between gap-[12px] cursor-pointer"
                    >
                      <span className="text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4">
                        {topic.title}
                      </span>
                      <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[14px] text-[#4A2545]">→</span>
                    </button>
                  ))}
                </div>
              </nav>
            </>
          ) : (
            <>
              <header className="space-y-[12px] pb-[16px] border-b border-[#DFE2E6]">
                <h2
                  id="reader-drawer-title"
                  className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315]"
                >
                  {content.item.title}
                </h2>
                <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[4px] text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                  <span>{content.item.source}</span>
                  <span>{content.item.formattedDate}</span>
                </div>
              </header>

              <div className="space-y-[16px]">
                {content.item.body.map((paragraph) => (
                  <p key={paragraph} className="text-[14px] font-normal leading-[1.5] text-[#111315]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-[16px] border-t border-[#DFE2E6]">
                <a
                  href={content.item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-[18px] py-[10px] bg-[#113619] text-[#FFFFFF] rounded-[8px] text-[14px] font-semibold leading-[1.5] hover:bg-[#1B4D25] transition-colors"
                >
                  Open original report on {content.item.source} ↗
                </a>
              </div>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
