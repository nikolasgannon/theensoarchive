import type { CategoryId, EmergencyContact, ReliefService } from '../types';
import rawBaseline from './baselineIndex.json';

export interface BaselineAgency {
  name: string;
  type: 'emergency' | 'meteorological';
  url: string;
}

export interface BaselineArea {
  areaCode: string;
  code: string;
  name: string;
  type: 'country' | 'region';
  region: string;
  subregion: string;
  capital: string;
  nativeNames: string[];
  emergencyNumbers: EmergencyContact[];
  society: {
    id: string;
    name: string;
    url: string;
  };
  agencies: BaselineAgency[];
}

export interface LocalDirectoryLink {
  name: string;
  url: string;
  description: string;
}

const IFRC_DIRECTORY_URL = 'https://www.ifrc.org/national-societies-directory';

const BASELINE_AREAS = rawBaseline as BaselineArea[];

/**
 * Maps ISO_COUNTRIES display names to baselineIndex.json areaName values where naming differs.
 */
const ISO_TO_BASELINE_NAME: Record<string, string> = {
  'Virgin Islands (British)': 'British Virgin Islands',
  Czechia: 'Czech Republic',
  'Korea (North)': "Democratic People's Republic of Korea",
  'Congo (Democratic Republic)': 'Democratic Republic of Congo',
  'Congo (Democratic Republic of the)': 'Democratic Republic of Congo',
  Vietnam: 'Viet Nam',
  Eswatini: 'Eswatini, Kingdom of',
  'Falkland Islands': 'Falkland Islands (Malvinas)',
  Gambia: 'Gambia, Republic of The',
  Iran: 'Iran, Islamic Republic of',
  Laos: "Lao People's Democratic Republic",
  Micronesia: 'Micronesia, Federated States of',
  Moldova: 'Moldova, Republic of',
  'Korea (South)': 'Republic of Korea',
  'Saint Helena, Ascension and Tristan da Cunha': 'Saint Helena',
  Tanzania: 'Tanzania, United Republic of',
  'Turks and Caicos Islands': 'Turks and Caicos islands',
  'Virgin Islands (U.S.)': 'United States Virgin Islands',
};

const BY_NAME_LOWER = new Map<string, BaselineArea>();
const BY_CODE_UPPER = new Map<string, BaselineArea>();

for (const area of BASELINE_AREAS) {
  BY_NAME_LOWER.set(area.name.toLowerCase(), area);
  if (area.code) {
    BY_CODE_UPPER.set(area.code.toUpperCase(), area);
  }
}

export function formatEmergencyNumber(raw: string): string {
  return raw.trim().replace(/-/g, ' ').replace(/\s+/g, ' ');
}

export function findBaselineArea(countryName: string): BaselineArea | undefined {
  if (!countryName || countryName === 'Global') return undefined;
  const aliased = ISO_TO_BASELINE_NAME[countryName] ?? countryName;
  return BY_NAME_LOWER.get(aliased.toLowerCase()) ?? BY_CODE_UPPER.get(countryName.toUpperCase());
}

export function getBaselineAreasBySubregion(subregion: string): BaselineArea[] {
  if (!subregion) return [];
  return BASELINE_AREAS.filter((area) => area.subregion === subregion);
}

export function getCountrySearchHaystack(countryName: string): string {
  const area = findBaselineArea(countryName);
  if (!area) return countryName.toLowerCase();
  return [
    countryName,
    area.name,
    area.code,
    area.capital,
    area.region,
    area.subregion,
    ...area.nativeNames,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function getBaselineEmergencyContacts(countryName: string): EmergencyContact[] {
  const area = findBaselineArea(countryName);
  if (!area || area.emergencyNumbers.length === 0) return [];
  return area.emergencyNumbers.map((entry) => ({
    label: entry.label,
    number: formatEmergencyNumber(entry.number),
  }));
}

const RED_CROSS_CATEGORIES: CategoryId[] = [
  'food-water',
  'housing-evacuation',
  'health-wellbeing',
  'everyday-needs',
  'support-counselling',
];

const EMERGENCY_AGENCY_CATEGORIES: CategoryId[] = [
  'housing-evacuation',
  'food-water',
  'advice-advocacy',
  'work-learning',
];

const MET_AGENCY_CATEGORIES: CategoryId[] = ['housing-evacuation', 'advice-advocacy'];

function normalizeUrlKey(url: string): string {
  return url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');
}

const baselineServiceCache = new Map<string, ReliefService[]>();
const baselineServiceById = new Map<string, ReliefService>();

export function getBaselineServicesForCountry(countryName: string): ReliefService[] {
  if (!countryName || countryName === 'Global') return [];
  const cached = baselineServiceCache.get(countryName);
  if (cached) return cached;

  const area = findBaselineArea(countryName);
  if (!area) {
    baselineServiceCache.set(countryName, []);
    return [];
  }

  const built: ReliefService[] = [];

  if (area.society?.name) {
    const isRegion = area.type === 'region';
    const redCrossService: ReliefService = {
      id: area.society.id,
      name: area.society.name,
      url: area.society.url || IFRC_DIRECTORY_URL,
      organisation: area.society.name,
      jurisdiction: isRegion ? 'international' : 'national',
      jurisdictionLabel: isRegion ? 'Regional Red Cross body' : 'National Red Cross / Red Crescent',
      countries: [countryName],
      categories: RED_CROSS_CATEGORIES,
      locationText: isRegion ? area.name : `Nationwide (${countryName})`,
      hours: 'Varies by local branch',
      servicesProvidedInline:
        'Emergency shelter, food parcels, clean drinking water, first aid, and community disaster recovery support.',
      summary: `${area.society.name} is the accredited Red Cross or Red Crescent society serving ${countryName}. Contact local branches for emergency relief supplies, shelter referrals, and disaster recovery support during severe weather.`,
      eligibility: [
        'Available to individuals and families affected by severe weather or disasters.',
        'No referral required.',
      ],
      accessFeatures: [
        { type: 'free', label: 'Free service' },
        { type: 'no-referral', label: 'No referral required' },
      ],
    };
    built.push(redCrossService);
    baselineServiceById.set(redCrossService.id, redCrossService);
  }

  for (const agency of area.agencies) {
    const slug = agency.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 48);
    const id = `agency-${(area.code || area.areaCode).toLowerCase()}-${slug}`;
    const isEmergency = agency.type === 'emergency';

    const agencyService: ReliefService = {
      id,
      name: agency.name,
      url: agency.url,
      organisation: agency.name,
      jurisdiction: 'national',
      jurisdictionLabel: isEmergency
        ? 'National emergency agency'
        : 'National meteorological agency',
      countries: [countryName],
      categories: isEmergency ? EMERGENCY_AGENCY_CATEGORIES : MET_AGENCY_CATEGORIES,
      locationText: area.capital ? `${area.capital} and nationwide (${countryName})` : `Nationwide (${countryName})`,
      hours: '24/7 official advisories online',
      servicesProvidedInline: isEmergency
        ? 'Official severe weather alerts, civil defence coordination, evacuation notices, and public disaster response portals.'
        : 'Official severe weather warnings, cyclone and flood outlooks, seasonal ENSO bulletins, and public hazard advisories.',
      summary: isEmergency
        ? `${agency.name} is an official national emergency management agency for ${countryName}, publishing live evacuation notices and disaster response guidance.`
        : `${agency.name} is the official national meteorological service for ${countryName}, issuing verified flood, storm, heatwave, and tropical cyclone warnings.`,
      eligibility: [
        `Publicly accessible to everyone in ${countryName}.`,
        'No sign-in or referral required.',
      ],
      accessFeatures: [
        { type: 'free', label: 'Free service' },
        { type: 'phone-online', label: 'Online alerts and guidance' },
      ],
    };
    built.push(agencyService);
    baselineServiceById.set(agencyService.id, agencyService);
  }

  baselineServiceCache.set(countryName, built);
  return built;
}

export function mergeWithBaselineServices(
  curatedServices: ReliefService[],
  countryName: string,
): ReliefService[] {
  const baseline = getBaselineServicesForCountry(countryName);
  if (baseline.length === 0) return curatedServices;

  const existingUrls = new Set<string>();
  const existingNames = new Set<string>();
  for (const svc of curatedServices) {
    if (svc.countries.includes(countryName) || svc.countries.includes('*')) {
      existingUrls.add(normalizeUrlKey(svc.url));
      existingNames.add(svc.organisation.trim().toLowerCase());
    }
  }

  const additions = baseline.filter(
    (svc) =>
      !existingUrls.has(normalizeUrlKey(svc.url)) &&
      !existingNames.has(svc.organisation.trim().toLowerCase()),
  );

  return additions.length > 0 ? [...curatedServices, ...additions] : curatedServices;
}

export function findBaselineServiceById(serviceId: string): ReliefService | undefined {
  const hit = baselineServiceById.get(serviceId);
  if (hit) return hit;

  for (const area of BASELINE_AREAS) {
    if (area.society.id === serviceId || serviceId.startsWith(`agency-${area.code.toLowerCase()}-`)) {
      const built = getBaselineServicesForCountry(area.name);
      const found = built.find((s) => s.id === serviceId);
      if (found) return found;
    }
  }
  return undefined;
}

const COUNTRY_LOCAL_DIRECTORIES: Record<string, LocalDirectoryLink[]> = {
  Australia: [
    {
      name: 'Ask Izzy',
      url: 'https://askizzy.org.au/',
      description: 'Live local directory for food relief, crisis accommodation, material aid, and support services by suburb or postcode.',
    },
    {
      name: 'Healthdirect Service Finder',
      url: 'https://www.healthdirect.gov.au/australian-health-services',
      description: 'Official Australian government finder for nearby clinics, pharmacies, and after-hours medical care.',
    },
  ],
  'United States': [
    {
      name: '211 Community Services',
      url: 'https://www.211.org/',
      description: 'Official local directory connecting residents to nearby food pantries, shelters, utility relief, and disaster support.',
    },
    {
      name: 'American Red Cross Local Chapters',
      url: 'https://www.redcross.org/find-your-local-chapter.html',
      description: 'Find open local shelters, recovery centres, and county Red Cross chapters.',
    },
  ],
  Canada: [
    {
      name: '211 Canada',
      url: 'https://211.ca/',
      description: 'Official directory for local municipal shelters, food banks, financial assistance, and community support across Canada.',
    },
    {
      name: 'Canadian Red Cross Local Branches',
      url: 'https://www.redcross.ca/in-your-community',
      description: 'Locate provincial and local Red Cross emergency reception centres and recovery assistance.',
    },
  ],
  'United Kingdom': [
    {
      name: 'Citizens Advice',
      url: 'https://www.citizensadvice.org.uk/',
      description: 'Free local advice on emergency grants, housing, flood insurance, and council support.',
    },
    {
      name: 'GOV.UK Find your local council',
      url: 'https://www.gov.uk/find-local-council',
      description: 'Official directory to reach your local council emergency rest centres and sandbag or flood assistance.',
    },
  ],
  'New Zealand': [
    {
      name: 'Civil Defence Emergency Management Groups',
      url: 'https://www.civildefence.govt.nz/find-your-civil-defence-group',
      description: 'Find your regional Civil Defence centre, local welfare hubs, and live evacuation notices.',
    },
    {
      name: 'Healthpoint New Zealand',
      url: 'https://www.healthpoint.co.nz/',
      description: 'Up-to-date directory of nearby urgent care clinics, pharmacies, and community health services.',
    },
  ],
  Ecuador: [
    {
      name: 'Secretaría Nacional de Gestión de Riesgos (SNGR)',
      url: 'https://www.gestionderiesgos.gob.ec/',
      description: 'Official cantonal emergency updates, active shelter lists, and flood or drought advisories across Ecuador.',
    },
    {
      name: 'Portal Ciudadano GOB.EC (MIES)',
      url: 'https://www.gob.ec/mies',
      description: 'Official citizen directory for emergency family relief, disaster cash support, and local social services.',
    },
  ],
  Peru: [
    {
      name: 'INDECI (GOB.PE)',
      url: 'https://www.gob.pe/indeci',
      description: 'Official Peruvian civil defence portal for municipal flood shelters, mudslide alerts, and relief kits.',
    },
    {
      name: 'MIDIS Social Assistance (GOB.PE)',
      url: 'https://www.gob.pe/midis',
      description: 'Directory of national family support programmes and community food assistance across Peru.',
    },
  ],
  Colombia: [
    {
      name: 'GOV.CO Citizen Services',
      url: 'https://www.gov.co/',
      description: 'Official Colombian government portal linking municipal disaster aid, health, and recovery programmes.',
    },
    {
      name: 'Defensa Civil Colombiana',
      url: 'https://www.defensacivil.gov.co/',
      description: 'Local civil defence branches supporting flood rescue, wildfire response, and community preparedness.',
    },
  ],
  Brazil: [
    {
      name: 'Defesa Civil Nacional (GOV.BR)',
      url: 'https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil',
      description: 'Official federal civil defence hub coordinating state and municipal flood and drought response.',
    },
    {
      name: 'MDS Social Assistance and CRAS (GOV.BR)',
      url: 'https://www.gov.br/mds/pt-br',
      description: 'Find local CRAS family assistance centres, emergency housing aid, and food support.',
    },
  ],
  Philippines: [
    {
      name: 'DSWD Disaster Response',
      url: 'https://www.dswd.gov.ph/',
      description: 'Official directory for family food packs, emergency cash grants, and regional field office relief.',
    },
    {
      name: 'Department of Agriculture',
      url: 'https://www.da.gov.ph/',
      description: 'El Niño drought recovery, seed replacement, and irrigation support for local farming households.',
    },
  ],
  Indonesia: [
    {
      name: 'Kemensos Social Disaster Relief',
      url: 'https://kemensos.go.id/',
      description: 'Official Indonesian social ministry portal for Tagana local field teams, kitchens, and disaster grants.',
    },
  ],
  'South Africa': [
    {
      name: 'GOV.ZA Social Benefits and Disaster Relief',
      url: 'https://www.gov.za/services/social-benefits',
      description: 'Official South African government portal for social relief of distress grants and municipal support.',
    },
    {
      name: 'SADAG Support Groups and Helplines',
      url: 'https://www.sadag.org/',
      description: 'Directory of free local counselling lines and community mental health support across South Africa.',
    },
  ],
};

export function getLocalDirectoriesForCountry(countryName: string): LocalDirectoryLink[] {
  const curated = COUNTRY_LOCAL_DIRECTORIES[countryName];
  if (curated) return curated;

  const area = findBaselineArea(countryName);
  const links: LocalDirectoryLink[] = [];

  if (area?.society?.name) {
    links.push({
      name: area.society.name,
      url: area.society.url || IFRC_DIRECTORY_URL,
      description: `Official National Red Cross or Red Crescent society for ${countryName}, with local branch contacts and emergency relief updates.`,
    });
  }

  if (links.length === 0 || links[0].url !== IFRC_DIRECTORY_URL) {
    links.push({
      name: 'IFRC National Societies Directory',
      url: IFRC_DIRECTORY_URL,
      description: 'Official global directory of accredited Red Cross and Red Crescent societies and regional relief branches.',
    });
  }

  return links;
}
