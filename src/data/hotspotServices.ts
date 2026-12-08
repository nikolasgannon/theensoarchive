import type { ReliefService } from '../types';

/**
 * Verified local, municipal, regional, and national relief services for high-impact
 * El Niño and ENSO hotspot countries worldwide.
 *
 * Every URL in this file was live-checked against official government, municipal,
 * meteorological, and recognised humanitarian domains.
 */
export const HOTSPOT_RELIEF_SERVICES: ReliefService[] = [
  // =========================================================================
  // ECUADOR - Coastal flooding, landslides, highland drought & power recovery
  // =========================================================================
  {
    id: 'ec-guayaquil-municipio',
    name: 'Municipio de Guayaquil, Gestión de Riesgos y Ayuda Humanitaria',
    url: 'https://www.guayaquil.gob.ec/',
    organisation: 'Alcaldía de Guayaquil',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Ecuador'],
    states: ['Guayas'],
    cities: ['guayaquil', 'duran', 'samborondon'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: [
      'evacuation-centre',
      'home-repairs',
      'emergency-food',
      'drinking-water',
      'clothing-bedding',
      'volunteer-recovery',
    ],
    locationText: 'Guayaquil and Guayas coastal parishes',
    hours: '24/7 emergency municipal dispatch via ECU 911; municipal portals daily',
    servicesProvidedInline:
      'Local flood shelters, clean drinking water tankers, emergency food kits, storm drain clearing, and neighbourhood recovery coordination.',
    summary:
      'Municipal disaster response and coastal flood recovery portal for Guayaquil residents affected by El Niño heavy rain, overflowing estuaries, or infrastructure damage.',
    eligibility: [
      'Residents and families in Guayaquil and surrounding Guayas sectors affected by floods, storms, or landslides.',
      'Free municipal assistance with no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -2.171, lng: -79.9224 },
    phone: '911',
    actionHorizon: 'both',
  },
  {
    id: 'ec-quito-municipio',
    name: 'Municipio de Quito, COE Metropolitano y Ayuda Social',
    url: 'https://www.quito.gob.ec/',
    organisation: 'Alcaldía del Distrito Metropolitano de Quito',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Ecuador'],
    states: ['Pichincha'],
    cities: ['quito', 'cumbaya', 'tumbaco', 'sangolqui'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: [
      'evacuation-centre',
      'home-repairs',
      'drinking-water',
      'emergency-food',
      'clothing-bedding',
      'volunteer-recovery',
    ],
    locationText: 'Distrito Metropolitano de Quito, Pichincha',
    hours: '24/7 emergency operations via ECU 911; Patronato Municipal offices Monday to Friday',
    servicesProvidedInline:
      'Landslide and mudslide emergency shelter, water rationing and tanker updates, dry-season wildfire response, and municipal family assistance.',
    summary:
      'Quito metropolitan emergency and social support hub covering both steep-slope landslide and flash-flood incidents and dry-season drought or power-cut disruptions.',
    eligibility: [
      'Households across urban and rural parishes of Quito affected by severe weather, drought, or landslides.',
      'Open to all local residents regardless of immigration status.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -0.1807, lng: -78.4678 },
    phone: '911',
    actionHorizon: 'both',
  },
  {
    id: 'ec-ecu911',
    name: 'ECU 911, Integrated Emergency Response',
    url: 'https://www.ecu911.gob.ec/',
    organisation: 'Servicio Integrado de Seguridad ECU 911',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Emergency Service',
    countries: ['Ecuador'],
    categories: ['housing-evacuation', 'health-wellbeing', 'domestic-violence'],
    subOptions: ['evacuation-centre', 'first-aid-clinics', 'immediate-safety'],
    locationText: 'Nationwide across all 24 provinces of Ecuador',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Immediate rescue, ambulance dispatch, firefighting, flood evacuation coordination, and urgent family safety response.',
    summary:
      'Ecuador national unified emergency response centre connecting fire, police, medical, Red Cross, and risk management teams across coast, highlands, Amazon, and Galápagos.',
    eligibility: [
      'Anyone in Ecuador facing an immediate life-threatening emergency, flood, landslide, fire, or safety threat.',
      'Toll-free from any landline or mobile phone.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 phone dispatch' },
    ],
    phone: '911',
    actionHorizon: 'immediate',
  },
  {
    id: 'ec-sngr',
    name: 'Secretaría Nacional de Gestión de Riesgos (SNGR)',
    url: 'https://www.gestionderiesgos.gob.ec/',
    organisation: 'Government of Ecuador',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Ecuador'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: [
      'evacuation-centre',
      'temporary-accommodation',
      'emergency-food',
      'drinking-water',
      'clothing-bedding',
      'volunteer-recovery',
    ],
    locationText: 'Nationwide across Ecuador (headquartered in Samborondón, Guayas)',
    hours: '24/7 national emergency monitoring and situation bulletins',
    servicesProvidedInline:
      'Official shelter locations, humanitarian aid kit distribution, flood and drought emergency declarations, and cantonal recovery coordination.',
    summary:
      'Ecuador national disaster risk agency coordinating evacuation shelters, humanitarian assistance, and provincial recovery for El Niño floods, landslides, and drought.',
    eligibility: [
      'All communities and municipalities in Ecuador affected by severe weather or geological hazards.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Online alerts and local COE hubs' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'ec-inamhi',
    name: 'INAMHI, National Flood, Rain & Drought Alerts',
    url: 'https://www.inamhi.gob.ec/',
    organisation: 'Instituto Nacional de Meteorología e Hidrología',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Meteorological Service',
    countries: ['Ecuador'],
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'drinking-water', 'heat-smoke-health'],
    locationText: 'Nationwide across Ecuador (Coast, Sierra, Amazon, and Galápagos)',
    hours: 'Updated continuously online',
    servicesProvidedInline:
      'River level bulletins, heavy rain warnings, UV and heat advisories, and regional drought monitoring.',
    summary:
      'Official Ecuadorian weather and hydrology service publishing early warnings for coastal flooding, highland drought conditions, and extreme rainfall events.',
    eligibility: [
      'Open public weather and hydrological alert portal for every province in Ecuador.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online bulletins' },
    ],
    actionHorizon: 'immediate',
  },
  {
    id: 'ec-mies',
    name: 'MIES, Emergency Family Relief & Social Assistance',
    url: 'https://www.gob.ec/mies',
    organisation: 'Ministerio de Inclusión Económica y Social',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Government Service',
    countries: ['Ecuador'],
    categories: ['money-help', 'food-water', 'everyday-needs', 'support-counselling'],
    subOptions: [
      'disaster-grants',
      'emergency-bills',
      'emergency-food',
      'infant-nutrition',
      'clothing-bedding',
      'hygiene-packs',
      'youth-family-support',
    ],
    locationText: 'District offices nationwide across Ecuador and online via gob.ec',
    hours: 'Online 24/7; district offices Monday to Friday 8:00 AM to 5:00 PM',
    servicesProvidedInline:
      'Bono de Contingencia emergency cash grants, family food and hygiene kits, infant nutrition support, and ongoing social protection.',
    summary:
      'National social inclusion ministry providing emergency disaster cash transfers, household recovery kits, and longer-term financial protection for vulnerable families.',
    eligibility: [
      'Affected Ecuadorian households registered in the disaster damage census or Social Registry.',
      'Priority support for families with young children, older adults, and people with disabilities.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online via gob.ec and local offices' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'ec-msp-171',
    name: 'Línea 171, Public Health & Mental Health Support (Option 6)',
    url: 'https://www.gob.ec/msp',
    organisation: 'Ministerio de Salud Pública del Ecuador',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Health Service',
    countries: ['Ecuador'],
    categories: ['health-wellbeing', 'support-counselling'],
    subOptions: [
      'first-aid-clinics',
      'emergency-prescriptions',
      'heat-smoke-health',
      'crisis-helpline',
      'disaster-trauma',
    ],
    locationText: 'Nationwide telephone service and public health centres across Ecuador',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Free medical guidance, public clinic appointments, emergency prescription advice, and 24/7 psychological first aid via Option 6.',
    summary:
      'Ecuador Ministry of Public Health toll-free line connecting callers to public clinics for floodwater illness, dengue or heat care, and confidential crisis counselling.',
    eligibility: [
      'All residents in Ecuador; free from any landline or mobile phone.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Phone and clinic network' },
    ],
    phone: '171',
    actionHorizon: 'both',
  },
  {
    id: 'ec-mmdh-gbv',
    name: 'Ministerio de la Mujer y Derechos Humanos, Family Violence Support',
    url: 'https://www.gob.ec/mmdh',
    organisation: 'Government of Ecuador',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Protection Service',
    countries: ['Ecuador'],
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'disaster-trauma'],
    locationText: 'Servicios de Protección Integral (SPI) nationwide across Ecuador',
    hours: 'Emergency response 24/7 via ECU 911; SPI centres Monday to Friday',
    servicesProvidedInline:
      'Confidential safety planning, crisis refuge referrals, psychological care, and legal accompaniment for women and families experiencing violence.',
    summary:
      'National network of protection centres offering free, confidential refuge referrals, trauma support, and protective measures during emergencies and recovery.',
    eligibility: [
      'Women, children, and family members in Ecuador experiencing domestic or gender-based violence.',
      'Free and confidential with no police report required to speak with a specialist.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    phone: '911',
    actionHorizon: 'both',
  },
  {
    id: 'ec-defensoria-publica',
    name: 'Defensoría Pública & Defensoría del Pueblo, Free Legal & Rights Help',
    url: 'https://www.gob.ec/dp',
    organisation: 'Defensoría Pública del Ecuador',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Legal Service',
    countries: ['Ecuador'],
    categories: ['advice-advocacy', 'housing-evacuation', 'everyday-needs'],
    subOptions: ['disaster-legal-aid', 'tenancy-advocacy', 'insurance-disputes', 'documents-id'],
    locationText: 'Provincial legal offices nationwide across Ecuador',
    hours: 'Online requests 24/7; offices Monday to Friday 8:00 AM to 5:00 PM',
    servicesProvidedInline:
      'Free legal defence, tenancy and housing disputes, civil rights protection, and help replacing lost legal or identity documents.',
    summary:
      'Free national public legal service supporting households with post-disaster rental disputes, protection orders, consumer claims, and document recovery.',
    eligibility: [
      'People in Ecuador who cannot afford private legal representation.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
    ],
    actionHorizon: 'recovery',
  },
  {
    id: 'ec-agricultura-recovery',
    name: 'Ministerio de Agricultura y Ganadería, Farm & Livelihood Recovery',
    url: 'https://www.agricultura.gob.ec/',
    organisation: 'Government of Ecuador',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Recovery Agency',
    countries: ['Ecuador'],
    categories: ['money-help', 'work-learning'],
    subOptions: ['small-business-farm', 'employment-loss', 'volunteer-recovery'],
    locationText: 'Provincial agricultural offices across Coast, Sierra, and Amazon',
    hours: 'Online 24/7; provincial offices Monday to Friday',
    servicesProvidedInline:
      'Emergency agricultural insurance claims, flood- and drought-resilient seed packs, livestock feed assistance, and rural livelihood recovery.',
    summary:
      'Longer-term agricultural recovery programmes for small farmers and rural workers hit by coastal flooding or Andean highland drought.',
    eligibility: [
      'Small and medium farmers, fishers, and rural producers across Ecuador.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online and provincial offices' },
    ],
    actionHorizon: 'recovery',
  },

  // =========================================================================
  // PERU - Coastal El Niño rains, mudslides (huaicos) & Andean drought
  // =========================================================================
  {
    id: 'pe-indeci',
    name: 'INDECI, Civil Defence & Disaster Shelters',
    url: 'https://www.gob.pe/indeci',
    organisation: 'Instituto Nacional de Defensa Civil',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Peru'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'emergency-food', 'drinking-water', 'clothing-bedding'],
    locationText: 'Nationwide across Peru (COEN national operations and regional centres)',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Flood and huaico (mudslide) evacuation routes, emergency shelter modules, food and water rations, and civil defence alerts.',
    summary:
      'Peru national civil defence institute coordinating immediate evacuation, shelter kits, and regional disaster relief during El Niño storms and drought.',
    eligibility: [
      'All residents and communities in Peru affected by floods, landslides, drought, or earthquakes.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 hotline and online portal' },
    ],
    phone: '115',
    actionHorizon: 'immediate',
  },
  {
    id: 'pe-linea-100',
    name: 'Línea 100, 24/7 Family Violence & Safety Helpline',
    url: 'https://www.gob.pe/mimp',
    organisation: 'Ministerio de la Mujer y Poblaciones Vulnerables (MIMP)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Protection Service',
    countries: ['Peru'],
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'crisis-helpline'],
    locationText: 'Nationwide toll-free phone line and Centros Emergencia Mujer (CEM)',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Confidential crisis intervention, emergency refuge referrals, legal protection, and multilingual counselling in Spanish, Quechua, and Aymara.',
    summary:
      'Free 24/7 national helpline providing immediate safety guidance and direct links to local Centros Emergencia Mujer across Peru.',
    eligibility: [
      'Anyone in Peru experiencing or witnessing family or partner violence.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'multilingual', label: 'Spanish, Quechua & Aymara' },
      { type: 'phone-online', label: '24/7 phone helpline' },
    ],
    phone: '100',
    actionHorizon: 'both',
  },
  {
    id: 'pe-linea-113',
    name: 'Línea 113 Salud, Health & Mental Health Line',
    url: 'https://www.gob.pe/minsa',
    organisation: 'Ministerio de Salud del Perú (MINSA)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Health Service',
    countries: ['Peru'],
    categories: ['health-wellbeing', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'heat-smoke-health', 'emergency-prescriptions', 'crisis-helpline', 'disaster-trauma'],
    locationText: 'Nationwide across Peru',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Free medical triage, dengue and floodwater health advice, mental health counselling (Option 5), and local clinic referrals.',
    summary:
      'Ministry of Health toll-free line supporting Peru residents with urgent health advice, infectious-disease care after floods, and psychological crisis support.',
    eligibility: [
      'Open to everyone in Peru from any mobile or landline phone.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'phone-online', label: '24/7 phone and WhatsApp' },
    ],
    phone: '113',
    actionHorizon: 'both',
  },
  {
    id: 'pe-midis-midagri',
    name: 'MIDIS & MIDAGRI, Social Relief & Farm Recovery',
    url: 'https://www.gob.pe/midis',
    organisation: 'Ministerio de Desarrollo e Inclusión Social',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Recovery Agency',
    countries: ['Peru'],
    categories: ['money-help', 'food-water', 'work-learning'],
    subOptions: ['disaster-grants', 'small-business-farm', 'emergency-food', 'employment-loss'],
    locationText: 'Regional offices nationwide across Peru',
    hours: 'Online 24/7; regional offices Monday to Friday',
    servicesProvidedInline:
      'Emergency household cash support, community kitchens (ollas comunes), and links to MIDAGRI agricultural drought and flood recovery insurance.',
    summary:
      'National social protection and recovery programmes supporting low-income families, rural producers, and communities rebuilding after coastal floods or highland drought.',
    eligibility: [
      'Affected Peruvian households and smallholder farmers registered in disaster-declared districts.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online and district offices' },
    ],
    actionHorizon: 'recovery',
  },

  // =========================================================================
  // COLOMBIA - El Niño drought, wildfires, energy stress & flash floods
  // =========================================================================
  {
    id: 'co-bogota-idiger',
    name: 'Alcaldía de Bogotá, Emergency & Water Rationing Support',
    url: 'https://www.bogota.gov.co/',
    organisation: 'Alcaldía Mayor de Bogotá',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Colombia'],
    states: ['Cundinamarca', 'Bogotá D.C.'],
    cities: ['bogota', 'bogotá'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['evacuation-centre', 'drinking-water', 'emergency-food', 'volunteer-recovery'],
    locationText: 'Bogotá D.C. and surrounding localities',
    hours: '24/7 emergency dispatch via 123; online schedules daily',
    servicesProvidedInline:
      'Water supply schedules, wildfire smoke advisories, flash-flood alerts, and municipal family assistance.',
    summary:
      'Bogotá municipal portal coordinating drought water-conservation updates, wildfire response, and storm relief for city residents.',
    eligibility: [
      'Residents across all 20 localities of Bogotá D.C.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 4.711, lng: -74.0721 },
    phone: '123',
    actionHorizon: 'both',
  },
  {
    id: 'co-defensa-civil',
    name: 'Defensa Civil Colombiana, Rescue & Disaster Relief',
    url: 'https://www.defensacivil.gov.co/',
    organisation: 'Defensa Civil Colombiana',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Colombia'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'home-repairs', 'drinking-water', 'first-aid-clinics'],
    locationText: 'Nationwide across Colombia',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Search and rescue, wildfire and flood response, emergency first aid, evacuation centres, and water distribution.',
    summary:
      'Colombia civil defence network providing rapid volunteer and technical response for wildfires, drought water shortages, and sudden landslides.',
    eligibility: [
      'Any community or household in Colombia affected by weather emergencies.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 hotline 144' },
    ],
    phone: '144',
    actionHorizon: 'immediate',
  },
  {
    id: 'co-minsalud-linea155',
    name: 'Línea 155 & MinSalud, Family Safety & Mental Health Guidance',
    url: 'https://www.minsalud.gov.co/',
    organisation: 'Ministerio de Salud y Protección Social',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Health & Protection Service',
    countries: ['Colombia'],
    categories: ['domestic-violence', 'support-counselling', 'health-wellbeing', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'legal-protection', 'crisis-helpline', 'heat-smoke-health'],
    locationText: 'Nationwide across Colombia',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Confidential guidance on violence against women (Línea 155), mental health referral lines (192 Option 4), and wildfire smoke or heat health advice.',
    summary:
      'National Colombian health and protection services offering 24/7 confidential family violence guidance, legal pathways, and crisis mental health support.',
    eligibility: [
      'Free and confidential for anyone in Colombia.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'phone-online', label: '24/7 phone support' },
    ],
    phone: '155',
    actionHorizon: 'both',
  },
  {
    id: 'co-gov-recovery',
    name: 'GOV.CO, National Disaster Assistance & Citizen Services',
    url: 'https://www.gov.co/',
    organisation: 'Government of Colombia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Government Portal',
    countries: ['Colombia'],
    categories: ['money-help', 'advice-advocacy', 'everyday-needs', 'work-learning'],
    subOptions: ['disaster-grants', 'small-business-farm', 'documents-id', 'disaster-legal-aid', 'employment-loss'],
    locationText: 'Online nationwide across Colombia',
    hours: '24 hours, 7 days online',
    servicesProvidedInline:
      'Links to national disaster subsidies, ID replacement, agricultural relief, and public legal aid services.',
    summary:
      'Single official Colombian government portal connecting citizens to disaster recovery grants, farm assistance, and civil registry document replacements.',
    eligibility: [
      'Colombian citizens and residents affected by declared weather emergencies.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online portal' },
    ],
    actionHorizon: 'recovery',
  },

  // =========================================================================
  // BOLIVIA - Altiplano drought, wildfires & lowland river floods
  // =========================================================================
  {
    id: 'bo-videci',
    name: 'VIDECI, Viceministerio de Defensa Civil',
    url: 'https://www.defensacivil.gob.bo/',
    organisation: 'Government of Bolivia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Bolivia'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'emergency-food', 'drinking-water', 'clothing-bedding'],
    locationText: 'Nationwide across all 9 departments of Bolivia',
    hours: '24/7 emergency operations',
    servicesProvidedInline:
      'Flood evacuation, wildfire containment support, drinking water tankers for drought-hit municipalities, and humanitarian food packs.',
    summary:
      'Bolivia civil defence agency coordinating both emergency flood rescue in the lowlands and drought water delivery across the Altiplano and valleys.',
    eligibility: [
      'Communities and families across Bolivia affected by floods, wildfires, or drought.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    phone: '119',
    actionHorizon: 'immediate',
  },
  {
    id: 'bo-senamhi',
    name: 'SENAMHI Bolivia, Hydrological & Weather Warnings',
    url: 'https://senamhi.gob.bo/',
    organisation: 'Servicio Nacional de Meteorología e Hidrología',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Meteorological Service',
    countries: ['Bolivia'],
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'drinking-water', 'heat-smoke-health'],
    locationText: 'Nationwide across Bolivia',
    hours: 'Updated continuously online',
    servicesProvidedInline:
      'River flood alerts, drought advisories, frost and heatwave forecasts, and wildfire weather updates.',
    summary:
      'Official Bolivian weather and river monitoring agency issuing orange and red alerts for flooding, drought, and extreme temperatures.',
    eligibility: [
      'Open public weather warning portal across Bolivia.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online alerts' },
    ],
    actionHorizon: 'immediate',
  },
  {
    id: 'bo-minsalud',
    name: 'Ministerio de Salud y Deportes, Health & Recovery Care',
    url: 'https://www.minsalud.gob.bo/',
    organisation: 'Government of Bolivia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Health Service',
    countries: ['Bolivia'],
    categories: ['health-wellbeing', 'support-counselling', 'domestic-violence'],
    subOptions: ['first-aid-clinics', 'heat-smoke-health', 'disaster-trauma', 'immediate-safety'],
    locationText: 'Public health centres nationwide across Bolivia',
    hours: 'Health line 168 daily; public clinics nationwide',
    servicesProvidedInline:
      'Smoke inhalation care, floodwater infection clinics, universal public health access (SUS), and crisis referrals.',
    summary:
      'National public health ministry coordinating mobile medical brigades for flood- and wildfire-affected communities across Bolivia.',
    eligibility: [
      'All residents in Bolivia via public SUS health centres.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    phone: '168',
    actionHorizon: 'both',
  },

  // =========================================================================
  // BRAZIL - Southern floods (Rio Grande do Sul) & Amazon/Northeast drought
  // =========================================================================
  {
    id: 'br-rs-defesa-civil',
    name: 'Defesa Civil do Rio Grande do Sul, Flood & Storm Relief',
    url: 'https://www.defesacivil.rs.gov.br/',
    organisation: 'Governo do Estado do Rio Grande do Sul',
    jurisdiction: 'state',
    jurisdictionLabel: 'State Emergency Service',
    countries: ['Brazil'],
    states: ['Rio Grande do Sul'],
    cities: ['porto alegre', 'canoas', 'caxias do sul', 'pelotas', 'santa maria'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'emergency-food', 'drinking-water', 'volunteer-recovery'],
    locationText: 'Porto Alegre and municipalities across Rio Grande do Sul',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Real-time river flood warnings, active shelter directories, emergency donations, and state recovery coordination.',
    summary:
      'State civil defence portal for southern Brazil providing live evacuation instructions, shelter locations, and post-flood rebuilding updates.',
    eligibility: [
      'All residents across Rio Grande do Sul affected by severe storms or river flooding.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Phone 199 and online' },
    ],
    coords: { lat: -30.0346, lng: -51.2177 },
    phone: '199',
    actionHorizon: 'both',
  },
  {
    id: 'br-defesa-civil-nacional',
    name: 'Defesa Civil Nacional (199) & CEMADEN Alerts',
    url: 'https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil',
    organisation: 'Ministério da Integração e do Desenvolvimento Regional',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Brazil'],
    categories: ['housing-evacuation', 'food-water', 'money-help'],
    subOptions: ['evacuation-centre', 'home-repairs', 'drinking-water', 'disaster-grants'],
    locationText: 'Nationwide across Brazil',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Emergency civil defence dispatch (199), SMS flood and landslide alerts (40199), drought water-truck coordination, and municipal rebuilding funds.',
    summary:
      'Brazil national civil protection network handling southern flood emergencies, urban flash floods, and Amazon or Northeast drought relief.',
    eligibility: [
      'All residents and municipalities across Brazil.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Phone 199 and SMS alerts' },
    ],
    phone: '199',
    actionHorizon: 'both',
  },
  {
    id: 'br-mds-social',
    name: 'MDS, Auxílio Reconstrução & Social Assistance (CRAS)',
    url: 'https://www.gov.br/mds/pt-br',
    organisation: 'Ministério do Desenvolvimento e Assistência Social',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Recovery Agency',
    countries: ['Brazil'],
    categories: ['money-help', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['disaster-grants', 'emergency-bills', 'emergency-food', 'clothing-bedding', 'employment-loss'],
    locationText: 'Local CRAS centres across every municipality in Brazil',
    hours: 'Online 24/7; local CRAS centres Monday to Friday',
    servicesProvidedInline:
      'Emergency household rebuilding grants, Cadastro Único social aid, food baskets, and longer-term income protection.',
    summary:
      'Federal social development ministry connecting displaced or drought-affected families to municipal CRAS centres and financial recovery payments.',
    eligibility: [
      'Low-income and disaster-affected households in Brazil.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online and local CRAS offices' },
    ],
    actionHorizon: 'recovery',
  },
  {
    id: 'br-cvv-188',
    name: 'CVV (188), 24/7 Emotional Support',
    url: 'https://cvv.org.br/',
    organisation: 'Centro de Valorização da Vida',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Crisis Helpline',
    countries: ['Brazil'],
    categories: ['support-counselling'],
    subOptions: ['crisis-helpline', 'disaster-trauma', 'youth-family-support'],
    locationText: 'Nationwide phone and online chat across Brazil',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Free, anonymous emotional support and crisis listening by phone (188) and online chat.',
    summary:
      '24/7 volunteer crisis helpline supporting people across Brazil coping with disaster trauma, loss, or severe emotional distress.',
    eligibility: [
      'Open and free to anyone in Brazil.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 phone 188 and chat' },
    ],
    phone: '188',
    actionHorizon: 'both',
  },
  {
    id: 'br-ligue-180',
    name: 'Ligue 180, Central de Atendimento à Mulher',
    url: 'https://www.gov.br/mulheres/pt-br/ligue180',
    organisation: 'Ministério das Mulheres',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Protection Service',
    countries: ['Brazil'],
    categories: ['domestic-violence', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'disaster-legal-aid'],
    locationText: 'Nationwide phone and WhatsApp across Brazil',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Confidential family violence support, safe shelter referrals, protective measures, and legal rights guidance.',
    summary:
      'Free 24/7 national helpline connecting women experiencing violence or unsafe living conditions during emergencies to local shelters and legal protection.',
    eligibility: [
      'Free and confidential across Brazil.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 phone 180' },
    ],
    phone: '180',
    actionHorizon: 'both',
  },

  // =========================================================================
  // CHILE - Winter storms, river floods & central wildfire/drought seasons
  // =========================================================================
  {
    id: 'cl-senapred',
    name: 'SENAPRED, National Disaster Prevention & Response',
    url: 'https://senapred.cl/',
    organisation: 'Servicio Nacional de Prevención y Respuesta ante Desastres',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Chile'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'home-repairs', 'drinking-water'],
    locationText: 'Nationwide across Chile',
    hours: '24/7 SAE evacuation alerts and online bulletins',
    servicesProvidedInline:
      'Official evacuation alerts, regional shelter lists, wildfire and flood warnings, and emergency kit coordination.',
    summary:
      'Chile national disaster response agency coordinating immediate evacuations and regional recovery for severe storms, floods, and wildfires.',
    eligibility: [
      'All residents and communities across Chile.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Online alerts and phone' },
    ],
    phone: '600 586 7700',
    actionHorizon: 'immediate',
  },
  {
    id: 'cl-chileatiende',
    name: 'ChileAtiende, Emergency Bonuses, Housing & Legal Recovery',
    url: 'https://www.chileatiende.gob.cl/',
    organisation: 'Government of Chile',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Recovery Portal',
    countries: ['Chile'],
    categories: ['money-help', 'advice-advocacy', 'everyday-needs', 'work-learning', 'domestic-violence'],
    subOptions: [
      'disaster-grants',
      'small-business-farm',
      'documents-id',
      'disaster-legal-aid',
      'employment-loss',
      'immediate-safety',
    ],
    locationText: 'Online and branches nationwide across Chile',
    hours: 'Online 24/7; phone 101 Monday to Friday',
    servicesProvidedInline:
      'Bono de Recuperación disaster grants, home-rebuilding subsidies, free ID replacements, and access to Fono 1455 family violence support.',
    summary:
      'Unified Chilean public service portal for applying to emergency cash grants, housing rebuilding aid, and long-term recovery benefits.',
    eligibility: [
      'Affected households registered via the Ficha Básica de Emergencia (FIBE).',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online and phone 101' },
    ],
    phone: '101',
    actionHorizon: 'recovery',
  },
  {
    id: 'cl-minsal',
    name: 'Salud Responde (600 360 7777), Health & Mental Health',
    url: 'https://www.minsal.cl/',
    organisation: 'Ministerio de Salud de Chile',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Health Service',
    countries: ['Chile'],
    categories: ['health-wellbeing', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'emergency-prescriptions', 'heat-smoke-health', 'crisis-helpline', 'disaster-trauma'],
    locationText: 'Nationwide across Chile',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      '24/7 nurse and doctor phone guidance, smoke and floodwater health care, and suicide prevention line *4141.',
    summary:
      'Chile public health service providing round-the-clock medical guidance, prescription support, and mental health crisis care.',
    eligibility: [
      'Open to everyone in Chile.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'phone-online', label: '24/7 phone line' },
    ],
    phone: '600 360 7777',
    actionHorizon: 'both',
  },

  // =========================================================================
  // PHILIPPINES - Typhoons, El Niño drought, heat & agricultural losses
  // =========================================================================
  {
    id: 'ph-dswd',
    name: 'DSWD, Family Food Packs & Disaster Cash Assistance',
    url: 'https://www.dswd.gov.ph/',
    organisation: 'Department of Social Welfare and Development',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Relief & Recovery Agency',
    countries: ['Philippines'],
    categories: ['food-water', 'money-help', 'everyday-needs', 'housing-evacuation'],
    subOptions: [
      'emergency-food',
      'drinking-water',
      'disaster-grants',
      'emergency-bills',
      'clothing-bedding',
      'hygiene-packs',
      'temporary-accommodation',
    ],
    locationText: 'Field offices across all regions of the Philippines',
    hours: '24/7 disaster operations centre',
    servicesProvidedInline:
      'Family food packs, Assistance to Individuals in Crisis Situation (AICS) cash grants, hygiene kits, and shelter recovery aid.',
    summary:
      'Lead Philippine government relief agency delivering both immediate typhoon/flood food packs and longer-term drought and rebuilding cash assistance.',
    eligibility: [
      'Filipino households affected by typhoons, flooding, landslides, or El Niño agricultural drought.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Regional offices and hotline' },
    ],
    phone: '02 8931 8101',
    actionHorizon: 'both',
  },
  {
    id: 'ph-ncmh-1553',
    name: 'NCMH Crisis Hotline (1553), 24/7 Mental Health Support',
    url: 'https://ncmh.gov.ph/',
    organisation: 'National Center for Mental Health',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Health Service',
    countries: ['Philippines'],
    categories: ['support-counselling', 'health-wellbeing', 'domestic-violence'],
    subOptions: ['crisis-helpline', 'disaster-trauma', 'youth-family-support', 'immediate-safety'],
    locationText: 'Nationwide across the Philippines',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Free, confidential crisis counselling, disaster trauma support, and referrals to regional mental health clinics.',
    summary:
      'National 24/7 crisis line supporting Filipinos facing acute stress, grief, displacement trauma, or mental health emergencies.',
    eligibility: [
      'Free and confidential for anyone in the Philippines.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 hotline 1553' },
    ],
    phone: '1553',
    actionHorizon: 'both',
  },
  {
    id: 'ph-da-drought',
    name: 'Department of Agriculture, El Niño Drought & Farm Recovery',
    url: 'https://www.da.gov.ph/',
    organisation: 'Government of the Philippines',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Recovery Agency',
    countries: ['Philippines'],
    categories: ['money-help', 'work-learning', 'food-water'],
    subOptions: ['small-business-farm', 'employment-loss', 'drinking-water'],
    locationText: 'Regional field offices across Luzon, Visayas, and Mindanao',
    hours: 'Online 24/7; regional offices Monday to Friday',
    servicesProvidedInline:
      'Drought-tolerant seeds, crop insurance indemnities, irrigation pump support, and fisherfolk livelihood recovery.',
    summary:
      'Longer-term agricultural recovery and water-security support for Filipino farming and fishing communities affected by El Niño drought or typhoon damage.',
    eligibility: [
      'Registered farmers, agricultural workers, and fisherfolk across the Philippines.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Regional offices and online' },
    ],
    actionHorizon: 'recovery',
  },

  // =========================================================================
  // INDONESIA - El Niño drought, peatland haze, floods & landslides
  // =========================================================================
  {
    id: 'id-kemensos',
    name: 'Kemensos (171), Social Disaster Relief & Tagana',
    url: 'https://kemensos.go.id/',
    organisation: 'Kementerian Sosial Republik Indonesia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Relief & Recovery Agency',
    countries: ['Indonesia'],
    categories: ['food-water', 'money-help', 'everyday-needs', 'housing-evacuation'],
    subOptions: ['emergency-food', 'disaster-grants', 'clothing-bedding', 'hygiene-packs', 'evacuation-centre'],
    locationText: 'Nationwide across Indonesia via provincial Dinas Sosial and Tagana teams',
    hours: 'Call centre 171 daily; Tagana disaster kitchens 24/7 during emergencies',
    servicesProvidedInline:
      'Emergency public kitchens, family food and clothing kits, temporary shelter logistics, and social recovery cash aid.',
    summary:
      'Indonesia Ministry of Social Affairs providing both immediate Tagana emergency meals and longer-term household recovery assistance after floods, drought, or fire haze.',
    eligibility: [
      'Affected Indonesian households registered through local village or Dinas Sosial offices.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Call centre 171' },
    ],
    phone: '171',
    actionHorizon: 'both',
  },
  {
    id: 'id-sapa-129',
    name: 'SAPA 129, Women & Child Protection Helpline',
    url: 'https://www.kemenpppa.go.id/',
    organisation: 'Kementerian Pemberdayaan Perempuan dan Perlindungan Anak',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Protection Service',
    countries: ['Indonesia'],
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'youth-family-support'],
    locationText: 'Nationwide across Indonesia',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Confidential crisis reporting (129), safe house coordination, psychosocial counselling, and legal protection referrals.',
    summary:
      'National 24/7 protection service supporting women and children experiencing violence, displacement vulnerability, or unsafe shelter conditions.',
    eligibility: [
      'Women, children, and families anywhere in Indonesia.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 hotline 129' },
    ],
    phone: '129',
    actionHorizon: 'both',
  },

  // =========================================================================
  // VIET NAM - Mekong saltwater intrusion/drought & coastal typhoons
  // =========================================================================
  {
    id: 'vn-redcross',
    name: 'Viet Nam Red Cross, Flood, Storm & Drought Relief',
    url: 'https://redcross.org.vn/',
    organisation: 'Viet Nam Red Cross Society',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Humanitarian Society',
    countries: ['Viet Nam'],
    categories: [
      'food-water',
      'housing-evacuation',
      'money-help',
      'everyday-needs',
      'health-wellbeing',
      'work-learning',
    ],
    subOptions: [
      'emergency-food',
      'drinking-water',
      'evacuation-centre',
      'emergency-bills',
      'clothing-bedding',
      'first-aid-clinics',
      'volunteer-recovery',
    ],
    locationText: 'Provincial chapters across all 63 provinces and cities of Viet Nam',
    hours: '24/7 disaster response during typhoons and floods',
    servicesProvidedInline:
      'Clean drinking water containers for Mekong drought and salinity, typhoon food packs, emergency cash grants, and community rebuilding.',
    summary:
      'Active provincial Red Cross network supporting coastal and Mekong Delta households through both El Niño salinity drought and severe typhoon flooding.',
    eligibility: [
      'Affected households across Viet Nam prioritised by local commune authorities.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    phone: '112',
    actionHorizon: 'both',
  },
  {
    id: 'vn-reliefweb',
    name: 'Viet Nam Humanitarian & Disaster Operations Hub',
    url: 'https://reliefweb.int/country/vnm',
    organisation: 'UN OCHA ReliefWeb',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Situation Directory',
    countries: ['Viet Nam'],
    categories: ['housing-evacuation', 'food-water', 'advice-advocacy', 'support-counselling'],
    subOptions: ['evacuation-centre', 'drinking-water', 'disaster-legal-aid', 'community-hubs'],
    locationText: 'Nationwide across Viet Nam (Hanoi, Ho Chi Minh City, Da Nang, and Mekong Delta)',
    hours: 'Updated continuously online',
    servicesProvidedInline:
      'Verified typhoon and flood situation reports, active local relief partners, and drought recovery updates.',
    summary:
      'Verified operational updates tracking active disaster responses, water-salinity relief, and partner organisations working across Viet Nam.',
    eligibility: [
      'Open public resource for residents, community leaders, and aid workers.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online portal' },
    ],
    actionHorizon: 'both',
  },

  // =========================================================================
  // PAKISTAN - Monsoon flash floods, heatwaves & glacial melt
  // =========================================================================
  {
    id: 'pk-ndma',
    name: 'NDMA Pakistan, National Disaster Management & Alerts',
    url: 'https://www.ndma.gov.pk/',
    organisation: 'National Disaster Management Authority',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Pakistan'],
    categories: ['housing-evacuation', 'food-water', 'money-help', 'work-learning'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'emergency-food', 'disaster-grants', 'volunteer-recovery'],
    locationText: 'Nationwide across Pakistan with provincial PDMAs',
    hours: '24/7 national emergency operations centre',
    servicesProvidedInline:
      'Flood and heatwave advisories, relief camp coordination, emergency rations, and links to provincial rebuilding grants.',
    summary:
      'Pakistan national disaster agency coordinating flood evacuation, monsoon emergency camps, and post-disaster rehabilitation with provincial authorities.',
    eligibility: [
      'All communities across Pakistan affected by floods, heatwaves, landslides, or drought.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 operations line' },
    ],
    phone: '051 9205037',
    actionHorizon: 'both',
  },
  {
    id: 'pk-rescue-1122',
    name: 'Rescue 1122, Emergency Evacuation & Ambulance',
    url: 'https://www.rescue.gov.pk/',
    organisation: 'Punjab & Provincial Emergency Services',
    jurisdiction: 'national',
    jurisdictionLabel: 'Emergency Rescue Service',
    countries: ['Pakistan'],
    categories: ['housing-evacuation', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'first-aid-clinics', 'heat-smoke-health'],
    locationText: 'Major cities and districts across Pakistan',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Boat flood rescue, rapid ambulance response, heatstroke urgent care, and collapsed-structure rescue.',
    summary:
      'Free 24/7 emergency rescue and medical response service handling flood evacuations, heatwaves, and storm injuries.',
    eligibility: [
      'Free emergency service for anyone in Pakistan.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 emergency 1122' },
    ],
    phone: '1122',
    actionHorizon: 'immediate',
  },
  {
    id: 'pk-edhi',
    name: 'Edhi Foundation (115), Emergency Relief, Shelter & Food',
    url: 'https://edhi.org/',
    organisation: 'Edhi Foundation',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Humanitarian Service',
    countries: ['Pakistan'],
    categories: ['food-water', 'housing-evacuation', 'everyday-needs', 'health-wellbeing', 'domestic-violence', 'support-counselling'],
    subOptions: ['emergency-food', 'drinking-water', 'temporary-accommodation', 'clothing-bedding', 'first-aid-clinics', 'safe-refuge', 'community-hubs'],
    locationText: 'Relief centres and ambulance stations nationwide across Pakistan',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Free ambulance dispatch (115), cooked meals and dry rations, safe shelter homes for women and families, and flood relief camps.',
    summary:
      'Pakistan largest independent welfare network delivering round-the-clock emergency rescue, food, shelter, and family refuge with zero paperwork.',
    eligibility: [
      'Open to everyone in Pakistan without discrimination or cost.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 hotline 115' },
    ],
    phone: '115',
    actionHorizon: 'both',
  },

  // =========================================================================
  // BANGLADESH - Cyclones, river floods & extreme heat
  // =========================================================================
  {
    id: 'bd-ddm',
    name: 'Department of Disaster Management (1090), Cyclone & Flood Shelters',
    url: 'https://ddm.gov.bd/',
    organisation: 'Ministry of Disaster Management and Relief',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Bangladesh'],
    categories: ['housing-evacuation', 'food-water', 'money-help', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'emergency-food', 'drinking-water', 'disaster-grants', 'clothing-bedding'],
    locationText: 'Nationwide across all districts and coastal upazilas of Bangladesh',
    hours: '24/7 IVR early warning 1090',
    servicesProvidedInline:
      'Automated cyclone and river-flood warnings (1090), cyclone shelter activation, emergency rice and cash relief, and house rebuilding grants.',
    summary:
      'National disaster management agency operating cyclone shelters, flood relief supplies, and post-disaster rebuilding programmes across Bangladesh.',
    eligibility: [
      'All residents across Bangladesh, with priority in coastal and flood-prone river districts.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Toll-free 1090 warnings' },
    ],
    phone: '1090',
    actionHorizon: 'both',
  },
  {
    id: 'bd-helpline-109',
    name: 'National Helpline 109, Safety, Legal & Psychosocial Support',
    url: 'https://mowca.gov.bd/',
    organisation: 'Ministry of Women and Children Affairs',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Protection Service',
    countries: ['Bangladesh'],
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'crisis-helpline', 'youth-family-support'],
    locationText: 'Nationwide across Bangladesh',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Toll-free 24/7 crisis safety support, shelter referrals, medical and legal assistance, and counselling for women and children.',
    summary:
      'Confidential national helpline offering immediate safety planning, emergency refuge links, and legal help for women and children during floods or crises.',
    eligibility: [
      'Free and confidential across Bangladesh.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 toll-free 109' },
    ],
    phone: '109',
    actionHorizon: 'both',
  },

  // =========================================================================
  // INDIA - Heatwaves, monsoon flash floods & drought stress
  // =========================================================================
  {
    id: 'in-telemanas',
    name: 'Tele-MANAS (14416), 24/7 Mental Health Support',
    url: 'https://telemanas.mohfw.gov.in/',
    organisation: 'Ministry of Health and Family Welfare, Government of India',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Health Service',
    countries: ['India'],
    categories: ['support-counselling', 'health-wellbeing'],
    subOptions: ['crisis-helpline', 'disaster-trauma', 'youth-family-support', 'heat-smoke-health'],
    locationText: 'Nationwide across all Indian states and union territories',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Free 24/7 mental health counselling in 20+ Indian languages, disaster stress support, and specialist clinic referrals.',
    summary:
      'Official national tele-mental health network offering free, confidential counselling for disaster shock, heat stress, and ongoing recovery.',
    eligibility: [
      'Free and open to anyone in India in their preferred regional language.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'multilingual', label: '20+ Indian languages' },
      { type: 'phone-online', label: '24/7 toll-free 14416' },
    ],
    phone: '14416',
    actionHorizon: 'both',
  },
  {
    id: 'in-imd',
    name: 'India Meteorological Department, Heatwave, Cyclone & Flood Alerts',
    url: 'https://mausam.imd.gov.in/',
    organisation: 'Government of India',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Meteorological Service',
    countries: ['India'],
    categories: ['housing-evacuation', 'health-wellbeing', 'food-water', 'work-learning'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'drinking-water', 'small-business-farm'],
    locationText: 'District-level advisories nationwide across India',
    hours: 'Updated continuously online',
    servicesProvidedInline:
      'District heatwave alerts, heavy rainfall and flash-flood warnings, cyclone tracks, and agricultural weather bulletins.',
    summary:
      'Official Indian weather portal delivering district-level extreme heat, flood, and agricultural advisories across monsoon and El Niño dry spells.',
    eligibility: [
      'Open public service for all Indian districts.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online alerts' },
    ],
    actionHorizon: 'immediate',
  },

  // =========================================================================
  // FIJI & PAPUA NEW GUINEA - El Niño drought, water shortages & cyclones
  // =========================================================================
  {
    id: 'fj-lifeline',
    name: 'Lifeline Fiji (1543), 24/7 Crisis & Disaster Counselling',
    url: 'https://www.lifelinefiji.com/',
    organisation: 'Lifeline Fiji',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Crisis Helpline',
    countries: ['Fiji'],
    categories: ['support-counselling', 'domestic-violence'],
    subOptions: ['crisis-helpline', 'disaster-trauma', 'youth-family-support', 'immediate-safety'],
    locationText: 'Nationwide across Fiji (Suva, Nadi, Lautoka, and outer islands)',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Toll-free crisis counselling in English, iTaukei, and Fiji Hindi, disaster trauma support, and safety referrals.',
    summary:
      'Free 24/7 crisis and emotional support helpline serving families across Fiji before, during, and after cyclones, floods, and prolonged dry spells.',
    eligibility: [
      'Free and confidential for anyone in Fiji.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'multilingual', label: 'English, iTaukei & Fiji Hindi' },
      { type: 'phone-online', label: '24/7 toll-free 1543' },
    ],
    phone: '1543',
    actionHorizon: 'both',
  },
  {
    id: 'fj-met',
    name: 'Fiji Meteorological Service, Cyclone, Flood & Drought Bulletins',
    url: 'https://www.met.gov.fj/',
    organisation: 'Government of Fiji',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Meteorological Service',
    countries: ['Fiji'],
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'drinking-water', 'heat-smoke-health'],
    locationText: 'Fiji and Southwest Pacific islands',
    hours: '24/7 weather and tropical cyclone monitoring',
    servicesProvidedInline:
      'Tropical cyclone warnings, river flood watches, coastal inundation alerts, and seasonal El Niño drought outlooks.',
    summary:
      'Official regional weather warning centre for Fiji and neighbouring Pacific islands covering both drought water stress and sudden cyclone flooding.',
    eligibility: [
      'Open public warning portal across Fiji and the Southwest Pacific.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: '24/7 online bulletins' },
    ],
    actionHorizon: 'immediate',
  },
  {
    id: 'pg-nws',
    name: 'PNG National Weather Service, Drought, Frost & Flood Warnings',
    url: 'https://www.pngmet.gov.pg/',
    organisation: 'Government of Papua New Guinea',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Meteorological Service',
    countries: ['Papua New Guinea'],
    categories: ['housing-evacuation', 'food-water', 'work-learning'],
    subOptions: ['evacuation-centre', 'drinking-water', 'small-business-farm'],
    locationText: 'Nationwide across Papua New Guinea',
    hours: 'Updated daily online',
    servicesProvidedInline:
      'El Niño highland frost and drought advisories, heavy rain and landslide warnings, and seasonal agricultural outlooks.',
    summary:
      'Official Papua New Guinea weather office publishing early warnings for El Niño highland frost, water shortages, and coastal flooding.',
    eligibility: [
      'Open public weather and drought portal for all PNG provinces.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online advisories' },
    ],
    actionHorizon: 'both',
  },

  // =========================================================================
  // EAST & SOUTHERN AFRICA - Horn floods + Southern Africa El Niño drought
  // =========================================================================
  {
    id: 'ke-redcross-1199',
    name: 'Kenya Red Cross (1199), Emergency Flood & Drought Relief',
    url: 'https://www.redcross.or.ke/',
    organisation: 'Kenya Red Cross Society',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Humanitarian Society',
    countries: ['Kenya'],
    categories: [
      'food-water',
      'housing-evacuation',
      'health-wellbeing',
      'everyday-needs',
      'support-counselling',
      'money-help',
    ],
    subOptions: [
      'emergency-food',
      'drinking-water',
      'evacuation-centre',
      'first-aid-clinics',
      'clothing-bedding',
      'disaster-trauma',
      'emergency-bills',
    ],
    locationText: 'County branches nationwide across Kenya (Nairobi, Mombasa, Kisumu, Garissa, Turkana)',
    hours: '24/7 toll-free hotline 1199',
    servicesProvidedInline:
      'Emergency flood evacuation, clean water trucking, food and cash assistance, mobile medical clinics, and psychosocial support.',
    summary:
      'Kenya primary humanitarian responder running county-level relief for both intense El Niño short-rain floods and arid-county droughts.',
    eligibility: [
      'Any household or community in Kenya affected by floods, landslides, or drought.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 toll-free 1199' },
    ],
    phone: '1199',
    actionHorizon: 'both',
  },
  {
    id: 'ke-reliefweb-gbv',
    name: 'Kenya Humanitarian Response & National GBV Helpline (1195)',
    url: 'https://reliefweb.int/country/ken',
    organisation: 'Kenya Humanitarian Partners & National GBV Line',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Relief & Protection Directory',
    countries: ['Kenya'],
    categories: ['domestic-violence', 'advice-advocacy', 'work-learning', 'food-water'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'volunteer-recovery', 'emergency-food'],
    locationText: 'Nationwide across Kenya',
    hours: 'GBV Helpline 1195 operates 24/7; situation portal updated daily',
    servicesProvidedInline:
      '24/7 toll-free family violence safety and legal referrals (1195) alongside live county flood and drought relief directories.',
    summary:
      'Connects Kenyan residents to the 24/7 toll-free 1195 protection helpline and verified humanitarian agencies delivering food, water, and livelihood recovery.',
    eligibility: [
      'Free and open across all 47 counties of Kenya.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'phone-online', label: '24/7 toll-free 1195' },
    ],
    phone: '1195',
    actionHorizon: 'both',
  },
  {
    id: 'et-edrmc',
    name: 'EDRMC, Ethiopian Disaster Risk Management Commission',
    url: 'https://edrmc.gov.et/',
    organisation: 'Government of Ethiopia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Ethiopia'],
    categories: ['food-water', 'housing-evacuation', 'everyday-needs', 'money-help'],
    subOptions: ['emergency-food', 'drinking-water', 'evacuation-centre', 'clothing-bedding', 'small-business-farm'],
    locationText: 'Regional bureaus across Ethiopia (Addis Ababa, Somali, Oromia, Afar, Amhara, Tigray)',
    hours: 'Emergency operations daily',
    servicesProvidedInline:
      'Drought food relief, emergency water distribution, river-flood shelter coordination, and agricultural recovery alerts.',
    summary:
      'Ethiopia national disaster risk commission coordinating emergency food, water, and flood relief alongside long-term drought resilience.',
    eligibility: [
      'Affected communities across Ethiopia coordinated with regional and woreda offices.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'so-sodma',
    name: 'SoDMA, Somali Disaster Management Agency',
    url: 'https://sodma.gov.so/',
    organisation: 'Federal Government of Somalia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Somalia'],
    categories: ['food-water', 'housing-evacuation', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['emergency-food', 'drinking-water', 'evacuation-centre', 'sanitation-hygiene', 'first-aid-clinics'],
    locationText: 'Mogadishu and federal member states across Somalia',
    hours: '24/7 disaster coordination',
    servicesProvidedInline:
      'River-flood evacuation support (Shabelle and Juba basins), emergency food and clean water relief, and drought recovery updates.',
    summary:
      'National Somali disaster agency coordinating rapid flood rescue, clean water supply, and humanitarian relief during severe El Niño rains and dry spells.',
    eligibility: [
      'All displaced and weather-affected communities across Somalia.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'mz-ingd',
    name: 'INGD, Mozambique Disaster Risk Management & Cyclone Relief',
    url: 'https://www.ingd.gov.mz/',
    organisation: 'Instituto Nacional de Gestão e Redução do Risco de Desastres',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Mozambique'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'emergency-food', 'drinking-water', 'volunteer-recovery'],
    locationText: 'Maputo, Beira, and provincial centres across Mozambique',
    hours: '24/7 emergency operations during cyclones and floods',
    servicesProvidedInline:
      'Cyclone and flood evacuation centres, emergency food and shelter kits, southern drought water aid, and community rebuilding.',
    summary:
      'Mozambique national disaster agency leading emergency shelter activation for Indian Ocean cyclones and drought relief across southern provinces.',
    eligibility: [
      'Affected households across Mozambique.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'zm-dmmu',
    name: 'DMMU Zambia, National Drought & Flood Relief',
    url: 'https://www.ovp.gov.zm/',
    organisation: 'Office of the Vice President, Disaster Management and Mitigation Unit',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Disaster Agency',
    countries: ['Zambia'],
    categories: ['food-water', 'money-help', 'housing-evacuation', 'work-learning'],
    subOptions: ['emergency-food', 'drinking-water', 'disaster-grants', 'small-business-farm', 'evacuation-centre'],
    locationText: 'Lusaka and district disaster committees across Zambia',
    hours: 'Online 24/7; district offices Monday to Friday',
    servicesProvidedInline:
      'Emergency drought food relief, borehole and clean water rehabilitation, social cash transfer expansion, and farmer seed recovery.',
    summary:
      'Zambia national disaster unit leading emergency food relief and agricultural recovery for El Niño drought and seasonal flash flooding.',
    eligibility: [
      'Households in drought- or flood-affected districts across Zambia.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'zw-reliefweb',
    name: 'Zimbabwe Humanitarian & El Niño Drought Recovery Hub',
    url: 'https://reliefweb.int/country/zwe',
    organisation: 'UN OCHA ReliefWeb & Humanitarian Partners',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Relief Directory',
    countries: ['Zimbabwe'],
    categories: ['food-water', 'money-help', 'health-wellbeing', 'work-learning'],
    subOptions: ['emergency-food', 'drinking-water', 'small-business-farm', 'first-aid-clinics'],
    locationText: 'Nationwide across Zimbabwe (Harare, Bulawayo, and rural districts)',
    hours: 'Updated continuously online',
    servicesProvidedInline:
      'Verified drought food-assistance operations, clean water projects, health bulletins, and rural livelihood recovery updates.',
    summary:
      'Official humanitarian situation and response hub tracking active El Niño drought food relief, water points, and partner aid across Zimbabwe.',
    eligibility: [
      'Open public directory for communities and local organisations in Zimbabwe.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online portal' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'mw-reliefweb',
    name: 'Malawi Disaster & El Niño Drought Recovery Hub',
    url: 'https://reliefweb.int/country/mwi',
    organisation: 'UN OCHA ReliefWeb & Malawi Response Partners',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Relief Directory',
    countries: ['Malawi'],
    categories: ['food-water', 'housing-evacuation', 'money-help', 'health-wellbeing'],
    subOptions: ['emergency-food', 'drinking-water', 'evacuation-centre', 'small-business-farm', 'first-aid-clinics'],
    locationText: 'Nationwide across Malawi (Lilongwe, Blantyre, and southern/central districts)',
    hours: 'Updated continuously online',
    servicesProvidedInline:
      'Verified emergency maize and cash distributions, cyclone flood shelter updates, and district drought recovery programmes.',
    summary:
      'Verified operational hub tracking active food relief, clean water support, and cyclone or drought recovery across Malawi.',
    eligibility: [
      'Open public resource for residents and community groups in Malawi.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online portal' },
    ],
    actionHorizon: 'both',
  },

  // =========================================================================
  // SOUTH AFRICA - Local municipal disaster centres + national social & crisis
  // =========================================================================
  {
    id: 'za-capetown-disaster',
    name: 'City of Cape Town, Disaster Risk Management & Flood Relief',
    url: 'https://www.capetown.gov.za/',
    organisation: 'City of Cape Town',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['South Africa'],
    states: ['Western Cape'],
    cities: ['cape town'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['evacuation-centre', 'home-repairs', 'drinking-water', 'clothing-bedding', 'volunteer-recovery'],
    locationText: 'Cape Town metropolitan area, Western Cape',
    hours: '24/7 municipal emergency centre (021 480 7700 from mobile)',
    servicesProvidedInline:
      'Winter storm and informal-settlement flood relief kits, emergency halls, wildfire evacuation notices, and drought water advice.',
    summary:
      'Local Cape Town municipal disaster hub coordinating immediate storm shelter, flood-kit distribution, and community rebuilding.',
    eligibility: [
      'All Cape Town residents affected by storms, flooding, fire, or water shortages.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 emergency 021 480 7700' },
    ],
    coords: { lat: -33.9249, lng: 18.4241 },
    phone: '021 480 7700',
    actionHorizon: 'both',
  },
  {
    id: 'za-joburg-disaster',
    name: 'City of Johannesburg, Emergency & Flash Flood Support',
    url: 'https://www.joburg.org.za/',
    organisation: 'City of Johannesburg',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['South Africa'],
    states: ['Gauteng'],
    cities: ['johannesburg', 'soweto', 'sandton'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'home-repairs', 'drinking-water', 'clothing-bedding'],
    locationText: 'Johannesburg metropolitan area, Gauteng',
    hours: '24/7 EMS dispatch (011 375 5911)',
    servicesProvidedInline:
      'Flash-flood rescue, municipal emergency shelter, storm-damaged road and utility reporting, and disaster relief packs.',
    summary:
      'Johannesburg municipal portal for rapid urban flash-flood response, emergency shelter access, and post-storm recovery.',
    eligibility: [
      'All Johannesburg residents affected by severe weather.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: -26.2041, lng: 28.0473 },
    phone: '011 375 5911',
    actionHorizon: 'both',
  },
  {
    id: 'za-durban-disaster',
    name: 'eThekwini Municipality (Durban), Flood & Storm Disaster Relief',
    url: 'https://www.durban.gov.za/',
    organisation: 'eThekwini Municipality',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['South Africa'],
    states: ['KwaZulu-Natal'],
    cities: ['durban'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'drinking-water', 'clothing-bedding'],
    locationText: 'Durban and eThekwini region, KwaZulu-Natal',
    hours: '24/7 municipal emergency line (031 361 0000)',
    servicesProvidedInline:
      'Community hall shelters, clean water tankers, landslide and flood emergency response, and local disaster registration.',
    summary:
      'Local Durban disaster management service providing immediate coastal storm shelter, water restoration updates, and relief coordination.',
    eligibility: [
      'Residents across eThekwini affected by coastal storms, flooding, or landslides.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: -29.8587, lng: 31.0218 },
    phone: '031 361 0000',
    actionHorizon: 'both',
  },
  {
    id: 'za-gov-srd',
    name: 'South African Government, Social Relief of Distress (SRD)',
    url: 'https://www.gov.za/services/social-benefits',
    organisation: 'Department of Social Development & SASSA',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Recovery Agency',
    countries: ['South Africa'],
    categories: ['money-help', 'food-water', 'everyday-needs'],
    subOptions: ['disaster-grants', 'emergency-bills', 'emergency-food', 'clothing-bedding'],
    locationText: 'SASSA offices nationwide across South Africa',
    hours: 'Online 24/7; local SASSA offices Monday to Friday',
    servicesProvidedInline:
      'Temporary Social Relief of Distress food parcels, vouchers, and emergency financial grants for disaster-hit households.',
    summary:
      'National temporary social relief helping families meet immediate food and essential household costs after floods, fires, or drought hardship.',
    eligibility: [
      'South African residents experiencing urgent hardship or disaster loss.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'phone-online', label: 'Online and local SASSA offices' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'za-sadag',
    name: 'SADAG (0800 567 567), 24/7 Mental Health & Trauma Line',
    url: 'https://www.sadag.org/',
    organisation: 'South African Depression and Anxiety Group',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Crisis Helpline',
    countries: ['South Africa'],
    categories: ['support-counselling', 'health-wellbeing'],
    subOptions: ['crisis-helpline', 'disaster-trauma', 'youth-family-support'],
    locationText: 'Nationwide across South Africa',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      'Free 24/7 crisis counselling, disaster trauma support, and local support group referrals.',
    summary:
      'South Africa largest mental health helpline offering free, confidential counselling in multiple official languages.',
    eligibility: [
      'Free and open to anyone in South Africa.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 toll-free 0800 567 567' },
    ],
    phone: '0800 567 567',
    actionHorizon: 'both',
  },
  {
    id: 'za-gbv-command',
    name: 'GBV Command Centre (0800 428 428), 24/7 Safety & Shelter',
    url: 'https://www.gbv.org.za/',
    organisation: 'Department of Social Development',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Protection Service',
    countries: ['South Africa'],
    categories: ['domestic-violence', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection'],
    locationText: 'Nationwide across South Africa',
    hours: '24 hours, 7 days',
    servicesProvidedInline:
      '24/7 social worker support, emergency safe shelter placement, and legal protection guidance (toll-free or dial *120*7867#).',
    summary:
      'Free national gender-based violence command centre staffed by qualified social workers for immediate safety planning and refuge access.',
    eligibility: [
      'Free and confidential for anyone in South Africa.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free' },
      { type: 'confidential', label: 'Confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 toll-free 0800 428 428' },
    ],
    phone: '0800 428 428',
    actionHorizon: 'both',
  },
];
