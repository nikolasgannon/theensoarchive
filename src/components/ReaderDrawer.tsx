import { useEffect, useRef, useState } from 'react';
import { ENSO_TOPICS, getRegionalRisk } from '../data/ensoGuide';
import type { EnsoTopic, UpdateItem, UserSettings } from '../types';
import {
  buildTopicLanguagePrompt,
  buildUpdateLanguagePrompt,
  buildUpdateShareText,
  copyTextToClipboard,
  shareOrCopyLink,
} from '../utils/share';
import { useDialogFocus } from '../utils/useDialogFocus';
import { ShareIcon } from './CategoryIcons';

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
  const aiPromptsEnabled = Boolean(settings.aiPromptsEnabled);
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useDialogFocus(Boolean(content), panelRef);

  useEffect(() => {
    setCopiedShare(false);
    setCopiedPrompt(false);
  }, [content]);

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
      className="fixed inset-0 z-50 bg-[#1D2433]/35 backdrop-blur-[2px] flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="w-full max-w-[680px] h-full bg-[#FFFFFF] sm:rounded-s-[28px] shadow-[-12px_0_40px_rgba(29,36,51,0.16)] flex flex-col text-start overflow-hidden"
      >
        <div className="bg-[#F7FAFF] px-[24px] py-[16px] flex items-center justify-between gap-[16px]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-[6px] h-[38px] px-[14px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="w-[38px] h-[38px] rounded-full flex items-center justify-center bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[20px] leading-none text-[#4A5568] hover:text-[#1D2433] cursor-pointer transition-colors"
          >
            ×
          </button>
        </div>

        <article className="flex-1 fast-scroll p-[24px] sm:p-[32px] space-y-[24px]">
          {content.kind === 'enso' ? (
            <>
              <header className="space-y-[10px]">
                <h2
                  id="reader-drawer-title"
                  className="font-heading text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1D2433]"
                >
                  {content.topic.title}
                </h2>
                <p className="text-[16px] leading-[1.55] text-[#4A5568]">
                  {content.topic.summary}
                </p>
              </header>

              <section className="bg-[#EEF4FF] rounded-[22px] p-[22px] space-y-[8px]">
                <h3 className="font-heading text-[17px] font-bold leading-[1.3] text-[#174EA6]">
                  What this usually means for {settings.city ? `${settings.city}, ${regionalRisk.regionLabel}` : regionalRisk.regionLabel}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#1D2433]">
                  {regionalRiskText}
                </p>
              </section>

              <div className="space-y-[24px]">
                {content.topic.sections.map((section) => (
                  <section key={section.heading} className="space-y-[12px]">
                    <h3 className="font-heading text-[19px] font-bold leading-[1.3] text-[#1D2433]">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-[15px] leading-[1.6] text-[#1D2433]">
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              {aiPromptsEnabled && (
                <div className="bg-[#EEF4FF] rounded-[18px] p-[18px] space-y-[10px]">
                  <p className="text-[14px] leading-[1.5] text-[#1D2433]">
                    Want to paste this guide into your own AI tool for translation or short-term planning in {settings.language}?
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      await copyTextToClipboard(
                        buildTopicLanguagePrompt(content.topic, regionalRiskText, settings),
                      );
                      setCopiedPrompt(true);
                      setTimeout(() => setCopiedPrompt(false), 2500);
                    }}
                    className="inline-flex items-center h-[38px] px-[16px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer transition-colors"
                  >
                    {copiedPrompt
                      ? `Prompt copied in ${settings.language} ✓`
                      : `Copy AI prompt (${settings.language})`}
                  </button>
                </div>
              )}

              <nav aria-label="Other ENSO Guide topics" className="pt-[12px] space-y-[12px]">
                <h3 className="font-heading text-[17px] font-bold leading-[1.3] text-[#1D2433]">
                  Other ENSO Guide topics
                </h3>
                <div className="space-y-[8px]">
                  {ENSO_TOPICS.filter((t) => t.id !== content.topic.id).map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSwitchTopic(topic)}
                      className="w-full text-start px-[18px] py-[14px] rounded-[16px] bg-[#F4F7FC] hover:bg-[#E8F0FE] transition-colors flex items-center justify-between gap-[12px] cursor-pointer"
                    >
                      <span className="text-[15px] font-semibold text-[#174EA6]">
                        {topic.title}
                      </span>
                      <span aria-hidden="true" className="inline-block rtl:rotate-180 text-[16px] text-[#1565D8]">→</span>
                    </button>
                  ))}
                </div>
              </nav>
            </>
          ) : (
            <>
              <header className="space-y-[10px]">
                <h2
                  id="reader-drawer-title"
                  className="font-heading text-[24px] font-extrabold leading-[1.25] tracking-[-0.015em] text-[#1D2433]"
                >
                  {content.item.title}
                </h2>
                <p className="text-[14px] font-medium leading-[1.5] text-[#4A5568]">
                  Published by {content.item.source} on {content.item.formattedDate}.
                </p>
              </header>

              <div className="space-y-[16px]">
                {content.item.body.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-[1.6] text-[#1D2433]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-[8px] space-y-[14px]">
                <a
                  href={content.item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center h-[44px] px-[22px] bg-[#1565D8] text-[#FFFFFF] rounded-full text-[15px] font-semibold no-underline hover:bg-[#1152B3] transition-colors"
                >
                  Open original report on {content.item.source} ↗
                </a>

                <div className="bg-[#EEF4FF] rounded-[18px] p-[18px] space-y-[10px]">
                  <p className="text-[14px] leading-[1.5] text-[#1D2433]">
                    {aiPromptsEnabled
                      ? `Share this report or copy a safety-first prompt in ${settings.language} to plan your short-term next steps.`
                      : 'Share this official weather report and link with family, neighbours, or community groups.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-[10px]">
                    <button
                      type="button"
                      onClick={async () => {
                        await shareOrCopyLink({
                          title: content.item.title,
                          text: buildUpdateShareText(content.item),
                          url: content.item.url,
                        });
                        setCopiedShare(true);
                        setTimeout(() => setCopiedShare(false), 2500);
                      }}
                      className="inline-flex items-center gap-[6px] h-[38px] px-[16px] rounded-full bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[14px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
                    >
                      <ShareIcon />
                      <span>{copiedShare ? 'Link and info copied ✓' : 'Share report'}</span>
                    </button>
                    {aiPromptsEnabled && (
                      <button
                        type="button"
                        onClick={async () => {
                          await copyTextToClipboard(buildUpdateLanguagePrompt(content.item, settings));
                          setCopiedPrompt(true);
                          setTimeout(() => setCopiedPrompt(false), 2500);
                        }}
                        className="inline-flex items-center h-[38px] px-[16px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer transition-colors"
                      >
                        {copiedPrompt
                          ? `Prompt copied in ${settings.language} ✓`
                          : `Copy AI prompt (${settings.language})`}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
