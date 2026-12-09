import type { ReliefService } from '../../types';
import { BASE_RELIEF_SERVICES } from './base';
import { HOTSPOT_RELIEF_SERVICES } from './hotspots';
import { HOTSPOT_RELIEF_SERVICES_WAVE2 } from './hotspotsWave2';
import { HOTSPOT_RELIEF_SERVICES_WAVE3 } from './hotspotsWave3';
import { HOTSPOT_RELIEF_SERVICES_WAVE4 } from './hotspotsWave4';
import { LOCAL_CITY_RELIEF_SERVICES } from './localCities';
import { LOCAL_SUBJECT_RELIEF_SERVICES } from './localSubjects';
import { LOCAL_LATAM_CARIBBEAN_SERVICES } from './localLatamCaribbean';
import { LOCAL_ASIA_SERVICES } from './localAsia';
import { LOCAL_PACIFIC_AFRICA_SERVICES } from './localPacificAfrica';
import { LOCAL_MENA_EUROPE_SERVICES } from './localMenaEurope';
import { LOCAL_GLOBAL_EXPANSION_SERVICES } from './localGlobalExpansion';
import { LOCAL_LATAM_FRONTLINE_SERVICES } from './localLatamFrontline';
import { LOCAL_ASIA_PACIFIC_FRONTLINE_SERVICES } from './localAsiaPacificFrontline';
import { LOCAL_AFRICA_FRONTLINE_SERVICES } from './localAfricaFrontline';
import { LOCAL_NA_EUROPE_FRONTLINE_SERVICES } from './localNorthAmericaEuropeFrontline';

export { BASE_RELIEF_SERVICES };

export const RELIEF_SERVICES: ReliefService[] = [
  ...BASE_RELIEF_SERVICES,
  ...HOTSPOT_RELIEF_SERVICES,
  ...HOTSPOT_RELIEF_SERVICES_WAVE2,
  ...HOTSPOT_RELIEF_SERVICES_WAVE3,
  ...HOTSPOT_RELIEF_SERVICES_WAVE4,
  ...LOCAL_CITY_RELIEF_SERVICES,
  ...LOCAL_SUBJECT_RELIEF_SERVICES,
  ...LOCAL_LATAM_CARIBBEAN_SERVICES,
  ...LOCAL_ASIA_SERVICES,
  ...LOCAL_PACIFIC_AFRICA_SERVICES,
  ...LOCAL_MENA_EUROPE_SERVICES,
  ...LOCAL_GLOBAL_EXPANSION_SERVICES,
  ...LOCAL_LATAM_FRONTLINE_SERVICES,
  ...LOCAL_ASIA_PACIFIC_FRONTLINE_SERVICES,
  ...LOCAL_AFRICA_FRONTLINE_SERVICES,
  ...LOCAL_NA_EUROPE_FRONTLINE_SERVICES,
];
