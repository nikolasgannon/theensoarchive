import { getEmergencyContacts } from '../data/countries';
import { getUiStrings } from '../i18n/ui';
import type { UserSettings } from '../types';
import { GlobeIcon } from './CategoryIcons';

export type ActiveNavSection = 'relief' | 'weather' | 'enso-guide' | 'about';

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
  const ui = getUiStrings(settings?.language);

  const locationLabel = settings
    ? settings.city.trim()
      ? `${settings.city.trim()}, ${settings.country}`
      : settings.country
    : ui['location.choose'];

  const navItems: { id: ActiveNavSection; label: string }[] = [
    { id: 'relief', label: ui['nav.relief'] },
    { id: 'weather', label: ui['nav.weather'] },
    { id: 'enso-guide', label: ui['nav.ensoGuide'] },
    { id: 'about', label: ui['nav.about'] },
  ];

  return (
    <div className="w-full sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-md shadow-[0_1px_12px_rgba(21,101,216,0.06)]">
      <header className="max-w-[1080px] mx-auto min-h-[58px] sm:min-h-[68px] px-[16px] sm:px-[24px] py-[8px] sm:py-[10px] flex items-center justify-between gap-[8px] sm:gap-[16px]">
        <div className="flex items-center gap-[16px] lg:gap-[32px] min-w-0">
          <button
            type="button"
            onClick={() => onSelectNav('relief')}
            aria-label="The ENSO Archive"
            translate="no"
            className="inline-flex items-center py-[4px] font-heading text-[18px] sm:text-[20px] font-extrabold leading-none tracking-[-0.02em] text-[#1D2433] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1565D8] transition-colors text-start"
          >
            <span className="sm:hidden">ENSO Archive</span>
            <span className="hidden sm:inline">The ENSO Archive</span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-[6px]">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center h-[38px] px-[16px] rounded-full text-[15px] leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#E8F0FE] text-[#174EA6] font-semibold'
                      : 'bg-transparent text-[#4A5568] font-medium hover:bg-[#F1F5FB] hover:text-[#1D2433]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-[6px] sm:gap-[8px] min-w-0 shrink-0">
          <button
            type="button"
            onClick={onOpenSetup}
            aria-label={`${locationLabel}, edit location and language`}
            title={`${locationLabel}, edit location and language`}
            className="inline-flex items-center gap-[6px] sm:gap-[8px] h-[38px] sm:h-[40px] px-[10px] sm:px-[14px] bg-[#F1F5FB] hover:bg-[#E8F0FE] rounded-full text-[13px] sm:text-[14px] font-medium leading-none text-[#1D2433] max-w-[132px] sm:max-w-[240px] cursor-pointer transition-colors"
          >
            <span className="text-[#1565D8] shrink-0">
              <GlobeIcon />
            </span>
            <span className="truncate">{locationLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenMyList}
            className="inline-flex items-center gap-[6px] sm:gap-[8px] h-[38px] sm:h-[40px] px-[12px] sm:px-[16px] bg-[#E8F0FE] hover:bg-[#D2E3FC] rounded-full text-[13px] sm:text-[14px] font-semibold leading-none text-[#174EA6] whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums"
          >
            <span>{ui['nav.myList']}</span>
            <span className="inline-flex items-center justify-center min-w-[20px] sm:min-w-[22px] h-[20px] sm:h-[22px] px-[5px] sm:px-[6px] rounded-full bg-[#FFFFFF] text-[#174EA6] text-[12px] sm:text-[13px] font-bold">
              {savedCount}
            </span>
          </button>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-[6px] px-[16px] pb-[8px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNav(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center h-[32px] px-[12px] rounded-full text-[13px] leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#E8F0FE] text-[#174EA6] font-semibold'
                  : 'bg-[#F1F5FB] text-[#4A5568] font-medium'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {showEmergencyBar && settings && (
        <div
          role="region"
          aria-label="Official emergency numbers"
          className="w-full bg-transparent pt-[2px] pb-[8px] sm:pb-[12px]"
        >
          <div className="max-w-[1080px] mx-auto px-[16px] sm:px-[24px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="w-max sm:w-full mx-auto flex flex-nowrap sm:flex-wrap items-center justify-center gap-[6px] sm:gap-[10px]">
              {emergencyContacts.map((contact, idx) => {
                const digitsOnly = contact.number.replace(/[^0-9+]/g, '');
                const isDialable = digitsOnly.length >= 3;
                const isPrimary = idx === 0;
                const pillClasses = isPrimary
                  ? 'inline-flex items-center gap-[6px] sm:gap-[8px] px-[12px] sm:px-[16px] py-[6px] sm:py-[8px] rounded-full bg-[#FFF2F0] hover:bg-[#FFE3DF] text-[12px] sm:text-[14px] leading-none whitespace-nowrap shrink-0 transition-colors'
                  : 'inline-flex items-center gap-[6px] sm:gap-[8px] px-[12px] sm:px-[16px] py-[6px] sm:py-[8px] rounded-full bg-[#F4F7FC] hover:bg-[#E8F0FE] text-[12px] sm:text-[14px] leading-none whitespace-nowrap shrink-0 transition-colors';

                if (isDialable) {
                  return (
                    <a
                      key={`${contact.label}-${contact.number}`}
                      href={`tel:${digitsOnly}`}
                      className={`${pillClasses} no-underline`}
                    >
                      <span className="font-medium text-[#4A5568]">{contact.label}</span>
                      <span
                        dir="ltr"
                        translate="no"
                        className={`font-bold tabular-nums ${
                          isPrimary ? 'text-[#B3261E]' : 'text-[#174EA6]'
                        }`}
                      >
                        {contact.number}
                      </span>
                    </a>
                  );
                }

                return (
                  <span key={`${contact.label}-${contact.number}`} className={pillClasses}>
                    <span className="font-medium text-[#4A5568]">{contact.label}</span>
                    <span dir="ltr" translate="no" className="font-bold text-[#1D2433] tabular-nums">
                      {contact.number}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
