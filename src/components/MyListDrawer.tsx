import { useEffect, useState } from 'react';
import type { ReliefService } from '../types';
import { ClockIcon, PinIcon, ShareIcon } from './CategoryIcons';

interface MyListDrawerProps {
  isOpen: boolean;
  savedServices: ReliefService[];
  onClose: () => void;
  onRemoveService: (serviceId: string) => void;
  onClearAll: () => void;
}

export function MyListDrawer({
  isOpen,
  savedServices,
  onClose,
  onRemoveService,
  onClearAll,
}: MyListDrawerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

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
    const shareText = `${service.name} (${service.organisation})\n${service.url}`;
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Fallback if clipboard API unavailable
    }
    setCopiedId(service.id);
    setTimeout(() => setCopiedId((prev) => (prev === service.id ? null : prev)), 2000);
  }

  async function handleCopyAll() {
    const text = savedServices
      .map(
        (s) =>
          `${s.name}\n${s.organisation}\n${s.locationText}\n${s.hours}\n${s.url}`,
      )
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore if clipboard blocked
    }
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-list-drawer-title"
      className="fixed inset-0 z-50 bg-[#111315]/40 flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[480px] h-full bg-[#F4F5F7] border-s border-[#DFE2E6] flex flex-col text-start">
        <div className="bg-[#FFFFFF] border-b border-[#DFE2E6] px-[24px] py-[16px] flex items-center justify-between gap-[16px]">
          <h2
            id="my-list-drawer-title"
            className="font-heading text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111315]"
          >
            My List
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close My List"
            className="w-[36px] h-[36px] rounded-[8px] flex items-center justify-center bg-transparent hover:bg-[#F4F5F7] text-[18px] leading-none text-[#4B5056] hover:text-[#111315] cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="flex-1 fast-scroll p-[24px] space-y-[12px]">
          <p className="text-[14px] font-normal leading-[1.5] text-[#4B5056]">
            Saved services are stored privately on this device with no account or sign-in required.
          </p>

          {savedServices.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#DFE2E6] rounded-[12px] p-[24px]">
              <p className="text-[14px] font-normal leading-[1.5] text-[#111315]">
                You have not saved any services yet. Select the + icon on any relief listing to keep it here for quick offline reference or sharing.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-[12px] py-[4px]">
                <button
                  type="button"
                  onClick={handleCopyAll}
                  className="text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
                >
                  {copiedAll ? 'Copied full list' : 'Copy full list'}
                </button>
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-[14px] font-normal leading-[1.5] text-[#4B5056] underline underline-offset-4 cursor-pointer hover:text-[#111315]"
                >
                  Clear all
                </button>
              </div>

              <div className="flex flex-col gap-[12px]">
                {savedServices.map((service) => (
                  <article
                    key={service.id}
                    className="scroll-item bg-[#FFFFFF] border border-[#DFE2E6] rounded-[12px] p-[24px] space-y-[12px]"
                  >
                    <div className="flex items-start justify-between gap-[12px]">
                      <a
                        href={service.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#4A2545] underline underline-offset-4 hover:text-[#113619]"
                      >
                        {service.name}
                      </a>
                    </div>

                    <p className="text-[14px] font-normal leading-[1.5] text-[#4B5056]">
                      {service.organisation}
                    </p>

                    <div className="space-y-[6px] text-[14px] font-normal leading-[1.5] text-[#111315]">
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#4B5056]"><PinIcon /></span>
                        <span>{service.locationText}</span>
                      </div>
                      <div className="flex items-start gap-[8px]">
                        <span className="mt-[3px] text-[#4B5056]"><ClockIcon /></span>
                        <span>{service.hours}</span>
                      </div>
                    </div>

                    <div className="pt-[12px] border-t border-[#DFE2E6] flex items-center justify-between gap-[12px]">
                      <button
                        type="button"
                        onClick={() => handleCopySingle(service)}
                        className="inline-flex items-center gap-[6px] text-[14px] font-normal leading-[1.5] text-[#4A2545] underline underline-offset-4 cursor-pointer hover:text-[#113619]"
                      >
                        <ShareIcon />
                        <span>{copiedId === service.id ? 'Link copied' : 'Copy link'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveService(service.id)}
                        aria-label={`Remove ${service.name} from My List`}
                        className="text-[14px] font-normal leading-[1.5] text-[#4B5056] underline underline-offset-4 cursor-pointer hover:text-[#111315]"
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
