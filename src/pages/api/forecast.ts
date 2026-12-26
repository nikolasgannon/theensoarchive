import type { APIRoute } from 'astro';
import { findBaselineArea } from '../../data/baseline';
import type { LocalForecast } from '../../types';
import { normalizeOpenMeteoForecast, type OpenMeteoForecastPayload } from '../../utils/forecast';
import { sanitizeRequestedCountry } from '../../utils/updatesFilter';

export const prerender = false;

interface GeocodingResult {
  name?: string;
  latitude?: number;
  longitude?: number;
  country_code?: string;
  admin1?: string;
  country?: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

const FORECAST_TTL_MS = 30 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;
const forecastCache = new Map<string, { expiresAt: number; payload: LocalForecast }>();

async function fetchJsonWithTimeout<T>(url: string, timeoutMs: number): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'TheENSOArchive/1.0 (+https://www.ensoarchive.info)',
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function geocodePlace(
  query: string,
  expectedCountryCode?: string,
): Promise<GeocodingResult | null> {
  const trimmed = query.trim();
  if (!trimmed) return null;
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;
  const data = await fetchJsonWithTimeout<GeocodingResponse>(url, 5000);
  const results = Array.isArray(data?.results) ? data.results : [];
  if (results.length === 0) return null;

  if (expectedCountryCode) {
    const upperCode = expectedCountryCode.toUpperCase();
    const matched = results.find(
      (r) => typeof r.country_code === 'string' && r.country_code.toUpperCase() === upperCode,
    );
    if (matched) return matched;
  }

  return results[0] ?? null;
}

function setCachedForecast(key: string, payload: LocalForecast) {
  if (forecastCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = forecastCache.keys().next().value;
    if (oldestKey) forecastCache.delete(oldestKey);
  }
  forecastCache.set(key, { expiresAt: Date.now() + FORECAST_TTL_MS, payload });
}

export const GET: APIRoute = async ({ url }) => {
  const rawCountry = url.searchParams.get('country');
  const rawCity = (url.searchParams.get('city') ?? '').trim().slice(0, 80);
  const country = sanitizeRequestedCountry(rawCountry);

  if (!country || country === 'Global') {
    return new Response(JSON.stringify({ forecast: null, reason: 'location-required' }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=1800',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const area = findBaselineArea(country);
  const cacheKey = `${country.toLowerCase()}::${rawCity.toLowerCase()}`;
  const cached = forecastCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return new Response(JSON.stringify({ forecast: cached.payload }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=1800',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const primaryQuery = rawCity || area?.capital || country;
  let geo = await geocodePlace(primaryQuery, area?.code);
  if (!geo && rawCity) {
    geo = await geocodePlace(area?.capital || country, area?.code);
  }

  if (
    !geo ||
    typeof geo.latitude !== 'number' ||
    typeof geo.longitude !== 'number'
  ) {
    return new Response(JSON.stringify({ forecast: null, reason: 'unavailable' }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=900',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}` +
    `&timezone=auto&forecast_days=7` +
    `&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_gusts_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max,uv_index_max`;

  const rawForecast = await fetchJsonWithTimeout<OpenMeteoForecastPayload>(forecastUrl, 6000);
  if (!rawForecast || !rawForecast.current || !rawForecast.daily?.time?.length) {
    return new Response(JSON.stringify({ forecast: null, reason: 'unavailable' }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=900',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const locationLabel = rawCity ? `${rawCity}, ${country}` : country;
  const resolvedParts = [geo.name, geo.admin1].filter(
    (part): part is string => typeof part === 'string' && part.trim().length > 0,
  );
  const resolvedPlace =
    resolvedParts.length > 0 ? Array.from(new Set(resolvedParts)).join(', ') : locationLabel;

  const forecast = normalizeOpenMeteoForecast(rawForecast, {
    locationLabel,
    resolvedPlace,
  });

  setCachedForecast(cacheKey, forecast);

  return new Response(JSON.stringify({ forecast }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=1800',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
