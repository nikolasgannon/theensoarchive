function stripHtml(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface LiveAlert {
  id: string;
  source: 'GDACS' | 'NASA EONET' | 'UN OCHA ReliefWeb';
  title: string;
  category: string;
  alertLevel?: string;
  country?: string;
  publishedAt: string;
  formattedDate: string;
  url: string;
  summary: string;
  coordinates?: [number, number];
}

export interface LiveAlertsPayload {
  fetchedAt: string;
  cacheTtlSeconds: number;
  usedFallback: {
    gdacs: boolean;
    nasaEonet: boolean;
    reliefweb: boolean;
  };
  alerts: LiveAlert[];
}

const GDACS_WEATHER_TYPES: Record<string, string> = {
  FL: 'Flood',
  TC: 'Tropical Cyclone',
  DR: 'Drought',
  WF: 'Wildfire',
};

const RELIEFWEB_WEATHER_KEYWORDS = [
  'flood',
  'drought',
  'cyclone',
  'storm',
  'hurricane',
  'typhoon',
  'wildfire',
  'wild fire',
  'heat wave',
  'landslide',
  'mudslide',
  'rain',
];

function formatDate(raw: string | undefined): { iso: string; formatted: string } {
  if (!raw) {
    return { iso: new Date(0).toISOString(), formatted: 'Recent' };
  }
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) {
    return { iso: new Date(0).toISOString(), formatted: 'Recent' };
  }
  const formatted = new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
  return { iso: parsed.toISOString(), formatted };
}

function extractTag(block: string, tagName: string): string {
  const escaped = tagName.replace(':', '\\:');
  const match = block.match(new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`, 'i'));
  return match ? match[1].trim() : '';
}

function shortHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function slugId(prefix: string, raw: string, uniqueSeed?: string): string {
  const clean = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);
  const suffix = uniqueSeed ? `-${shortHash(uniqueSeed)}` : '';
  return `${prefix}-${clean || 'item'}${suffix}`;
}

export function parseGdacsXml(xml: string, maxItems = 40): LiveAlert[] {
  const alerts: LiveAlert[] = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

  for (const item of itemMatches) {
    const eventType = stripHtml(extractTag(item, 'gdacs:eventtype')).toUpperCase();
    const category = GDACS_WEATHER_TYPES[eventType];
    if (!category) continue;

    const title = stripHtml(extractTag(item, 'title'));
    const link = stripHtml(extractTag(item, 'link'));
    if (!title || !/^https?:\/\//i.test(link)) continue;

    const alertLevel = stripHtml(extractTag(item, 'gdacs:alertlevel')) || undefined;
    const country = stripHtml(extractTag(item, 'gdacs:country')) || undefined;
    const pubDate = stripHtml(extractTag(item, 'pubDate'));
    const description = stripHtml(extractTag(item, 'description')).slice(0, 320);
    const { iso, formatted } = formatDate(pubDate);

    alerts.push({
      id: slugId('gdacs', title, `${link}|${iso}|${title}`),
      source: 'GDACS',
      title,
      category,
      alertLevel,
      country,
      publishedAt: iso,
      formattedDate: formatted,
      url: link,
      summary: description || title,
    });

    if (alerts.length >= maxItems) break;
  }

  return alerts;
}

export function normalizeGdacsSnapshot(
  rows: Array<{
    title?: string;
    type?: string;
    alertLevel?: string;
    country?: string;
    pubDate?: string;
    link?: string;
    description?: string;
  }>,
  maxItems = 40,
): LiveAlert[] {
  const alerts: LiveAlert[] = [];
  for (const row of rows) {
    const title = (row.title ?? '').trim();
    const url = (row.link ?? '').trim();
    if (!title || !/^https?:\/\//i.test(url)) continue;
    const { iso, formatted } = formatDate(row.pubDate);
    alerts.push({
      id: slugId('gdacs', title, `${url}|${iso}|${title}`),
      source: 'GDACS',
      title,
      category: (row.type ?? 'Weather Alert').trim(),
      alertLevel: row.alertLevel?.trim() || undefined,
      country: row.country?.trim() || undefined,
      publishedAt: iso,
      formattedDate: formatted,
      url,
      summary: stripHtml(row.description ?? '').slice(0, 320) || title,
    });
    if (alerts.length >= maxItems) break;
  }
  return alerts;
}

export function normalizeNasaEonetEvents(
  rawEvents: Array<{
    id?: string;
    title?: string;
    categories?: Array<string | { title?: string }>;
    date?: string;
    coordinates?: number[];
    sourceUrl?: string;
    link?: string;
    sources?: Array<{ url?: string }>;
    geometry?: Array<{ date?: string; coordinates?: number[] }>;
  }>,
  maxItems = 40,
): LiveAlert[] {
  const alerts: LiveAlert[] = [];
  for (const event of rawEvents) {
    const title = (event.title ?? '').trim();
    if (!title) continue;

    const categoryList = (event.categories ?? [])
      .map((c) => (typeof c === 'string' ? c : c.title ?? ''))
      .filter(Boolean);

    const latestGeom =
      event.geometry && event.geometry.length > 0
        ? event.geometry[event.geometry.length - 1]
        : undefined;
    const rawDate = event.date ?? latestGeom?.date;
    const rawCoords = event.coordinates ?? latestGeom?.coordinates;
    const coords =
      Array.isArray(rawCoords) &&
      rawCoords.length >= 2 &&
      typeof rawCoords[0] === 'number' &&
      typeof rawCoords[1] === 'number'
        ? ([rawCoords[0], rawCoords[1]] as [number, number])
        : undefined;

    const url = (
      event.sourceUrl ??
      event.sources?.find((s) => s.url)?.url ??
      event.link ??
      ''
    ).trim();
    if (!/^https?:\/\//i.test(url)) continue;

    const { iso, formatted } = formatDate(rawDate);
    alerts.push({
      id: slugId('nasa-eonet', event.id ?? title, `${event.id ?? ''}|${url}|${iso}`),
      source: 'NASA EONET',
      title,
      category: categoryList[0] ?? 'Natural Event',
      publishedAt: iso,
      formattedDate: formatted,
      url,
      summary: `Active ${categoryList.join(', ') || 'weather'} event tracked by NASA Earth Observatory.`,
      coordinates: coords,
    });

    if (alerts.length >= maxItems) break;
  }
  return alerts;
}

export function parseReliefWebDisastersXml(xml: string, maxItems = 25): LiveAlert[] {
  const alerts: LiveAlert[] = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

  for (const item of itemMatches) {
    const title = stripHtml(extractTag(item, 'title'));
    const link = stripHtml(extractTag(item, 'link'));
    const desc = stripHtml(extractTag(item, 'description'));
    if (!title || !/^https?:\/\//i.test(link)) continue;

    const combined = `${title} ${desc}`.toLowerCase();
    if (!RELIEFWEB_WEATHER_KEYWORDS.some((kw) => combined.includes(kw))) continue;

    const pubDate = stripHtml(extractTag(item, 'pubDate'));
    const { iso, formatted } = formatDate(pubDate);

    alerts.push({
      id: slugId('reliefweb', title, `${link}|${iso}|${title}`),
      source: 'UN OCHA ReliefWeb',
      title,
      category: 'Humanitarian Disaster',
      country: title.split(':')[0]?.trim() || undefined,
      publishedAt: iso,
      formattedDate: formatted,
      url: link,
      summary: desc.slice(0, 320) || title,
    });

    if (alerts.length >= maxItems) break;
  }

  return alerts;
}

export function normalizeReliefWebSnapshot(
  rows: Array<{ title?: string; date?: string; url?: string; summary?: string }>,
  maxItems = 25,
): LiveAlert[] {
  const alerts: LiveAlert[] = [];
  for (const row of rows) {
    const title = (row.title ?? '').trim();
    const url = (row.url ?? '').trim();
    if (!title || !/^https?:\/\//i.test(url)) continue;
    const { iso, formatted } = formatDate(row.date);
    const cleanSummary = stripHtml(row.summary ?? '').slice(0, 320);
    alerts.push({
      id: slugId('reliefweb', title, `${url}|${iso}|${title}`),
      source: 'UN OCHA ReliefWeb',
      title,
      category: 'Humanitarian Disaster',
      country: title.split(':')[0]?.trim() || undefined,
      publishedAt: iso,
      formattedDate: formatted,
      url,
      summary: cleanSummary || title,
    });
    if (alerts.length >= maxItems) break;
  }
  return alerts;
}

export function mergeAndSortAlerts(lists: LiveAlert[][], maxTotal = 60): LiveAlert[] {
  const seen = new Set<string>();
  const combined: LiveAlert[] = [];

  for (const list of lists) {
    for (const alert of list) {
      const key = `${alert.source}|${alert.title.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push(alert);
    }
  }

  combined.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return combined.slice(0, maxTotal);
}
