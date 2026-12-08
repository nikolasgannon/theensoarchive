import type { APIRoute } from 'astro';
import type { UpdateItem } from '../../types';
import { parseFeedXml } from '../../utils/rssParser';
import {
  buildCountryAgencyUpdates,
  getCountryMatchTerms,
  rankUpdatesForCountry,
  sanitizeRequestedCountry,
} from '../../utils/updatesFilter';
import { getLiveAlertsPayload } from './live-alerts.json';

export const prerender = false;

interface FeedSource {
  source: string;
  url: string;
}

/**
 * Strict hardcoded allowlist of vetted global scientific and humanitarian RSS/Atom feeds.
 * No user-supplied URLs are ever accepted or fetched.
 */
const GLOBAL_VETTED_RSS_SOURCES: FeedSource[] = [
  {
    source: 'NOAA Climate.gov',
    url: 'https://www.climate.gov/feeds/all',
  },
  {
    source: 'NASA Earth Observatory',
    url: 'https://earthobservatory.nasa.gov/feeds/earth-observatory.rss',
  },
  {
    source: 'UN OCHA ReliefWeb',
    url: 'https://reliefweb.int/updates/rss.xml?search=ENSO+OR+cyclone+OR+flood+OR+drought',
  },
  {
    source: 'IFRC',
    url: 'https://www.ifrc.org/rss.xml',
  },
  {
    source: 'Direct Relief',
    url: 'https://www.directrelief.org/feed/',
  },
];

const AUSTRALIA_BOM_FEED: FeedSource = {
  source: 'Bureau of Meteorology',
  url: 'https://www.bom.gov.au/fwo/IDZ00059.warnings_land_nsw.xml',
};

const CURATED_VERIFIED_FALLBACKS: UpdateItem[] = [
  {
    id: 'fallback-noaa-enso-diagnostic',
    title: 'ENSO Diagnostic Discussion: Tropical Pacific Sea Surface Temperature & Walker Circulation Outlook',
    source: 'NOAA Climate Prediction Center',
    publishedAt: '2026-12-03T12:00:00.000Z',
    formattedDate: '3 Dec 2026',
    url: 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml',
    summary:
      'Monthly joint diagnostic assessment of Niño 3.4 sea surface temperature anomalies, subsurface heat content, and equatorial trade wind strength across the tropical Pacific.',
    body: [
      'NOAA Climate Prediction Center and the International Research Institute for Climate and Society issue monthly ENSO diagnostic assessments tracking equatorial Pacific ocean temperatures and atmospheric coupling.',
      'Forecasters monitor upper-ocean heat content along the equatorial thermocline alongside Southern Oscillation Index pressure differences between Tahiti and Darwin to evaluate seasonal transitions between El Niño, La Niña, and ENSO-Neutral phases.',
      'Communities in ENSO-sensitive basins are advised to follow regional national meteorological bulletins for local rainfall, tropical cyclone, and heatwave advisories.',
    ],
    scope: 'global',
  },
  {
    id: 'fallback-bom-climate-driver',
    title: 'Climate Driver Update: Pacific Ocean, Indian Ocean Dipole & Southern Annular Mode Analysis',
    source: 'Bureau of Meteorology',
    publishedAt: '2026-12-01T02:00:00.000Z',
    formattedDate: '1 Dec 2026',
    url: 'https://www.bom.gov.au/climate/enso/',
    summary:
      'Fortnightly Australian climate driver monitoring covering Pacific sea surface temperatures, trade wind anomalies, cloudiness near the Date Line, and long-range rainfall outlooks.',
    body: [
      'The Bureau of Meteorology tracks tropical Pacific sea surface temperatures, atmospheric pressure patterns, and subsurface ocean currents to assess the current ENSO phase and regional outlook for Australia.',
      'Alongside ENSO, the Bureau monitors the Indian Ocean Dipole and Southern Annular Mode, which significantly shape winter-spring rainfall, severe storm potential, and summer bushfire and heatwave risk across Australian states and territories.',
      'Long-range outlooks and active severe weather warnings are published continuously on the official Bureau of Meteorology portal.',
    ],
    scope: 'local',
  },
  {
    id: 'fallback-nasa-earth-obs',
    title: 'Tracking Ocean Heat and Tropical Rainfall Shifts from Satellite Observations',
    source: 'NASA Earth Observatory',
    publishedAt: '2026-11-28T16:00:00.000Z',
    formattedDate: '28 Nov 2026',
    url: 'https://earthobservatory.nasa.gov/world-of-change/enso',
    summary:
      'Satellite sea-level height and surface temperature imagery documenting how Pacific Kelvin waves redistribute heat and shift global precipitation bands.',
    body: [
      'NASA Earth-observing satellites measure sea surface height anomalies across the equatorial Pacific, revealing warm pools and upwelling zones before atmospheric weather shifts reach distant continents.',
      'Satellite precipitation and soil-moisture datasets show how rising baseline ocean heat amplifies both intense coastal downpours and rapid-onset droughts during ENSO transitions.',
      'Full satellite maps and open climate datasets are archived on NASA Earth Observatory.',
    ],
    scope: 'global',
  },
  {
    id: 'fallback-ifrc-anticipatory',
    title: 'Early Action Protocols: Preparing National Red Cross & Red Crescent Societies for Severe Seasons',
    source: 'IFRC',
    publishedAt: '2026-11-25T09:00:00.000Z',
    formattedDate: '25 Nov 2026',
    url: 'https://www.ifrc.org/our-work/disasters-climate-and-crises/climate-smart-disaster-risk-reduction',
    summary:
      'How national Red Cross and Red Crescent societies pre-position clean water, shelter kits, and cash assistance ahead of forecasted floods, cyclones, and droughts.',
    body: [
      'Through the Disaster Response Emergency Fund (DREF), the International Federation of Red Cross and Red Crescent Societies releases anticipatory funding when meteorological agencies forecast severe ENSO-linked hazards.',
      'Pre-positioned water purification units, evacuation centre supplies, and household cash assistance enable local volunteers to reach at-risk neighbourhoods before roads flood or harvests fail.',
      'Residents seeking verified local Red Cross or Red Crescent services can connect directly via the IFRC National Societies Directory.',
    ],
    scope: 'global',
  },
  {
    id: 'fallback-ocha-reliefweb',
    title: 'Global Humanitarian Weather & Disaster Situation Briefings',
    source: 'UN OCHA ReliefWeb',
    publishedAt: '2026-11-22T14:30:00.000Z',
    formattedDate: '22 Nov 2026',
    url: 'https://reliefweb.int/disasters',
    summary:
      'Verified situation reports tracking ongoing flood, tropical cyclone, landslide, and drought humanitarian responses coordinated with national authorities worldwide.',
    body: [
      'The United Nations Office for the Coordination of Humanitarian Affairs compiles real-time situation reports from national disaster management agencies, UN humanitarian clusters, and verified field partners.',
      'Reports highlight active shelter, clean water, food security, and emergency health needs across regions experiencing severe climate-related weather emergencies.',
      'View country-level disaster reports and operational contact directories directly on ReliefWeb.',
    ],
    scope: 'global',
  },
];

const CACHE_TTL_MS = 60 * 60 * 1000;
let globalBaseCache: UpdateItem[] = [];
let globalBaseCachedAt = 0;

const countryResultCache = new Map<string, { items: UpdateItem[]; fetchedAt: number }>();

async function fetchSingleFeed(feed: FeedSource, maxItems = 4): Promise<UpdateItem[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'TheENSOArchive/1.0 (+https://ensoarchive.info)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml',
      },
    });
    if (!response.ok) return [];
    const xml = await response.text();
    return parseFeedXml(xml, feed.source, maxItems);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function getGlobalBaseItems(): Promise<UpdateItem[]> {
  const now = Date.now();
  if (globalBaseCache.length > 0 && now - globalBaseCachedAt < CACHE_TTL_MS) {
    return globalBaseCache;
  }

  const [settledFeeds, liveAlertsPayload] = await Promise.all([
    Promise.allSettled(GLOBAL_VETTED_RSS_SOURCES.map((feed) => fetchSingleFeed(feed, 4))),
    getLiveAlertsPayload().catch(() => null),
  ]);

  const liveItems: UpdateItem[] = [];
  for (const result of settledFeeds) {
    if (result.status === 'fulfilled') {
      liveItems.push(...result.value);
    }
  }

  if (liveAlertsPayload) {
    for (const alert of liveAlertsPayload.alerts) {
      liveItems.push({
        id: alert.id,
        title: alert.title,
        source: alert.source,
        publishedAt: alert.publishedAt,
        formattedDate: alert.formattedDate,
        url: alert.url,
        summary: alert.summary,
        body: [
          alert.summary,
          `Tracked via ${alert.source} under ${alert.category}${alert.country ? ` (${alert.country})` : ''}.`,
        ],
      });
    }
  }

  globalBaseCache = [...liveItems, ...CURATED_VERIFIED_FALLBACKS];
  globalBaseCachedAt = now;
  return globalBaseCache;
}

async function fetchCountrySpecificFeeds(country: string): Promise<UpdateItem[]> {
  if (!country || country === 'Global') return [];

  const feeds: FeedSource[] = [
    {
      source: 'UN OCHA ReliefWeb',
      url: `https://reliefweb.int/updates/rss.xml?search=${encodeURIComponent(
        `${country} AND (flood OR drought OR storm OR cyclone OR rain OR heat OR fire OR "El Nino" OR ENOS)`,
      )}`,
    },
  ];

  if (country === 'Australia') {
    feeds.push(AUSTRALIA_BOM_FEED);
  }

  const settled = await Promise.allSettled(feeds.map((feed) => fetchSingleFeed(feed, 6)));
  const { localTerms } = getCountryMatchTerms(country);
  const items: UpdateItem[] = [];

  for (const res of settled) {
    if (res.status !== 'fulfilled') continue;
    for (const item of res.value) {
      const titleAndSummary = `${item.title} ${item.summary}`.toLowerCase();
      const mentionsCountry =
        item.source === 'Bureau of Meteorology' ||
        localTerms.some((term) => term.length >= 3 && titleAndSummary.includes(term));
      if (mentionsCountry) {
        items.push({ ...item, scope: 'local' });
      }
    }
  }

  return items;
}

async function getUpdatesForCountry(rawCountry: string | null): Promise<{
  country: string;
  items: UpdateItem[];
  fetchedAt: number;
}> {
  const country = sanitizeRequestedCountry(rawCountry);
  const now = Date.now();
  const cached = countryResultCache.get(country);
  if (cached && now - cached.fetchedAt < CACHE_TTL_MS) {
    return { country, items: cached.items, fetchedAt: cached.fetchedAt };
  }

  const [globalBase, countryLive] = await Promise.all([
    getGlobalBaseItems(),
    fetchCountrySpecificFeeds(country),
  ]);

  const agencyCards = buildCountryAgencyUpdates(country);
  const ranked = rankUpdatesForCountry([...countryLive, ...agencyCards, ...globalBase], country, 14);

  if (countryResultCache.size >= 100) {
    const oldestKey = countryResultCache.keys().next().value;
    if (oldestKey) countryResultCache.delete(oldestKey);
  }
  countryResultCache.set(country, { items: ranked, fetchedAt: now });

  return { country, items: ranked, fetchedAt: now };
}

export const GET: APIRoute = async ({ url }) => {
  const requestedCountry = url.searchParams.get('country');
  const { country, items, fetchedAt } = await getUpdatesForCountry(requestedCountry);

  return new Response(
    JSON.stringify({
      country,
      fetchedAt: new Date(fetchedAt).toISOString(),
      items,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    },
  );
};
