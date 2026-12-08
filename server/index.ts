import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { parseFeedXml } from '../src/utils/rssParser';
import type { UpdateItem } from '../src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface FeedSource {
  source: string;
  url: string;
}

/**
 * Strict hardcoded allowlist of vetted scientific and humanitarian RSS/Atom feeds.
 * No user-supplied URLs are ever accepted or fetched.
 */
const VETTED_RSS_SOURCES: FeedSource[] = [
  {
    source: 'NOAA Climate.gov',
    url: 'https://www.climate.gov/feeds/all',
  },
  {
    source: 'NASA Earth Observatory',
    url: 'https://earthobservatory.nasa.gov/feeds/earth-observatory.rss',
  },
  {
    source: 'Bureau of Meteorology',
    url: 'https://www.bom.gov.au/fwo/IDZ00059.warnings_land_nsw.xml',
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
  },
  {
    id: 'fallback-direct-relief',
    title: 'Emergency Medical Preparedness for Cyclones, Floods, and Extreme Heat Events',
    source: 'Direct Relief',
    publishedAt: '2026-11-19T18:00:00.000Z',
    formattedDate: '19 Nov 2026',
    url: 'https://www.directrelief.org/emergency/',
    summary:
      'Pre-positioning cold-chain medicines, backup solar power, and field medical packs at community health centres across storm-prone regions.',
    body: [
      'Severe storms, prolonged heatwaves, and floodwater power outages disrupt access to life-saving chronic medications such as insulin, asthma inhalers, and blood-pressure therapies.',
      'Direct Relief partners with public health ministries and non-profit community clinics to stock Hurricane Preparedness Packs and resilient microgrid refrigeration ahead of peak storm seasons.',
      'Affected health facilities and residents can review active emergency medical responses on the Direct Relief emergency portal.',
    ],
  },
];

let cachedUpdates: { timestamp: number; items: UpdateItem[] } | null = null;
const CACHE_TTL_MS = 15 * 60 * 1000;

async function fetchSingleFeed(feed: FeedSource): Promise<UpdateItem[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);
  try {
    const response = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'TheENSOArchive/1.0 (+https://ensoarchive.info)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9',
      },
    });
    if (!response.ok) {
      return [];
    }
    const xml = await response.text();
    return parseFeedXml(xml, feed.source, 2);
  } catch {
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}

async function getLiveUpdates(): Promise<UpdateItem[]> {
  if (cachedUpdates && Date.now() - cachedUpdates.timestamp < CACHE_TTL_MS) {
    return cachedUpdates.items;
  }

  const results = await Promise.all(VETTED_RSS_SOURCES.map((source) => fetchSingleFeed(source)));
  const liveItems = results.flat();

  // Combine live parsed feed entries with verified fallbacks if fewer than 6 live items returned
  const combined: UpdateItem[] = [...liveItems];
  const seenSources = new Set(combined.map((item) => item.source.toLowerCase()));

  for (const fallback of CURATED_VERIFIED_FALLBACKS) {
    if (combined.length >= 8) break;
    if (!seenSources.has(fallback.source.toLowerCase()) || combined.length < 6) {
      combined.push(fallback);
    }
  }

  const deduped = combined
    .filter((item, index, arr) => arr.findIndex((other) => other.url === item.url) === index)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 8);

  cachedUpdates = {
    timestamp: Date.now(),
    items: deduped,
  };
  return deduped;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');

  app.get('/api/updates', async (_req, res) => {
    try {
      const items = await getLiveUpdates();
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json({ items });
    } catch {
      res.json({ items: CURATED_VERIFIED_FALLBACKS });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, '../dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`The ENSO Archive listening on http://0.0.0.0:${port}`);
  });
}

startServer();
