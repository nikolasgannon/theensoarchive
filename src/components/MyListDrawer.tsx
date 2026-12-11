import { useEffect, useRef, useState } from 'react';
import type { ReliefService, UserSettings } from '../types';
import {
  buildSavedListLanguagePrompt,
  buildSavedListShareText,
  buildServiceLanguagePrompt,
  buildServiceShareText,
  copyTextToClipboard,
  shareOrCopyLink,
} from '../utils/share';
import { useDialogFocus } from '../utils/useDialogFocus';
import { ClockIcon, PinIcon, ShareIcon } from './CategoryIcons';

interface MyListDrawerProps {
  isOpen: boolean;
  savedServices: ReliefService[];
  settings: UserSettings;
  onClose: () => void;
  onRemoveService: (serviceId: string) => void;
  onClearAll: () => void;
}

export function MyListDrawer({
  isOpen,
  savedServices,
  settings,
  onClose,
  onRemoveService,
  onClearAll,
}: MyListDrawerProps) {
  const aiPromptsEnabled = Boolean(settings.aiPromptsEnabled);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedAllPrompt, setCopiedAllPrompt] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useDialogFocus(isOpen, panelRef);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleCopySingle(service: ReliefService) {
    const shareText = buildServiceShareText(service, settings);
    await shareOrCopyLink({
      title: service.name,
      text: shareText,
      url: service.url,
    });
    setCopiedId(service.id);
    setTimeout(() => setCopiedId((prev) => (prev === service.id ? null : prev)), 2500);
  }

  async function handleCopyPrompt(service: ReliefService) {
    const promptText = buildServiceLanguagePrompt(service, settings);
    await copyTextToClipboard(promptText);
    setCopiedPromptId(service.id);
    setTimeout(() => setCopiedPromptId((prev) => (prev === service.id ? null : prev)), 2500);
  }

  async function handleCopyAll() {
    const text = buildSavedListShareText(savedServices, settings);
    await copyTextToClipboard(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  }

  async function handleCopyAllPrompt() {
    const promptText = buildSavedListLanguagePrompt(savedServices, settings);
    await copyTextToClipboard(promptText);
    setCopiedAllPrompt(true);
    setTimeout(() => setCopiedAllPrompt(false), 2500);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-list-drawer-title"
      className="fixed inset-0 z-50 bg-[#1D2433]/35 backdrop-blur-[2px] flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="w-full max-w-[480px] h-full bg-[#F7FAFF] sm:rounded-s-[28px] shadow-[-12px_0_40px_rgba(29,36,51,0.16)] flex flex-col text-start overflow-hidden"
      >
        <div className="bg-[#FFFFFF] px-[24px] py-[18px] flex items-center justify-between gap-[16px]">
          <h2
            id="my-list-drawer-title"
            className="font-heading text-[22px] font-extrabold leading-[1.2] text-[#1D2433]"
          >
            My List
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close My List"
            className="w-[38px] h-[38px] rounded-full flex items-center justify-center bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[20px] leading-none text-[#4A5568] hover:text-[#1D2433] cursor-pointer transition-colors"
          >
            ×
          </button>
        </div>

        <div className="flex-1 fast-scroll p-[24px] space-y-[16px]">
          <p className="text-[14px] leading-[1.55] text-[#4A5568]">
            Saved services stay privately on this device with no account or sign-in needed.
          </p>

          {savedServices.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-[22px] p-[24px]">
              <p className="text-[15px] leading-[1.55] text-[#1D2433]">
                You have not saved any services yet. Tap Save + on any relief listing to keep it here for quick reference or sharing.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-[10px]">
                <div className="flex flex-wrap items-center justify-between gap-[8px]">
                  <div className="flex flex-wrap items-center gap-[8px]">
                    <button
                      type="button"
                      onClick={handleCopyAll}
                      className={`h-[38px] px-[16px] rounded-full text-[14px] font-semibold cursor-pointer transition-colors ${
                        aiPromptsEnabled
                          ? 'bg-[#FFFFFF] hover:bg-[#E8F0FE] text-[#174EA6]'
                          : 'bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF]'
                      }`}
                    >
                      {copiedAll ? 'Copied full details ✓' : 'Copy full list'}
                    </button>
                    {aiPromptsEnabled && (
                      <button
                        type="button"
                        onClick={handleCopyAllPrompt}
                        className="h-[38px] px-[16px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer transition-colors"
                      >
                        {copiedAllPrompt
                          ? `Action prompt copied ✓`
                          : `Copy AI action plan (${settings.language})`}
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="h-[38px] px-[14px] rounded-full bg-[#FFFFFF] hover:bg-[#FDECEB] text-[14px] font-medium text-[#4A5568] hover:text-[#9A2B1D] cursor-pointer transition-colors"
                  >
                    Clear all
                  </button>
                </div>
                {aiPromptsEnabled && (
                  <p className="text-[13px] leading-[1.5] text-[#4A5568]">
                    The action-plan prompt nests all saved organisations and local emergency numbers with safety questions, a travel plan, and simple step-by-step contact guidance.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-[12px]">
                {savedServices.map((service) => (
                  <article
                    key={service.id}
                    className="scroll-item bg-[#FFFFFF] rounded-[22px] p-[22px] space-y-[12px]"
                  >
                    <a
                      href={service.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-heading text-[17px] font-bold leading-[1.3] text-[#174EA6] underline underline-offset-4 hover:text-[#1565D8]"
                    >
                      {service.name}
                    </a>

                    <p className="text-[14px] font-medium text-[#4A5568]">
                      {service.organisation}
                    </p>

                    <div className="space-y-[6px] text-[14px] leading-[1.5] text-[#1D2433]">
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#1565D8]"><PinIcon /></span>
                        <span>{service.locationText}</span>
                      </div>
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#1565D8]"><ClockIcon /></span>
                        <span>{service.hours}</span>
                      </div>
                    </div>

                    <div className="pt-[6px] flex flex-wrap items-center justify-between gap-[8px]">
                      <div className="flex flex-wrap items-center gap-[8px]">
                        <button
                          type="button"
                          onClick={() => handleCopySingle(service)}
                          className="inline-flex items-center gap-[6px] h-[36px] px-[14px] rounded-full bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[13px] font-semibold text-[#174EA6] cursor-pointer transition-colors"
                        >
                          <ShareIcon />
                          <span>{copiedId === service.id ? 'Copied ✓' : 'Share'}</span>
                        </button>
                        {aiPromptsEnabled && (
                          <button
                            type="button"
                            onClick={() => handleCopyPrompt(service)}
                            className="inline-flex items-center h-[36px] px-[14px] rounded-full bg-[#1565D8] hover:bg-[#1152B3] text-[13px] font-semibold text-[#FFFFFF] cursor-pointer transition-colors"
                          >
                            {copiedPromptId === service.id
                              ? 'Prompt copied ✓'
                              : `Copy AI prompt (${settings.language})`}
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveService(service.id)}
                        aria-label={`Remove ${service.name} from My List`}
                        className="h-[36px] px-[14px] rounded-full bg-transparent hover:bg-[#FDECEB] text-[14px] font-medium text-[#4A5568] hover:text-[#9A2B1D] cursor-pointer transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
