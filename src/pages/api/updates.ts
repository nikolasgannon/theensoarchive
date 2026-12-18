import type { APIRoute } from 'astro';
import rssNewsSnapshotRaw from '../../data/sources/rss_news_snapshot.json';
import type { UpdateItem } from '../../types';
import { parseFeedXml } from '../../utils/rssParser';
import {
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
 * Strict hardcoded allowlist of vetted RSS and Atom news/climate feeds.
 * No user-supplied URLs are ever accepted or fetched.
 */
const GLOBAL_VETTED_RSS_SOURCES: FeedSource[] = [
  {
    source: 'The Guardian',
    url: 'https://www.theguardian.com/environment/climate-crisis/rss',
  },
  {
    source: 'Carbon Brief',
    url: 'https://www.carbonbrief.org/feed/',
  },
  {
    source: 'Inside Climate News',
    url: 'https://insideclimatenews.org/feed/',
  },
  {
    source: 'The Conversation',
    url: 'https://theconversation.com/au/environment/articles.atom',
  },
  {
    source: 'NASA Earth Observatory',
    url: 'https://earthobservatory.nasa.gov/feeds/earth-observatory.rss',
  },
  {
    source: 'UN OCHA ReliefWeb',
    url: 'https://reliefweb.int/updates/rss.xml?search=El+Nino+OR+flood+OR+drought+OR+cyclone',
  },
  {
    source: 'IFRC',
    url: 'https://www.ifrc.org/rss.xml',
  },
];

const RSS_NEWS_SNAPSHOT = rssNewsSnapshotRaw as UpdateItem[];

const CACHE_TTL_MS = 60 * 60 * 1000;
let globalBaseCache: UpdateItem[] = [];
let globalBaseCachedAt = 0;

const countryResultCache = new Map<string, { items: UpdateItem[]; fetchedAt: number }>();

async function fetchSingleFeed(feed: FeedSource, maxItems = 3): Promise<UpdateItem[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'TheENSOArchive/1.0 (+https://www.ensoarchive.info)',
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
    Promise.allSettled(GLOBAL_VETTED_RSS_SOURCES.map((feed) => fetchSingleFeed(feed, 3))),
    getLiveAlertsPayload().catch(() => null),
  ]);

  const liveRssItems: UpdateItem[] = [];
  for (const result of settledFeeds) {
    if (result.status === 'fulfilled') {
      liveRssItems.push(...result.value);
    }
  }

  const rssItems = liveRssItems.length > 0 ? liveRssItems : RSS_NEWS_SNAPSHOT;
  const combined: UpdateItem[] = [...rssItems];

  if (liveAlertsPayload) {
    for (const alert of liveAlertsPayload.alerts) {
      combined.push({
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

  globalBaseCache = combined;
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

  const settled = await Promise.allSettled(feeds.map((feed) => fetchSingleFeed(feed, 6)));
  const { localTerms } = getCountryMatchTerms(country);
  const items: UpdateItem[] = [];

  for (const res of settled) {
    if (res.status !== 'fulfilled') continue;
    for (const item of res.value) {
      const titleAndSummary = `${item.title} ${item.summary}`.toLowerCase();
      const mentionsCountry = localTerms.some(
        (term) => term.length >= 3 && titleAndSummary.includes(term),
      );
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

  const ranked = rankUpdatesForCountry([...countryLive, ...globalBase], country, 14);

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
        'X-Robots-Tag': 'noindex, nofollow',
      },
    },
  );
};
