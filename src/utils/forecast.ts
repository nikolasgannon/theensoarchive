import { findBaselineArea } from '../data/baseline';
import type {
  ForecastDay,
  LocalForecast,
  MainWeatherImpact,
  UpdateItem,
  WeatherHeadsUp,
  WeatherIconKind,
} from '../types';

export interface OpenMeteoForecastPayload {
  timezone?: string;
  current?: {
    temperature_2m?: number;
    apparent_temperature?: number;
    precipitation?: number;
    weather_code?: number;
    wind_speed_10m?: number;
    wind_gusts_10m?: number;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_sum?: number[];
    precipitation_probability_max?: number[];
    wind_gusts_10m_max?: number[];
    uv_index_max?: number[];
  };
}

export function describeWeatherCode(code: number): { label: string; kind: WeatherIconKind } {
  if (code === 0) {
    return { label: 'Sunny', kind: 'sun' };
  }
  if (code === 1) {
    return { label: 'Mostly sunny', kind: 'partly-cloudy' };
  }
  if (code === 2) {
    return { label: 'Partly cloudy', kind: 'partly-cloudy' };
  }
  if (code === 3) {
    return { label: 'Cloudy', kind: 'cloud' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Fog', kind: 'fog' };
  }
  if (code >= 51 && code <= 57) {
    return { label: 'Light rain', kind: 'rain' };
  }
  if (code === 61 || code === 63 || code === 80 || code === 81) {
    return { label: 'Rain', kind: 'rain' };
  }
  if (code === 65 || code === 66 || code === 67 || code === 82) {
    return { label: 'Heavy rain', kind: 'heavy-rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Snow', kind: 'snow' };
  }
  if (code >= 95 && code <= 99) {
    return { label: 'Storms', kind: 'storm' };
  }
  return { label: 'Cloudy', kind: 'cloud' };
}

export function buildWeatherHeadsUp(
  current: LocalForecast['current'],
  today?: ForecastDay,
): WeatherHeadsUp[] {
  const alerts: WeatherHeadsUp[] = [];
  const peakTemp = today ? today.tempMaxC : current.tempC;
  const peakRain = today ? today.rainMm : current.rainMm;
  const peakCode = today ? today.weatherCode : current.weatherCode;
  const peakGust = today ? today.windGustMaxKmh : current.windGustKmh;
  const peakUv = today ? today.uvIndexMax : 0;

  if (peakTemp >= 35) {
    alerts.push({
      level: 'heat',
      title: `Hot day ahead (${Math.round(peakTemp)}°C)`,
      detail:
        'Drink water regularly, stay in the shade, and check on neighbours and older family members.',
    });
  }

  if (peakRain >= 20 || peakCode >= 95) {
    alerts.push({
      level: 'rain',
      title: 'Heavy rain or storm risk',
      detail:
        'Watch for fast-rising water on roads and low ground, and keep a torch and charged phone handy.',
    });
  }

  if (peakGust >= 60) {
    alerts.push({
      level: 'wind',
      title: `Strong wind gusts (${Math.round(peakGust)} km/h)`,
      detail: 'Secure loose outdoor items and stay clear of trees and powerlines.',
    });
  }

  if (peakUv >= 8) {
    alerts.push({
      level: 'uv',
      title: 'Very high UV today',
      detail: 'Wear sunscreen, a hat, and shade during the middle of the day.',
    });
  }

  return alerts;
}

function formatDayLabel(isoDate: string, index: number): string {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const utcDate = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12));
  return new Intl.DateTimeFormat('en-AU', { weekday: 'short', timeZone: 'UTC' }).format(utcDate);
}

export function normalizeOpenMeteoForecast(
  raw: OpenMeteoForecastPayload,
  meta: {
    locationLabel: string;
    resolvedPlace: string;
    updatedAt?: string;
  },
): LocalForecast {
  const rawCurrent = raw.current ?? {};
  const currentCode = Number(rawCurrent.weather_code ?? 3);
  const currentDesc = describeWeatherCode(currentCode);

  const current: LocalForecast['current'] = {
    tempC: Math.round(Number(rawCurrent.temperature_2m ?? 0)),
    feelsLikeC: Math.round(Number(rawCurrent.apparent_temperature ?? rawCurrent.temperature_2m ?? 0)),
    weatherCode: currentCode,
    condition: currentDesc.label,
    iconKind: currentDesc.kind,
    windKmh: Math.round(Number(rawCurrent.wind_speed_10m ?? 0)),
    windGustKmh: Math.round(Number(rawCurrent.wind_gusts_10m ?? rawCurrent.wind_speed_10m ?? 0)),
    rainMm: Math.round(Number(rawCurrent.precipitation ?? 0) * 10) / 10,
  };

  const daily = raw.daily ?? {};
  const dates = Array.isArray(daily.time) ? daily.time : [];
  const days: ForecastDay[] = dates.slice(0, 7).map((date, idx) => {
    const code = Number(daily.weather_code?.[idx] ?? currentCode);
    const desc = describeWeatherCode(code);
    return {
      date,
      dayLabel: formatDayLabel(date, idx),
      weatherCode: code,
      condition: desc.label,
      iconKind: desc.kind,
      tempMaxC: Math.round(Number(daily.temperature_2m_max?.[idx] ?? current.tempC)),
      tempMinC: Math.round(Number(daily.temperature_2m_min?.[idx] ?? current.tempC)),
      rainChancePct: Math.round(Number(daily.precipitation_probability_max?.[idx] ?? 0)),
      rainMm: Math.round(Number(daily.precipitation_sum?.[idx] ?? 0) * 10) / 10,
      windGustMaxKmh: Math.round(Number(daily.wind_gusts_10m_max?.[idx] ?? 0)),
      uvIndexMax: Math.round(Number(daily.uv_index_max?.[idx] ?? 0) * 10) / 10,
    };
  });

  return {
    locationLabel: meta.locationLabel,
    resolvedPlace: meta.resolvedPlace,
    timezone: raw.timezone || 'UTC',
    updatedAt: meta.updatedAt ?? new Date().toISOString(),
    current,
    headsUp: buildWeatherHeadsUp(current, days[0]),
    days,
    attribution: 'Weather data by Open-Meteo (CC BY 4.0) using official national weather models.',
  };
}

interface ClientGeoResult {
  name?: string;
  latitude?: number;
  longitude?: number;
  country_code?: string;
  admin1?: string;
}

async function geocodeClientPlace(
  query: string,
  expectedCountryCode: string | undefined,
  signal?: AbortSignal,
): Promise<ClientGeoResult | null> {
  const trimmed = query.trim();
  if (!trimmed) return null;
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`,
    { signal },
  );
  if (!res.ok) return null;
  const data = (await res.json()) as { results?: ClientGeoResult[] };
  const results = Array.isArray(data.results) ? data.results : [];
  if (results.length === 0) return null;

  if (expectedCountryCode) {
    const upper = expectedCountryCode.toUpperCase();
    const matched = results.find(
      (r) => typeof r.country_code === 'string' && r.country_code.toUpperCase() === upper,
    );
    if (matched) return matched;
  }
  return results[0] ?? null;
}

export async function fetchClientForecast(
  country: string,
  city: string,
  signal?: AbortSignal,
): Promise<LocalForecast | null> {
  if (!country || country === 'Global') return null;

  try {
    const area = findBaselineArea(country);
    const cleanCity = city.trim().slice(0, 80);
    const primaryQuery = cleanCity || area?.capital || country;

    let geo = await geocodeClientPlace(primaryQuery, area?.code, signal);
    if (!geo && cleanCity) {
      geo = await geocodeClientPlace(area?.capital || country, area?.code, signal);
    }

    if (!geo || typeof geo.latitude !== 'number' || typeof geo.longitude !== 'number') {
      return null;
    }

    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}` +
      `&timezone=auto&forecast_days=7` +
      `&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_gusts_10m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max,uv_index_max`;

    const res = await fetch(forecastUrl, { signal });
    if (!res.ok) return null;
    const rawForecast = (await res.json()) as OpenMeteoForecastPayload;
    if (!rawForecast.current || !rawForecast.daily?.time?.length) {
      return null;
    }

    const locationLabel = cleanCity ? `${cleanCity}, ${country}` : country;
    const resolvedParts = [geo.name, geo.admin1].filter(
      (part): part is string => typeof part === 'string' && part.trim().length > 0,
    );
    const resolvedPlace =
      resolvedParts.length > 0 ? Array.from(new Set(resolvedParts)).join(', ') : locationLabel;

    return normalizeOpenMeteoForecast(rawForecast, { locationLabel, resolvedPlace });
  } catch {
    return null;
  }
}

export function deriveMainWeatherImpact(
  forecast: LocalForecast | null,
  updates: UpdateItem[],
  hasSpecificCountry: boolean,
): MainWeatherImpact | null {
  const localAlerts = updates.filter(
    (item) =>
      item.scope === 'local' &&
      (item.source === 'GDACS' ||
        item.source === 'NASA EONET' ||
        item.source === 'UN OCHA ReliefWeb' ||
        (item.source === 'Bureau of Meteorology' && !item.id.includes('climate-driver'))),
  );

  for (const item of localAlerts) {
    const text = `${item.title} ${item.summary}`.toLowerCase();
    if (/(fire|wildfire|bushfire)/.test(text)) {
      return { label: 'Active fire alert', tone: 'warm' };
    }
    if (/flood/.test(text)) {
      return { label: 'Active flood alert', tone: 'cool' };
    }
    if (/(cyclone|storm|hurricane|typhoon)/.test(text)) {
      return { label: 'Active storm alert', tone: 'cool' };
    }
    if (/(drought|heatwave)/.test(text)) {
      return { label: 'Active drought alert', tone: 'warm' };
    }
  }

  const days = forecast?.days ?? [];
  if (days.some((d) => d.tempMaxC >= 35)) {
    return { label: 'Heat risk this week', tone: 'warm' };
  }
  if (days.some((d) => d.weatherCode >= 95 || d.rainMm >= 25)) {
    return { label: 'Heavy rain & storms ahead', tone: 'cool' };
  }
  if (days.some((d) => d.windGustMaxKmh >= 60)) {
    return { label: 'Strong winds ahead', tone: 'cool' };
  }
  if (days.some((d) => d.rainMm >= 10)) {
    return { label: 'Wet weather ahead', tone: 'cool' };
  }
  if (days.some((d) => d.uvIndexMax >= 8)) {
    return { label: 'High UV this week', tone: 'warm' };
  }
  if (forecast) {
    return { label: 'Mild conditions ahead', tone: 'calm' };
  }
  if (!hasSpecificCountry) {
    return { label: '2026–27 El Niño watch', tone: 'warm' };
  }
  return null;
}
