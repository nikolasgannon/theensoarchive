import { findBaselineArea } from '../data/baseline';
import { ISO_COUNTRIES } from '../data/countries';
import { HOTSPOT_RELIEF_SERVICES } from '../data/hotspotServices';
import type { UpdateItem } from '../types';

const CANONICAL_COUNTRY_MAP = new Map<string, string>(
  ISO_COUNTRIES.map((country) => [country.toLowerCase(), country]),
);

const COUNTRY_EXTRA_ALIASES: Record<string, string[]> = {
  Ecuador: ['ecuador', 'ecu:', 'guayas', 'guayaquil', 'quito', 'manabí', 'manabi', 'esmeraldas'],
  Peru: ['peru', 'perú', 'lima', 'piura', 'tumbes', 'lambayeque'],
  Colombia: ['colombia', 'bogotá', 'bogota', 'antioquia', 'chocó', 'choco'],
  Bolivia: ['bolivia', 'la paz', 'santa cruz', 'beni', 'altiplano'],
  Brazil: ['brazil', 'brasil', 'rio grande do sul', 'porto alegre', 'amazonas'],
  Chile: ['chile', 'santiago', 'valparaíso', 'valparaiso', 'biobío', 'biobio'],
  Philippines: ['philippines', 'manila', 'luzon', 'mindanao', 'visayas'],
  Indonesia: ['indonesia', 'jakarta', 'java', 'sumatra', 'kalimantan', 'sulawesi'],
  'Viet Nam': ['viet nam', 'vietnam', 'mekong', 'hanoi', 'ho chi minh'],
  Pakistan: ['pakistan', 'sindh', 'balochistan', 'punjab', 'karachi'],
  Bangladesh: ['bangladesh', 'dhaka', 'sylhet', 'chattogram', 'chittagong'],
  India: ['india', 'monsoon', 'kerala', 'assam', 'odisha', 'maharashtra', 'delhi'],
  Australia: ['australia', 'australian', 'new south wales', 'queensland', 'victoria', 'sydney', 'melbourne', 'brisbane', 'bureau of meteorology'],
  Fiji: ['fiji', 'suva', 'nadi', 'viti levu'],
  'Papua New Guinea': ['papua new guinea', 'port moresby', 'highlands'],
  Kenya: ['kenya', 'nairobi', 'mombasa', 'turkana', 'garissa', 'tana river'],
  Ethiopia: ['ethiopia', 'addis ababa', 'somali region', 'oromia', 'afar'],
  Somalia: ['somalia', 'mogadishu', 'jubba', 'shabelle', 'puntland', 'somaliland'],
  Mozambique: ['mozambique', 'maputo', 'beira', 'sofala', 'zambezia'],
  Zambia: ['zambia', 'lusaka', 'southern province'],
  Zimbabwe: ['zimbabwe', 'harare', 'bulawayo', 'matabeleland'],
  Malawi: ['malawi', 'lilongwe', 'blantyre', 'shire valley'],
  'South Africa': ['south africa', 'cape town', 'johannesburg', 'durban', 'kwazulu-natal', 'western cape', 'gauteng'],
};

const REGION_GROUPS: Array<{ countries: string[]; keywords: string[] }> = [
  {
    countries: ['Ecuador', 'Peru', 'Colombia', 'Bolivia', 'Brazil', 'Chile', 'Argentina', 'Paraguay', 'Uruguay', 'Venezuela'],
    keywords: ['south america', 'andean', 'andes', 'latin america', 'eastern pacific', 'enos'],
  },
  {
    countries: ['Kenya', 'Ethiopia', 'Somalia', 'Tanzania', 'Uganda', 'Rwanda', 'South Sudan', 'Sudan', 'Djibouti'],
    keywords: ['east africa', 'horn of africa', 'greater horn', 'indian ocean dipole'],
  },
  {
    countries: ['Mozambique', 'Zambia', 'Zimbabwe', 'Malawi', 'South Africa', 'Botswana', 'Namibia', 'Madagascar'],
    keywords: ['southern africa', 'sadc', 'zambezi'],
  },
  {
    countries: ['Philippines', 'Indonesia', 'Viet Nam', 'Thailand', 'Cambodia', 'Malaysia', 'Myanmar', 'Timor-Leste'],
    keywords: ['southeast asia', 'maritime continent', 'western pacific', 'typhoon', 'asean'],
  },
  {
    countries: ['Pakistan', 'Bangladesh', 'India', 'Nepal', 'Sri Lanka', 'Bhutan'],
    keywords: ['south asia', 'indian monsoon', 'bay of bengal'],
  },
  {
    countries: ['Australia', 'New Zealand', 'Fiji', 'Papua New Guinea', 'Samoa', 'Tonga', 'Vanuatu', 'Solomon Islands'],
    keywords: ['pacific islands', 'oceania', 'south pacific', 'australasia', 'coral sea'],
  },
];

/**
 * Strictly validates a requested country query param against our canonical ISO country list.
 * Prevents arbitrary user input from ever being interpolated into upstream feed URLs.
 */
export function sanitizeRequestedCountry(raw: string | null | undefined): string {
  if (!raw) return 'Global';
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase() === 'global') return 'Global';
  if (trimmed.toLowerCase() === 'vietnam') return 'Viet Nam';
  return CANONICAL_COUNTRY_MAP.get(trimmed.toLowerCase()) ?? 'Global';
}

export function getCountryMatchTerms(country: string): {
  localTerms: string[];
  regionalTerms: string[];
} {
  if (!country || country === 'Global') {
    return { localTerms: [], regionalTerms: [] };
  }

  const localSet = new Set<string>([country.toLowerCase()]);
  for (const alias of COUNTRY_EXTRA_ALIASES[country] ?? []) {
    localSet.add(alias.toLowerCase());
  }

  const area = findBaselineArea(country);
  if (area) {
    for (const native of area.nativeNames ?? []) {
      if (native.length >= 3) {
        localSet.add(native.toLowerCase());
      }
    }
    if (area.capital && area.capital.length >= 4) {
      localSet.add(area.capital.toLowerCase());
    }
  }

  const regionalSet = new Set<string>();
  const group = REGION_GROUPS.find((g) => g.countries.includes(country));
  if (group) {
    for (const kw of group.keywords) {
      regionalSet.add(kw);
    }
    for (const neighbour of group.countries) {
      if (neighbour !== country) {
        regionalSet.add(neighbour.toLowerCase());
      }
    }
  }

  return {
    localTerms: Array.from(localSet),
    regionalTerms: Array.from(regionalSet),
  };
}

function isAustralianOnlyItem(item: UpdateItem): boolean {
  const source = item.source.toLowerCase();
  return source.includes('bureau of meteorology') || item.url.includes('bom.gov.au');
}

/**
 * Builds verified national weather/disaster monitoring update cards for the selected country
 * using official meteorological and disaster agency records already verified in this repo.
 */
export function buildCountryAgencyUpdates(country: string): UpdateItem[] {
  if (!country || country === 'Global') return [];

  const cards: UpdateItem[] = [];
  const seenUrls = new Set<string>();

  const hotspotMetOrDisaster = HOTSPOT_RELIEF_SERVICES.filter(
    (s) =>
      s.countries.includes(country) &&
      (s.jurisdictionLabel.toLowerCase().includes('meteorological') ||
        s.jurisdictionLabel.toLowerCase().includes('disaster') ||
        s.jurisdictionLabel.toLowerCase().includes('civil defence') ||
        s.id.includes('inamhi') ||
        s.id.includes('sngr') ||
        s.id.includes('senamhi') ||
        s.id.includes('imd')),
  );

  for (const svc of hotspotMetOrDisaster.slice(0, 2)) {
    if (seenUrls.has(svc.url)) continue;
    seenUrls.add(svc.url);
    cards.push({
      id: `local-agency-${svc.id}`,
      title: `${svc.name} (${country})`,
      source: svc.organisation,
      publishedAt: new Date().toISOString(),
      formattedDate: 'Live official portal',
      url: svc.url,
      summary: svc.summary,
      body: [
        svc.summary,
        `Services and bulletins: ${svc.servicesProvidedInline}`,
        `Coverage: ${svc.locationText}. Hours: ${svc.hours}.`,
      ],
      scope: 'local',
    });
  }

  const area = findBaselineArea(country);
  if (area && cards.length < 2) {
    for (const agency of area.agencies) {
      if (!agency.url || seenUrls.has(agency.url)) continue;
      seenUrls.add(agency.url);
      cards.push({
        id: `baseline-agency-${area.code.toLowerCase()}-${agency.type}`,
        title: `${agency.name} live weather and hazard advisories`,
        source: agency.name,
        publishedAt: new Date().toISOString(),
        formattedDate: 'Live official portal',
        url: agency.url,
        summary: `Official national ${agency.type === 'meteorological' ? 'meteorological' : 'emergency management'} bulletins, river or rain warnings, and seasonal outlooks for ${country}.`,
        body: [
          `${agency.name} is the official national ${agency.type === 'meteorological' ? 'meteorological' : 'emergency management'} authority for ${country}.`,
          `Check their live bulletin board for local heavy rain, flood, drought, heat, and severe weather alerts affecting ${country}.`,
        ],
        scope: 'local',
      });
      if (cards.length >= 2) break;
    }
  }

  return cards;
}

/**
 * Classifies and ranks updates for a selected country:
 * 1. Live local country reports & alerts (ReliefWeb country feed, GDACS/NASA matching country)
 * 2. Official national meteorological/disaster agency portals for that country
 * 3. Regional alerts in the same climate basin
 * 4. Global ENSO outlooks (NOAA, NASA, IFRC)
 * Filters out Australia-only BoM bulletins when another country is selected.
 */
export function rankUpdatesForCountry(
  items: UpdateItem[],
  country: string,
  limit = 14,
): UpdateItem[] {
  const { localTerms, regionalTerms } = getCountryMatchTerms(country);
  const isGlobal = !country || country === 'Global';

  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  const scored: Array<{ item: UpdateItem; tier: number; time: number }> = [];

  for (const raw of items) {
    if (!isGlobal && country !== 'Australia' && isAustralianOnlyItem(raw)) {
      continue;
    }

    const titleKey = raw.title.trim().toLowerCase();
    if (!titleKey || seenIds.has(raw.id) || seenTitles.has(titleKey)) continue;
    seenIds.add(raw.id);
    seenTitles.add(titleKey);

    const haystack = `${raw.title} ${raw.summary} ${raw.body.join(' ')} ${raw.source}`.toLowerCase();
    const isPortalCard = raw.formattedDate === 'Live official portal';

    let scope: 'local' | 'regional' | 'global' = raw.scope ?? 'global';
    let tier = 3;

    if (!isGlobal) {
      const localHit =
        scope === 'local' || localTerms.some((term) => term.length >= 3 && haystack.includes(term));
      const regionalHit =
        !localHit && regionalTerms.some((term) => term.length >= 4 && haystack.includes(term));

      if (localHit) {
        scope = 'local';
        tier = isPortalCard ? 1 : 0;
      } else if (regionalHit) {
        scope = 'regional';
        tier = 2;
      } else {
        scope = 'global';
        // Put NOAA / NASA / IFRC global ENSO outlooks ahead of unrelated single-country alerts
        const isGlobalOutlook =
          raw.source.includes('NOAA') ||
          raw.source.includes('NASA Earth') ||
          raw.source.includes('IFRC');
        tier = isGlobalOutlook ? 3 : 4;
      }
    } else {
      scope = 'global';
      tier = 0;
    }

    const time = isPortalCard ? 0 : new Date(raw.publishedAt).getTime() || 0;
    scored.push({
      item: { ...raw, scope },
      tier,
      time,
    });
  }

  scored.sort((a, b) => {
    if (a.tier !== b.tier) return a.tier - b.tier;
    return b.time - a.time;
  });

  return scored.slice(0, limit).map((entry) => entry.item);
}
