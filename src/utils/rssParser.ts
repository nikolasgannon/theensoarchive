import type { UpdateItem } from '../types';

/**
 * Decodes common XML/HTML entities safely into plain text.
 */
export function decodeEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number(num);
      return Number.isFinite(code) && code >= 32 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : '';
    });
}

/**
 * Strips all HTML tags safely and normalises whitespace into plain readable text.
 */
export function stripHtmlToText(raw: string): string {
  const decoded = decodeEntities(raw);
  return decoded
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|br|li|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

/**
 * Validates that a dynamic URL uses only http: or https: schemes (blocking javascript:, data:, etc.).
 */
export function sanitiseHttpUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatAustralianDate(dateInput: string): string {
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) {
    return 'Recent';
  }
  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

function extractTag(block: string, tagName: string): string {
  const regex = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

function extractAtomLink(block: string): string {
  const hrefMatch =
    block.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i) ??
    block.match(/<link[^>]*href=["']([^"']+)["']/i);
  return hrefMatch ? hrefMatch[1].trim() : '';
}

/**
 * Parses RSS 2.0 or Atom XML text into safe, plain-text UpdateItem objects.
 */
export function parseFeedXml(xml: string, sourceName: string, limit = 3): UpdateItem[] {
  const items: UpdateItem[] = [];
  const rssMatches = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)];
  const atomMatches = rssMatches.length === 0 ? [...xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)] : [];
  const rawBlocks = rssMatches.length > 0 ? rssMatches.map((m) => m[1]) : atomMatches.map((m) => m[1]);

  for (const block of rawBlocks) {
    if (items.length >= limit) break;

    const rawTitle = extractTag(block, 'title');
    const title = stripHtmlToText(rawTitle);
    if (!title) continue;

    const rawLink = extractTag(block, 'link') || extractAtomLink(block) || extractTag(block, 'guid');
    const safeUrl = sanitiseHttpUrl(decodeEntities(rawLink));
    if (!safeUrl) continue;

    const rawDate =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated') ||
      extractTag(block, 'dc:date');

    const rawDescription =
      extractTag(block, 'content:encoded') ||
      extractTag(block, 'content') ||
      extractTag(block, 'description') ||
      extractTag(block, 'summary');

    const cleanText = stripHtmlToText(rawDescription);
    const paragraphs = cleanText
      .split('\n')
      .map((p) => p.trim())
      .filter((p) => p.length > 20)
      .slice(0, 5);

    const summary =
      paragraphs[0]?.slice(0, 260) ||
      `Official briefing published by ${sourceName}. Open the verified source link below to read the full report.`;

    const publishedIso = rawDate && !Number.isNaN(new Date(rawDate).getTime())
      ? new Date(rawDate).toISOString()
      : new Date().toISOString();

    items.push({
      id: `${sourceName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${items.length}-${title
        .toLowerCase()
        .slice(0, 24)
        .replace(/[^a-z0-9]+/g, '-')}`,
      title,
      source: sourceName,
      publishedAt: publishedIso,
      formattedDate: formatAustralianDate(publishedIso),
      url: safeUrl,
      summary,
      body:
        paragraphs.length > 0
          ? paragraphs
          : [
              `This report was published by ${sourceName}. Use the verified link below to view full meteorological charts, advisories, or operational bulletins directly on the official website.`,
            ],
    });
  }

  return items;
}
