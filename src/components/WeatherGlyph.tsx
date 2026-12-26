import type { WeatherIconKind } from '../types';

export function WeatherGlyph({
  kind,
  size = 28,
}: {
  kind: WeatherIconKind;
  size?: number;
}) {
  if (kind === 'sun') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="5" fill="#F9AB00" />
        <path
          d="M12 2.5V4.5M12 19.5V21.5M4.5 12H2.5M21.5 12H19.5M5.3 5.3L6.7 6.7M17.3 17.3L18.7 18.7M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7"
          stroke="#E37400"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 'partly-cloudy') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="15.5" cy="8.5" r="3.8" fill="#F9AB00" />
        <path
          d="M7.5 18.5H16.5C18.4 18.5 20 17 20 15.1C20 13.3 18.6 11.9 16.8 11.8C16.1 9.5 14 7.8 11.5 7.8C8.6 7.8 6.2 10.1 6.1 13C4.6 13.4 3.5 14.7 3.5 16.2C3.5 17.5 5.2 18.5 7.5 18.5Z"
          fill="#4285F4"
          fillOpacity="0.22"
          stroke="#1A73E8"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  if (kind === 'fog') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 13H17.2C18.8 13 20 11.8 20 10.3C20 8.9 18.9 7.8 17.4 7.7C16.8 5.9 15 4.6 13 4.6C10.5 4.6 8.5 6.5 8.4 8.9C7.1 9.2 6.1 10.3 6.1 11.6C6.1 12.4 6.3 13 6.5 13Z"
          fill="#90A4AE"
          fillOpacity="0.4"
        />
        <path
          d="M4.5 16H19.5M6.5 19H17.5"
          stroke="#5C667A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 'rain' || kind === 'heavy-rain') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 15.2H16.8C18.6 15.2 20 13.8 20 12C20 10.3 18.7 9 17 8.9C16.3 6.7 14.3 5.2 11.9 5.2C9.1 5.2 6.8 7.4 6.7 10.1C5.2 10.5 4 11.7 4 13.2C4 14.3 5.3 15.2 7 15.2Z"
          fill="#1A73E8"
          fillOpacity="0.25"
          stroke="#1A73E8"
          strokeWidth="1.6"
        />
        <path
          d={kind === 'heavy-rain' ? 'M8 17.5L6.8 20.5M12 17.5L10.8 20.5M16 17.5L14.8 20.5' : 'M9 17.8L8 20.4M14.5 17.8L13.5 20.4'}
          stroke="#1565D8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 'storm') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 14.8H16.8C18.6 14.8 20 13.4 20 11.6C20 9.9 18.7 8.6 17 8.5C16.3 6.3 14.3 4.8 11.9 4.8C9.1 4.8 6.8 7 6.7 9.7C5.2 10.1 4 11.3 4 12.8C4 13.9 5.3 14.8 7 14.8Z"
          fill="#174EA6"
          fillOpacity="0.24"
          stroke="#174EA6"
          strokeWidth="1.6"
        />
        <path
          d="M12.8 15L10.2 18.5H12.7L11.3 21.5L14.8 17.3H12.3L12.8 15Z"
          fill="#E37400"
        />
      </svg>
    );
  }
  if (kind === 'snow') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 15H16.8C18.6 15 20 13.6 20 11.8C20 10.1 18.7 8.8 17 8.7C16.3 6.5 14.3 5 11.9 5C9.1 5 6.8 7.2 6.7 9.9C5.2 10.3 4 11.5 4 13C4 14.1 5.3 15 7 15Z"
          fill="#4285F4"
          fillOpacity="0.18"
          stroke="#1A73E8"
          strokeWidth="1.6"
        />
        <circle cx="9" cy="18.5" r="1.2" fill="#1A73E8" />
        <circle cx="12.5" cy="20" r="1.2" fill="#1A73E8" />
        <circle cx="15.8" cy="18.5" r="1.2" fill="#1A73E8" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17.5H16.8C18.6 17.5 20 16.1 20 14.3C20 12.6 18.7 11.3 17 11.2C16.3 9 14.3 7.5 11.9 7.5C9.1 7.5 6.8 9.7 6.7 12.4C5.2 12.8 4 14 4 15.5C4 16.6 5.3 17.5 7 17.5Z"
        fill="#64748B"
        fillOpacity="0.24"
        stroke="#4A5568"
        strokeWidth="1.6"
      />
    </svg>
  );
}
