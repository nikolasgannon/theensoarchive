import { getEmergencyContacts } from '../data/countries';
import type { UserSettings } from '../types';
import { GlobeIcon } from './CategoryIcons';

export type ActiveNavSection = 'relief' | 'enso-guide' | 'updates' | 'about';

interface HeaderProps {
  settings: UserSettings | null;
  activeNav: ActiveNavSection;
  savedCount: number;
  onSelectNav: (section: ActiveNavSection) => void;
  onOpenMyList: () => void;
  onOpenSetup: () => void;
}

export function Header({
  settings,
  activeNav,
  savedCount,
  onSelectNav,
  onOpenMyList,
  onOpenSetup,
}: HeaderProps) {
  const emergencyContacts = settings ? getEmergencyContacts(settings.country) : [];
  const showEmergencyBar = Boolean(settings && settings.country !== 'Global' && emergencyContacts.length > 0);

  const navItems: { id: ActiveNavSection; label: string }[] = [
    { id: 'relief', label: 'Relief' },
    { id: 'enso-guide', label: 'ENSO Guide' },
    { id: 'updates', label: 'Updates' },
    { id: 'about', label: 'About' },
  ];

  return (
    <div className="w-full">
      <header className="w-full bg-[#FFFFFF] border-b border-[#DFE2E6] h-[68px] px-[16px] lg:px-[32px] flex items-center justify-between gap-[24px]">
        <div className="flex items-center gap-[32px] lg:gap-[48px] min-w-0">
          <button
            type="button"
            onClick={() => onSelectNav('relief')}
            className="inline-flex items-center py-0 font-heading text-[18px] font-bold leading-none tracking-[-0.015em] text-[#113619] whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-[6px] text-start"
          >
            The ENSO Archive
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-[32px] lg:gap-[36px]">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center py-0 text-[14px] leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#113619] font-semibold underline decoration-2 underline-offset-[6px]'
                      : 'text-[#4B5056] font-normal hover:text-[#4A2545] hover:underline underline-offset-[6px]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Clean inline controls with soft hover states */}
        <div className="flex items-center gap-[10px] shrink-0">
          <button
            type="button"
            onClick={onOpenMyList}
            className="inline-flex items-center h-[36px] px-[12px] bg-transparent hover:bg-[#F4F5F7] rounded-[8px] text-[14px] font-medium leading-none text-[#4A2545] hover:underline underline-offset-[6px] whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums"
          >
            My List ({savedCount})
          </button>

          <button
            type="button"
            onClick={onOpenSetup}
            aria-label="Edit location and language"
            title="Edit location and language"
            className="w-[36px] h-[36px] flex items-center justify-center bg-transparent hover:bg-[#F4F5F7] rounded-[8px] text-[#111315] hover:text-[#4A2545] shrink-0 cursor-pointer transition-colors"
          >
            <GlobeIcon />
          </button>
        </div>
      </header>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-[20px] px-[16px] py-[12px] bg-[#FFFFFF] border-b border-[#DFE2E6] overflow-x-auto"
      >
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNav(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center py-0 text-[14px] leading-none whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'text-[#113619] font-semibold underline decoration-2 underline-offset-[6px]'
                  : 'text-[#4B5056] font-normal'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Deeper forest green (#0B2511) emergency bar separating cleanly from the #113619 hero below */}
      {showEmergencyBar && settings && (
        <div
          role="region"
          aria-label="Official emergency numbers"
          className="w-full bg-[#0B2511] text-[#FFFFFF] py-[10px] px-[16px] lg:px-[32px] text-[14px] leading-[1.5]"
        >
          <div className="flex flex-wrap items-baseline gap-x-[32px] gap-y-[6px]">
            {emergencyContacts.map((contact) => {
              const digitsOnly = contact.number.replace(/[^0-9+]/g, '');
              const isDialable = digitsOnly.length >= 3;
              return (
                <span
                  key={`${contact.label}-${contact.number}`}
                  className="inline-flex items-baseline gap-[6px] whitespace-nowrap text-[14px] leading-[1.5]"
                >
                  <span className="font-normal text-[#FFFFFF]/90">{contact.label}</span>
                  {isDialable ? (
                    <a
                      href={`tel:${digitsOnly}`}
                      dir="ltr"
                      className="text-[14px] leading-[1.5] font-semibold underline underline-offset-4 text-[#FFFFFF] hover:text-[#F6C8AE] tabular-nums"
                    >
                      {contact.number}
                    </a>
                  ) : (
                    <span dir="ltr" className="text-[14px] leading-[1.5] font-semibold text-[#FFFFFF]">
                      {contact.number}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
