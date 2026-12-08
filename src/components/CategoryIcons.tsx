import type { AccessFeatureType, CategoryId } from '../types';

/**
 * Bold, solid-filled 2-tone geometric civic icons (40px default, zero thin outlines)
 * for all 9 Ask Izzy support categories.
 */
export function CategorySpotIcon({
  categoryId,
  size = 40,
}: {
  categoryId: CategoryId;
  size?: number;
}) {
  switch (categoryId) {
    case 'food-water':
      // Deep ocean blue droplet over solid sage-green geometric bowl
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path
            d="M20 4C20 4 13.5 11.4 13.5 15.6C13.5 19.2 16.4 22 20 22C23.6 22 26.5 19.2 26.5 15.6C26.5 11.4 20 4 20 4Z"
            fill="#1D6396"
          />
          <path d="M5 23H35C35 30.2 28.3 36 20 36C11.7 36 5 30.2 5 23Z" fill="#3B7A57" />
          <rect x="12" y="34" width="16" height="3" fill="#9CCBB0" />
        </svg>
      );
    case 'housing-evacuation':
      // Bold terracotta roof over warm sand shelter walls with architectural doorway cutout
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <polygon points="20,4 37,19 3,19" fill="#B84A28" />
          <rect x="7" y="19" width="26" height="17" fill="#E8BE9E" />
          <rect x="16" y="24" width="8" height="12" fill="#B84A28" />
          <rect x="26" y="23" width="4" height="4" fill="#FFFFFF" />
        </svg>
      );
    case 'money-help':
      // Deep ochre financial card slab with solid warm gold coin disc
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="4" y="9" width="32" height="22" fill="#E8C97A" />
          <rect x="4" y="14" width="32" height="5" fill="#8C6214" />
          <circle cx="27" cy="25" r="4" fill="#8C6214" />
          <rect x="8" y="23.5" width="10" height="3" fill="#8C6214" />
        </svg>
      );
    case 'support-counselling':
      // Overlapping solid civic plum & soft muted lavender dialogue blocks
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M4 7H27V23H14L7 29V23H4V7Z" fill="#4A2545" />
          <path d="M16 16H36V30H32V36L25 30H16V16Z" fill="#CBB4D8" />
          <rect x="9" y="12" width="12" height="3" fill="#E6DAEE" />
        </svg>
      );
    case 'domestic-violence':
      // Solid crimson protective shield with warm rose core heart
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M20 4L34 9.5V20C34 28 27.9 34.2 20 37C12.1 34.2 6 28 6 20V9.5L20 4Z" fill="#8C2D40" />
          <path
            d="M20 28C20 28 13.5 23.8 13.5 19.2C13.5 16.9 15.3 15.2 17.5 15.2C18.8 15.2 19.5 15.8 20 16.7C20.5 15.8 21.2 15.2 22.5 15.2C24.7 15.2 26.5 16.9 26.5 19.2C26.5 23.8 20 28 20 28Z"
            fill="#F2C2CB"
          />
        </svg>
      );
    case 'everyday-needs':
      // Solid forest teal garment block with soft sage-mint horizontal band
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path
            d="M13 6L5 12L9.5 18L13 15.5V35H27V15.5L30.5 18L35 12L27 6H24C23.2 8.2 21.8 9.5 20 9.5C18.2 9.5 16.8 8.2 16 6H13Z"
            fill="#1A5C54"
          />
          <rect x="13" y="21" width="14" height="6" fill="#A6D4CA" />
        </svg>
      );
    case 'health-wellbeing':
      // Solid vermilion medical case with crisp white Swiss cross
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M14 6H26V11H22.5V9.2H17.5V11H14V6Z" fill="#E6A9A3" />
          <rect x="4" y="11" width="32" height="24" fill="#A3302B" />
          <rect x="17.2" y="15.5" width="5.6" height="15" fill="#FFFFFF" />
          <rect x="12.5" y="20.2" width="15" height="5.6" fill="#FFFFFF" />
        </svg>
      );
    case 'advice-advocacy':
      // Solid slate blue official dossier block with steel-blue header and crisp bars
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="7" y="5" width="26" height="30" fill="#B5CEE6" />
          <rect x="7" y="5" width="26" height="7" fill="#1D4F7A" />
          <rect x="12" y="17" width="16" height="3" fill="#1D4F7A" />
          <rect x="12" y="23" width="16" height="3" fill="#1D4F7A" />
          <rect x="12" y="29" width="10" height="3" fill="#1D4F7A" />
        </svg>
      );
    case 'work-learning':
      // Solid forest olive community satchel with warm sage flap and crisp clasp
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M14 7H26V12H22.5V10.2H17.5V12H14V7Z" fill="#2F5E3F" />
          <rect x="5" y="12" width="30" height="22" fill="#2F5E3F" />
          <rect x="5" y="12" width="30" height="8" fill="#BBD1AE" />
          <rect x="17" y="17.5" width="6" height="5" fill="#2F5E3F" />
        </svg>
      );
  }
}

export function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M8 14.5C8 14.5 13 10.2 13 6.2C13 3.4 10.76 1.5 8 1.5C5.24 1.5 3 3.4 3 6.2C3 10.2 8 14.5 8 14.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="8" cy="6.2" r="1.8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.5V8.2L10.5 9.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WalkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="8.5" cy="3" r="1.4" fill="currentColor" />
      <path d="M6.2 14L7.6 9.6L5.5 8.2L7.3 5.5L9.5 6.4L11 8.5M9.5 14L8.6 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TransitIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="3" y="2" width="10" height="10" stroke="currentColor" strokeWidth="1.4" />
      <line x1="3" y1="7.5" x2="13" y2="7.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="5.5" cy="10" r="0.9" fill="currentColor" />
      <circle cx="10.5" cy="10" r="0.9" fill="currentColor" />
      <path d="M5 12L4 14.2M11 12L12 14.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M2.5 10V7.5L4.3 4.2H11.7L13.5 7.5V10H2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <line x1="2.5" y1="10" x2="2.5" y2="12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="13.5" y1="10" x2="13.5" y2="12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="5" cy="8.8" r="0.8" fill="currentColor" />
      <circle cx="11" cy="8.8" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="10" cy="10" rx="3.5" ry="7.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="2.5" y1="10" x2="17.5" y2="10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M8 2.5V10M8 2.5L5 5.5M8 2.5L11 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 9.5V13.5H13V9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AccessFeatureIcon({ type }: { type: AccessFeatureType }) {
  switch (type) {
    case 'wheelchair':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="3" r="1.4" fill="currentColor" />
          <path d="M7.8 5.5V9.2H11.5L12.8 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.2 7.5A3.4 3.4 0 1 0 10.4 11.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'free':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
          <path d="M5.4 8.2L7.1 9.9L10.8 6.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'no-referral':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="3" y="2.5" width="10" height="11" stroke="currentColor" strokeWidth="1.4" />
          <path d="M5.5 8L7.2 9.7L10.5 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'multilingual':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="8" cy="8" rx="2.7" ry="6" stroke="currentColor" strokeWidth="1.3" />
          <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'confidential':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="3.5" y="7" width="9" height="6.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M5.5 7V5.2A2.5 2.5 0 0 1 10.5 5.2V7" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'phone-online':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="2.5" y="3" width="11" height="8" stroke="currentColor" strokeWidth="1.4" />
          <line x1="5" y1="13.2" x2="11" y2="13.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}
