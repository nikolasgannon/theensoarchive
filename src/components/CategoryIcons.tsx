import type { AccessFeatureType, CategoryId } from '../types';

/**
 * Playful Material Design 3 inspired two-tone rounded icons for the 9 relief categories.
 */
export function CategorySpotIcon({
  categoryId,
  size = 34,
}: {
  categoryId: CategoryId;
  size?: number;
}) {
  switch (categoryId) {
    case 'food-water':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path
            d="M20 4.5C20 4.5 13 12 13 16.5C13 20.4 16.1 23.5 20 23.5C23.9 23.5 27 20.4 27 16.5C27 12 20 4.5 20 4.5Z"
            fill="#1A73E8"
          />
          <circle cx="17.5" cy="16" r="1.8" fill="#A8C7FA" />
          <path
            d="M6.5 24.5C6.5 23.7 7.2 23 8 23H32C32.8 23 33.5 23.7 33.5 24.5C33.5 31.1 27.5 36 20 36C12.5 36 6.5 31.1 6.5 24.5Z"
            fill="#34A853"
          />
          <rect x="13" y="33.5" width="14" height="3" rx="1.5" fill="#A8DAB5" />
        </svg>
      );
    case 'housing-evacuation':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="8" y="18" width="24" height="17" rx="4" fill="#FAD2AC" />
          <path
            d="M18.4 6.2C19.3 5.4 20.7 5.4 21.6 6.2L35.4 18.2C36.6 19.3 35.8 21.2 34.2 21.2H5.8C4.2 21.2 3.4 19.3 4.6 18.2L18.4 6.2Z"
            fill="#E37400"
          />
          <rect x="16" y="24" width="8" height="11" rx="3" fill="#E37400" />
          <circle cx="27.5" cy="25.5" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case 'money-help':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="4" y="9" width="32" height="22" rx="6" fill="#FDE293" />
          <rect x="4" y="14" width="32" height="5" fill="#E37400" />
          <circle cx="27.5" cy="25" r="4.2" fill="#F9AB00" />
          <rect x="8.5" y="23.5" width="11" height="3.2" rx="1.6" fill="#B06000" />
        </svg>
      );
    case 'support-counselling':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="4" y="6" width="23" height="17" rx="7" fill="#8430CE" />
          <path d="M9 22L6 28.5L14.5 23H9V22Z" fill="#8430CE" />
          <rect x="14" y="16" width="22" height="15" rx="6.5" fill="#D7AEFB" />
          <path d="M31 30L34 35.5L26 31H31V30Z" fill="#D7AEFB" />
          <rect x="9.5" y="12.5" width="11" height="3" rx="1.5" fill="#F3E8FD" />
        </svg>
      );
    case 'domestic-violence':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path
            d="M18.6 4.7C19.5 4.3 20.5 4.3 21.4 4.7L32.4 9.2C33.6 9.7 34.4 10.9 34.4 12.2V20C34.4 27.6 28.5 33.7 20.9 36.4C20.3 36.6 19.7 36.6 19.1 36.4C11.5 33.7 5.6 27.6 5.6 20V12.2C5.6 10.9 6.4 9.7 7.6 9.2L18.6 4.7Z"
            fill="#D01884"
          />
          <path
            d="M20 27.5C20 27.5 13.5 23.4 13.5 19.1C13.5 16.9 15.2 15.2 17.4 15.2C18.7 15.2 19.5 15.9 20 16.8C20.5 15.9 21.3 15.2 22.6 15.2C24.8 15.2 26.5 16.9 26.5 19.1C26.5 23.4 20 27.5 20 27.5Z"
            fill="#FDCFE8"
          />
        </svg>
      );
    case 'everyday-needs':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <path
            d="M13 7.5C13.4 6.6 14.3 6 15.3 6H16.2C17 8.1 18.4 9.4 20 9.4C21.6 9.4 23 8.1 23.8 6H24.7C25.7 6 26.6 6.6 27 7.5L34.3 12.5C35.2 13.1 35.4 14.3 34.8 15.2L31.7 19.4C31.1 20.2 30 20.4 29.1 19.8L27.5 18.6V32C27.5 33.7 26.2 35 24.5 35H15.5C13.8 35 12.5 33.7 12.5 32V18.6L10.9 19.8C10 20.4 8.9 20.2 8.3 19.4L5.2 15.2C4.6 14.3 4.8 13.1 5.7 12.5L13 7.5Z"
            fill="#00897B"
          />
          <rect x="12.5" y="21.5" width="15" height="6" rx="3" fill="#A7E8DF" />
        </svg>
      );
    case 'health-wellbeing':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="14" y="6" width="12" height="7" rx="3" fill="#F6AEA9" />
          <rect x="4.5" y="11" width="31" height="23.5" rx="6.5" fill="#EA4335" />
          <rect x="17.2" y="15.5" width="5.6" height="14.5" rx="2.4" fill="#FFFFFF" />
          <rect x="12.8" y="19.9" width="14.4" height="5.6" rx="2.4" fill="#FFFFFF" />
        </svg>
      );
    case 'advice-advocacy':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="7" y="5" width="26" height="30" rx="6" fill="#C6DAFC" />
          <path d="M7 11C7 7.7 9.7 5 13 5H27C30.3 5 33 7.7 33 11V13H7V11Z" fill="#1A73E8" />
          <rect x="12" y="17.5" width="16" height="3.2" rx="1.6" fill="#174EA6" />
          <rect x="12" y="23" width="16" height="3.2" rx="1.6" fill="#174EA6" />
          <rect x="12" y="28.5" width="10" height="3.2" rx="1.6" fill="#174EA6" />
        </svg>
      );
    case 'work-learning':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="14" y="6.5" width="12" height="7" rx="3" fill="#1E8E3E" />
          <rect x="5" y="11.5" width="30" height="23" rx="6.5" fill="#1E8E3E" />
          <path d="M5 18C5 14.4 7.9 11.5 11.5 11.5H28.5C32.1 11.5 35 14.4 35 18V20.5H5V18Z" fill="#A8DAB5" />
          <rect x="16.5" y="17.5" width="7" height="5.5" rx="2.5" fill="#137333" />
        </svg>
      );
  }
}

export function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M8 14.5C8 14.5 13 10.2 13 6.2C13 3.4 10.76 1.5 8 1.5C5.24 1.5 3 3.4 3 6.2C3 10.2 8 14.5 8 14.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="8" cy="6.2" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 4.5V8.2L10.5 9.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WalkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="8.5" cy="3" r="1.5" fill="currentColor" />
      <path d="M6.2 14L7.6 9.6L5.5 8.2L7.3 5.5L9.5 6.4L11 8.5M9.5 14L8.6 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TransitIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="3" y="2" width="10" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="3" y1="7.5" x2="13" y2="7.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5.5" cy="10" r="1" fill="currentColor" />
      <circle cx="10.5" cy="10" r="1" fill="currentColor" />
      <path d="M5 12L4 14.2M11 12L12 14.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M2.5 10V7.5L4.3 4.2H11.7L13.5 7.5V10H2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="2.5" y1="10" x2="2.5" y2="12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="13.5" y1="10" x2="13.5" y2="12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="5" cy="8.8" r="0.9" fill="currentColor" />
      <circle cx="11" cy="8.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.7" />
      <ellipse cx="10" cy="10" rx="3.5" ry="7.5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="2.5" y1="10" x2="17.5" y2="10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M8 2.5V10M8 2.5L5 5.5M8 2.5L11 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 9.5V13.5H13V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M3.4 2.5H5.8L7 5.7L5.4 6.8C6.2 8.4 7.6 9.8 9.2 10.6L10.3 9L13.5 10.2V12.6C13.5 13.3 12.9 13.8 12.2 13.7C7 13.2 2.8 9 2.3 3.8C2.2 3.1 2.7 2.5 3.4 2.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AccessFeatureIcon({ type }: { type: AccessFeatureType }) {
  switch (type) {
    case 'wheelchair':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="3" r="1.5" fill="currentColor" />
          <path d="M7.8 5.5V9.2H11.5L12.8 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.2 7.5A3.4 3.4 0 1 0 10.4 11.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'free':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.4 8.2L7.1 9.9L10.8 6.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'no-referral':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="3" y="2.5" width="10" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 8L7.2 9.7L10.5 6.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'multilingual':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="8" cy="8" rx="2.7" ry="6" stroke="currentColor" strokeWidth="1.4" />
          <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'confidential':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="3.5" y="7" width="9" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 7V5.2A2.5 2.5 0 0 1 10.5 5.2V7" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'phone-online':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="2.5" y="3" width="11" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <line x1="5" y1="13.2" x2="11" y2="13.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
