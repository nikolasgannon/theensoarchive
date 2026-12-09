export interface UserSettings {
  country: string;
  city: string;
  language: string;
  aiPromptsEnabled?: boolean;
  region?: string;
  coords?: GeoCoords;
}

export type CategoryId =
  | 'food-water'
  | 'housing-evacuation'
  | 'money-help'
  | 'support-counselling'
  | 'domestic-violence'
  | 'everyday-needs'
  | 'health-wellbeing'
  | 'advice-advocacy'
  | 'work-learning';

export interface SubOption {
  id: string;
  label: string;
  keywords: string[];
}

export interface ReliefCategory {
  id: CategoryId;
  title: string;
  sublabel: string;
  subOptions: SubOption[];
  shortTermSteps: string[];
  longTermSteps: string[];
}

export type ActionHorizon = 'immediate' | 'recovery' | 'both';

export type JurisdictionLevel =
  | 'local'
  | 'state'
  | 'national'
  | 'international';

export type AccessFeatureType =
  | 'wheelchair'
  | 'free'
  | 'no-referral'
  | 'multilingual'
  | 'confidential'
  | 'phone-online';

export interface AccessFeature {
  type: AccessFeatureType;
  label: string;
}

export interface GeoCoords {
  lat: number;
  lng: number;
}

export interface ReliefService {
  id: string;
  name: string;
  url: string;
  organisation: string;
  jurisdiction: JurisdictionLevel;
  jurisdictionLabel: string;
  countries: string[]; // ['Australia'] or ['*'] for international
  states?: string[];
  cities?: string[]; // lowercase city matches
  districts?: string[];
  serviceRadiusKm?: number;
  categories: CategoryId[];
  subOptions?: string[]; // subOption IDs
  locationText: string;
  hours: string;
  servicesProvidedInline: string;
  summary: string;
  eligibility: string[];
  accessFeatures: AccessFeature[];
  coords?: GeoCoords;
  phone?: string;
  actionHorizon?: ActionHorizon;
}

export interface TravelEstimate {
  distanceKm: number;
  walkMinutes: number;
  transitMinutes: number;
  driveMinutes: number;
  isRemote?: boolean;
}

export type EnsoTopicId =
  | 'el-nino'
  | 'la-nina'
  | 'enso-neutral'
  | 'climate-intensification';

export interface EnsoSection {
  heading: string;
  paragraphs: string[];
}

export interface EnsoTopic {
  id: EnsoTopicId;
  title: string;
  summary: string;
  sections: EnsoSection[];
}

export interface RegionalRiskProfile {
  regionName: string;
  countries: string[];
  elNino: string;
  laNina: string;
  ensoNeutral: string;
  climateIntensification: string;
}

export interface UpdateItem {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  formattedDate: string;
  url: string;
  summary: string;
  body: string[];
  scope?: 'local' | 'regional' | 'global';
}

export interface EmergencyContact {
  label: string;
  number: string;
}

export type WeatherIconKind =
  | 'sun'
  | 'partly-cloudy'
  | 'cloud'
  | 'fog'
  | 'rain'
  | 'heavy-rain'
  | 'storm'
  | 'snow';

export interface ForecastDay {
  date: string;
  dayLabel: string;
  weatherCode: number;
  condition: string;
  iconKind: WeatherIconKind;
  tempMaxC: number;
  tempMinC: number;
  rainChancePct: number;
  rainMm: number;
  windGustMaxKmh: number;
  uvIndexMax: number;
}

export interface WeatherHeadsUp {
  level: 'heat' | 'rain' | 'wind' | 'uv';
  title: string;
  detail: string;
}

export interface MainWeatherImpact {
  label: string;
  tone: 'warm' | 'cool' | 'calm';
}

export interface LocalForecast {
  locationLabel: string;
  resolvedPlace: string;
  timezone: string;
  updatedAt: string;
  current: {
    tempC: number;
    feelsLikeC: number;
    weatherCode: number;
    condition: string;
    iconKind: WeatherIconKind;
    windKmh: number;
    windGustKmh: number;
    rainMm: number;
  };
  headsUp: WeatherHeadsUp[];
  days: ForecastDay[];
  attribution: string;
}
