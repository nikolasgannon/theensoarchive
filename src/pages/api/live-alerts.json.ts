import type { APIRoute } from 'astro';
import gdacsFallback from '../../data/sources/gdacs_alerts.json';
import nasaFallback from '../../data/sources/nasa_eonet_live.json';
import reliefwebFallback from '../../data/sources/reliefweb_disasters.json';
import {
  mergeAndSortAlerts,
  normalizeGdacsSnapshot,
  normalizeNasaEonetEvents,
  normalizeReliefWebSnapshot,
  parseGdacsXml,
  parseReliefWebDisastersXml,
  type LiveAlert,
  type LiveAlertsPayload,
} from '../../utils/liveAlerts';

export const prerender = false;

const CACHE_TTL_MS = 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 6000;
const USER_AGENT = 'TheENSOArchive/1.0 (+https://www.ensoarchive.info)';

const GDACS_URL = 'https://www.gdacs.org/xml/rss.xml';
const NASA_EONET_URL =
  'https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=wildfires,severeStorms,floods,drought&limit=60';
const RELIEFWEB_URL = 'https://reliefweb.int/disasters/rss.xml';

let cachedPayload: LiveAlertsPayload | null = null;
let cachedAt = 0;

async function fetchText(url: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/rss+xml, application/xml, application/json, text/xml',
      },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getLiveAlertsPayload(): Promise<LiveAlertsPayload> {
  const now = Date.now();
  if (cachedPayload && now - cachedAt < CACHE_TTL_MS) {
    return cachedPayload;
  }

  const [gdacsXml, nasaRaw, reliefwebXml] = await Promise.all([
    fetchText(GDACS_URL),
    fetchText(NASA_EONET_URL),
    fetchText(RELIEFWEB_URL),
  ]);

  let gdacsAlerts = gdacsXml ? parseGdacsXml(gdacsXml) : [];
  let gdacsUsedFallback = false;
  if (gdacsAlerts.length === 0) {
    gdacsAlerts = normalizeGdacsSnapshot(gdacsFallback);
    gdacsUsedFallback = true;
  }

  let nasaAlerts: LiveAlert[] = [];
  let nasaUsedFallback = false;
  if (nasaRaw) {
    try {
      const parsed = JSON.parse(nasaRaw) as { events?: Parameters<typeof normalizeNasaEonetEvents>[0] };
      nasaAlerts = normalizeNasaEonetEvents(parsed.events ?? []);
    } catch {
      nasaAlerts = [];
    }
  }
  if (nasaAlerts.length === 0) {
    nasaAlerts = normalizeNasaEonetEvents(nasaFallback);
    nasaUsedFallback = true;
  }

  let reliefwebAlerts = reliefwebXml ? parseReliefWebDisastersXml(reliefwebXml) : [];
  let reliefwebUsedFallback = false;
  if (reliefwebAlerts.length === 0) {
    reliefwebAlerts = normalizeReliefWebSnapshot(reliefwebFallback);
    reliefwebUsedFallback = true;
  }

  const payload: LiveAlertsPayload = {
    fetchedAt: new Date(now).toISOString(),
    cacheTtlSeconds: Math.round(CACHE_TTL_MS / 1000),
    usedFallback: {
      gdacs: gdacsUsedFallback,
      nasaEonet: nasaUsedFallback,
      reliefweb: reliefwebUsedFallback,
    },
    alerts: mergeAndSortAlerts([reliefwebAlerts, gdacsAlerts, nasaAlerts], 60),
  };

  cachedPayload = payload;
  cachedAt = now;
  return payload;
}

export const GET: APIRoute = async () => {
  const payload = await getLiveAlertsPayload();
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
