import { findBaselineArea, getBaselineAreasBySubregion } from '../data/baseline';
import { ISO_COUNTRIES } from '../data/countries';
import { HOTSPOT_RELIEF_SERVICES } from '../data/hotspotServices';
import { RELIEF_SERVICES } from '../data/services';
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
  Australia: [
    'australia',
    'australian',
    'new south wales',
    'queensland',
    'victoria',
    'sydney',
    'melbourne',
    'brisbane',
    'bureau of meteorology',
  ],
  'United States': ['united states', 'usa', 'california', 'florida', 'texas', 'fema', 'noaa'],
  Canada: ['canada', 'canadian', 'british columbia', 'ontario', 'alberta', 'quebec'],
  'United Kingdom': ['united kingdom', 'england', 'scotland', 'wales', 'northern ireland', 'met office'],
  'New Zealand': ['new zealand', 'aotearoa', 'auckland', 'wellington', 'canterbury'],
  Fiji: ['fiji', 'suva', 'nadi', 'viti levu'],
  'Papua New Guinea': ['papua new guinea', 'port moresby', 'highlands'],
  Kenya: ['kenya', 'nairobi', 'mombasa', 'turkana', 'garissa', 'tana river'],
  Ethiopia: ['ethiopia', 'addis ababa', 'somali region', 'oromia', 'afar'],
  Somalia: ['somalia', 'mogadishu', 'jubba', 'shabelle', 'puntland', 'somaliland'],
  Mozambique: ['mozambique', 'maputo', 'beira', 'sofala', 'zambezia'],
  Zambia: ['zambia', 'lusaka', 'southern province'],
  Zimbabwe: ['zimbabwe', 'harare', 'bulawayo', 'matabeleland'],
  Malawi: ['malawi', 'lilongwe', 'blantyre', 'shire valley'],
  'South Africa': [
    'south africa',
    'cape town',
    'johannesburg',
    'durban',
    'kwazulu-natal',
    'western cape',
    'gauteng',
  ],
};

/**
 * Fallback subregion mapping for the 34 ISO territories not listed individually in baselineIndex.json,
 * ensuring 100% of all 249 ISO countries resolve to an accurate geographic climate subregion.
 */
const TERRITORY_SUBREGION: Record<string, string> = {
  'Åland Islands': 'Northern Europe',
  Antarctica: 'Australia and New Zealand',
  Aruba: 'Caribbean',
  Bermuda: 'North America',
  'Bonaire, Sint Eustatius and Saba': 'Caribbean',
  'Bouvet Island': 'Southern Africa',
  'British Indian Ocean Territory': 'Eastern Africa',
  Curaçao: 'Caribbean',
  'French Guiana': 'South America',
  'French Polynesia': 'Polynesia',
  'French Southern Territories': 'Eastern Africa',
  Guadeloupe: 'Caribbean',
  'Heard Island and McDonald Islands': 'Australia and New Zealand',
  'Holy See': 'Southern Europe',
  'Hong Kong': 'Eastern Asia',
  Martinique: 'Caribbean',
  Mayotte: 'Eastern Africa',
  Nauru: 'Micronesia',
  'New Caledonia': 'Melanesia',
  Niue: 'Polynesia',
  Oman: 'Western Asia',
  Pitcairn: 'Polynesia',
  Réunion: 'Eastern Africa',
  'Saint Barthélemy': 'Caribbean',
  'Saint Martin': 'Caribbean',
  'Saint Pierre and Miquelon': 'North America',
  'Sint Maarten': 'Caribbean',
  'South Georgia and the South Sandwich Islands': 'South America',
  'Svalbard and Jan Mayen': 'Northern Europe',
  Taiwan: 'Eastern Asia',
  Tokelau: 'Polynesia',
  'United States Minor Outlying Islands': 'Micronesia',
  'Wallis and Futuna': 'Polynesia',
  'Western Sahara': 'Northern Africa',
};

const SUBREGION_CLIMATE_KEYWORDS: Record<string, string[]> = {
  'South America': ['south america', 'andean', 'andes', 'latin america', 'eastern pacific', 'enos'],
  'Central America': ['central america', 'mesoamerica', 'latin america', 'caribbean'],
  Caribbean: ['caribbean', 'west indies', 'atlantic hurricane', 'tropical storm'],
  'North America': ['north america', 'atlantic hurricane', 'pacific storm'],
  'Eastern Africa': ['east africa', 'horn of africa', 'greater horn', 'indian ocean'],
  'Southern Africa': ['southern africa', 'sadc', 'zambezi', 'indian ocean'],
  'Western Africa': ['west africa', 'sahel', 'gulf of guinea'],
  'Middle Africa': ['central africa', 'congo basin', 'equatorial africa'],
  'Northern Africa': ['north africa', 'maghreb', 'mediterranean', 'sahel'],
  'South-Eastern Asia': ['southeast asia', 'maritime continent', 'western pacific', 'typhoon', 'asean'],
  'Southern Asia': ['south asia', 'indian monsoon', 'bay of bengal', 'arabian sea'],
  'Eastern Asia': ['east asia', 'western pacific', 'typhoon', 'monsoon'],
  'Western Asia': ['middle east', 'west asia', 'arabian peninsula', 'mediterranean'],
  'Central Asia': ['central asia', 'steppe', 'glacier', 'snowmelt'],
  'Australia and New Zealand': ['pacific', 'oceania', 'australasia', 'coral sea', 'tasman'],
  Melanesia: ['pacific', 'oceania', 'south pacific', 'melanesia', 'coral sea'],
  Micronesia: ['pacific', 'oceania', 'western pacific', 'micronesia', 'typhoon'],
  Polynesia: ['pacific', 'oceania', 'south pacific', 'polynesia', 'cyclone'],
  'Northern Europe': ['northern europe', 'nordic', 'north atlantic', 'europe'],
  'Western Europe': ['western europe', 'europe', 'north atlantic'],
  'Southern Europe': ['southern europe', 'mediterranean', 'europe'],
  'Eastern Europe': ['eastern europe', 'black sea', 'europe'],
  'Central Europe': ['central europe', 'danube', 'europe'],
  'Southeast Europe': ['southeast europe', 'balkans', 'mediterranean', 'europe'],
};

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

  const subregion = area?.subregion || TERRITORY_SUBREGION[country] || '';
  const regionalSet = new Set<string>();

  if (subregion) {
    regionalSet.add(subregion.toLowerCase());
    for (const kw of SUBREGION_CLIMATE_KEYWORDS[subregion] ?? []) {
      regionalSet.add(kw);
    }
    for (const neighbour of getBaselineAreasBySubregion(subregion)) {
      if (neighbour.name.toLowerCase() !== country.toLowerCase() && neighbour.name.length >= 4) {
        regionalSet.add(neighbour.name.toLowerCase());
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
 * Builds verified local weather and disaster monitoring update cards for ANY of the 249 ISO countries:
 * 1. Curated national meteorological / disaster agencies (from hotspotServices & services)
 * 2. Official statutory agencies in baselineIndex.json (78 verified agencies across 59 countries)
 * 3. National Red Cross / Red Crescent society (215 countries in baselineIndex.json)
 * 4. Official UN OCHA ReliefWeb live country monitor fallback so all 249 countries have verified local portals
 */
export function buildCountryAgencyUpdates(country: string): UpdateItem[] {
  if (!country || country === 'Global') return [];

  const cards: UpdateItem[] = [];
  const seenUrls = new Set<string>();
  const nowIso = new Date().toISOString();

  const curatedMetOrDisaster = [...HOTSPOT_RELIEF_SERVICES, ...RELIEF_SERVICES].filter(
    (s) =>
      s.countries.includes(country) &&
      (s.jurisdictionLabel.toLowerCase().includes('meteorological') ||
        s.jurisdictionLabel.toLowerCase().includes('disaster') ||
        s.jurisdictionLabel.toLowerCase().includes('civil defence') ||
        s.jurisdictionLabel.toLowerCase().includes('emergency') ||
        s.id.includes('inamhi') ||
        s.id.includes('sngr') ||
        s.id.includes('senamhi') ||
        s.id.includes('imd') ||
        s.id.includes('bom') ||
        s.id.includes('fema') ||
        s.id.includes('nema')),
  );

  for (const svc of curatedMetOrDisaster) {
    if (seenUrls.has(svc.url)) continue;
    seenUrls.add(svc.url);
    cards.push({
      id: `local-agency-${svc.id}`,
      title: `${svc.name} (${country})`,
      source: svc.organisation,
      publishedAt: nowIso,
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
    if (cards.length >= 2) break;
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
        publishedAt: nowIso,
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

  if (area?.society?.url && cards.length < 2 && !seenUrls.has(area.society.url)) {
    seenUrls.add(area.society.url);
    cards.push({
      id: `baseline-society-${area.code.toLowerCase()}`,
      title: `${area.society.name} severe weather and community updates`,
      source: area.society.name,
      publishedAt: nowIso,
      formattedDate: 'Live official portal',
      url: area.society.url,
      summary: `Official National Red Cross or Red Crescent preparedness alerts, local response updates, and emergency relief coordination in ${country}.`,
      body: [
        `${area.society.name} coordinates community disaster preparedness, emergency shelter, clean water, and severe weather relief across ${country}.`,
        `Visit their official portal for current local branch advisories and emergency support updates.`,
      ],
      scope: 'local',
    });
  }

  if (cards.length < 2) {
    const rwUrl = `https://reliefweb.int/updates?search=${encodeURIComponent(country)}`;
    if (!seenUrls.has(rwUrl)) {
      cards.push({
        id: `reliefweb-country-${country.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        title: `UN OCHA ReliefWeb weather and crisis updates for ${country}`,
        source: 'UN OCHA ReliefWeb',
        publishedAt: nowIso,
        formattedDate: 'Live official portal',
        url: rwUrl,
        summary: `Verified humanitarian situation reports, flood and drought bulletins, and local emergency updates filed for ${country}.`,
        body: [
          `UN OCHA ReliefWeb aggregates official disaster and severe weather situation reports from national authorities, Red Cross partners, and humanitarian agencies operating in ${country}.`,
          `Open the live country monitor to read the newest verified weather and crisis bulletins for ${country}.`,
        ],
        scope: 'local',
      });
    }
  }

  return cards;
}

/**
 * Classifies and ranks updates for a selected country:
 * 1. Live local country reports & alerts (ReliefWeb country feed, GDACS/NASA matching country)
 * 2. Official national meteorological/disaster agency portals for that country
 * 3. Regional alerts in the same climate subregion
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
