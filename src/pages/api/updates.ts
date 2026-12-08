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
    title: 'Monthly El Niño update from NOAA',
    source: 'NOAA Climate Prediction Center',
    publishedAt: '2026-12-03T12:00:00.000Z',
    formattedDate: '3 Dec 2026',
    url: 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml',
    summary:
      'How warm the Pacific Ocean is right now and what that means for floods, heat, and drought over the coming months.',
    body: [
      'NOAA tracks Pacific Ocean temperatures and trade winds each month to see whether El Niño or La Niña is building, peaking, or easing.',
      'This update explains how warm Pacific water is shifting rainfall, storm tracks, and heat across different regions.',
      'Always check your local weather office for rain, flood, and heat warnings in your area.',
    ],
    scope: 'global',
  },
  {
    id: 'fallback-bom-climate-driver',
    title: 'Australia climate update from the Bureau of Meteorology',
    source: 'Bureau of Meteorology',
    publishedAt: '2026-12-01T02:00:00.000Z',
    formattedDate: '1 Dec 2026',
    url: 'https://www.bom.gov.au/climate/enso/',
    summary:
      'Fortnightly update on Pacific and Indian Ocean conditions shaping rain, heat, and bushfire risk across Australia.',
    body: [
      'The Bureau of Meteorology tracks Pacific Ocean temperatures and nearby weather patterns every two weeks to show how El Niño is affecting Australia.',
      'It covers what those ocean shifts mean for spring and summer rain, heatwaves, storms, and bushfire risk across states and territories.',
      'Visit the Bureau of Meteorology site for live local warnings and forecasts.',
    ],
    scope: 'local',
  },
  {
    id: 'fallback-nasa-earth-obs',
    title: 'How satellites track El Niño ocean heat and rain',
    source: 'NASA Earth Observatory',
    publishedAt: '2026-11-28T16:00:00.000Z',
    formattedDate: '28 Nov 2026',
    url: 'https://earthobservatory.nasa.gov/world-of-change/enso',
    summary:
      'Satellite maps showing how warm Pacific water shifts heavy rain and dry spells around the world.',
    body: [
      'NASA satellites measure ocean temperatures and sea-level height across the Pacific, spotting warm pools before major weather shifts arrive on land.',
      'Satellite rain and soil-moisture maps show how warmer oceans can bring heavy coastal downpours to some regions and harsh dry spells to others.',
      'You can view the open satellite maps and charts on NASA Earth Observatory.',
    ],
    scope: 'global',
  },
  {
    id: 'fallback-ifrc-anticipatory',
    title: 'How Red Cross prepares communities before storms hit',
    source: 'IFRC',
    publishedAt: '2026-11-25T09:00:00.000Z',
    formattedDate: '25 Nov 2026',
    url: 'https://www.ifrc.org/our-work/disasters-climate-and-crises/climate-smart-disaster-risk-reduction',
    summary:
      'How local Red Cross and Red Crescent teams get clean water, shelter kits, and cash help ready ahead of floods and drought.',
    body: [
      'When severe El Niño weather is on the way, the International Federation of Red Cross and Red Crescent Societies sends emergency funding early so local branches can prepare.',
      'Clean water gear, shelter kits, and household cash support are moved into at-risk neighbourhoods before roads flood or harvests fail.',
      'Use the IFRC National Societies Directory to find your local Red Cross or Red Crescent branch.',
    ],
    scope: 'global',
  },
  {
    id: 'fallback-ocha-reliefweb',
    title: 'Latest weather and disaster reports worldwide',
    source: 'UN OCHA ReliefWeb',
    publishedAt: '2026-11-22T14:30:00.000Z',
    formattedDate: '22 Nov 2026',
    url: 'https://reliefweb.int/disasters',
    summary:
      'Verified reports tracking active floods, storms, landslides, and drought support around the world.',
    body: [
      'UN OCHA ReliefWeb shares verified updates from local emergency agencies, UN teams, and aid groups during floods, storms, and drought.',
      'Reports highlight where clean water, shelter, food, and health support are most needed.',
      'Open ReliefWeb to view country-by-country updates and local contacts.',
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
