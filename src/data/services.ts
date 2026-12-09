import type { ReliefService } from '../types';
import { HOTSPOT_RELIEF_SERVICES } from './hotspotServices';
import { HOTSPOT_RELIEF_SERVICES_WAVE2 } from './hotspotServicesWave2';
import { HOTSPOT_RELIEF_SERVICES_WAVE3 } from './hotspotServicesWave3';
import { HOTSPOT_RELIEF_SERVICES_WAVE4 } from './hotspotServicesWave4';
import { LOCAL_CITY_RELIEF_SERVICES } from './localCityServices';
import { LOCAL_SUBJECT_RELIEF_SERVICES } from './localSubjectServices';
import { LOCAL_LATAM_CARIBBEAN_SERVICES } from './localLatinAmericaCaribbean';
import { LOCAL_ASIA_SERVICES } from './localAsia';
import { LOCAL_PACIFIC_AFRICA_SERVICES } from './localPacificAfrica';
import { LOCAL_MENA_EUROPE_SERVICES } from './localMenaEurope';

/**
 * Verified relief listings from government emergency agencies, state or provincial
 * disaster authorities, municipal recovery centres, national Red Cross / Red Crescent
 * societies, and established international humanitarian agencies (IFRC, UN OCHA, WFP,
 * Direct Relief, WHO, UNHCR).
 */
export const BASE_RELIEF_SERVICES: ReliefService[] = [
  // =========================================================================
  // AUSTRALIA: LOCAL / MUNICIPAL
  // =========================================================================
  {
    id: 'au-local-sydney-recovery',
    name: 'City of Sydney Emergency Relief & Neighbourhood Centres',
    url: 'https://www.cityofsydney.nsw.gov.au/emergencies-safety',
    organisation: 'City of Sydney',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local municipal service',
    countries: ['Australia'],
    states: ['New South Wales'],
    cities: ['sydney'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['evacuation-centre', 'showers-laundry', 'emergency-food', 'volunteer-recovery'],
    locationText: 'Town Hall House, 456 Kent Street, Sydney NSW',
    hours: 'Monday to Friday 8:00am–6:00pm, open 24/7 during severe weather',
    servicesProvidedInline:
      'Evacuation and cool-down centres, phone charging, drinking water refill points, shower referrals, and local recovery support.',
    summary:
      'City of Sydney opens local community centres as cool spaces during extreme heatwaves and emergency relief centres during storms or floods. Staff connect residents directly with housing, food, and welfare support.',
    eligibility: [
      'Open to all residents, rough sleepers, and visitors within the Sydney metropolitan area.',
      'No referral or ID needed to walk into an open relief or cool-down centre.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -33.8731, lng: 151.2063 },
  },
  {
    id: 'au-local-lismore-recovery',
    name: 'Northern Rivers & Lismore Recovery Support Centre',
    url: 'https://www.nsw.gov.au/departments-and-agencies/nsw-reconstruction-authority',
    organisation: 'Lismore City Council & NSW Reconstruction Authority',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local municipal service',
    countries: ['Australia'],
    states: ['New South Wales'],
    cities: ['lismore'],
    categories: ['housing-evacuation', 'money-help', 'support-counselling', 'advice-advocacy', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'disaster-grants', 'community-hubs', 'insurance-disputes'],
    locationText: '43 Oliver Avenue, Goonellabah (Lismore) NSW',
    hours: 'Monday to Friday 8:30am–4:30pm (Extended hours during flood warnings)',
    servicesProvidedInline:
      'In-person flood recovery case management, emergency accommodation referrals, disaster grant application assistance, and document replacement support.',
    summary:
      'Joint council and state recovery centre serving Lismore and the Northern Rivers after flooding and storm damage. Residents can speak face-to-face with housing, insurance, and mental health teams in one place.',
    eligibility: [
      'Available to anyone living or working in the Lismore and Northern Rivers region affected by severe weather.',
      'No referral needed. Walk-in help is available during opening hours.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: -28.8147, lng: 153.3144 },
  },
  {
    id: 'au-local-melbourne-relief',
    name: 'City of Melbourne Emergency Management & Relief Hubs',
    url: 'https://www.melbourne.vic.gov.au/emergency-management',
    organisation: 'City of Melbourne',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local municipal service',
    countries: ['Australia'],
    states: ['Victoria'],
    cities: ['melbourne'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'showers-laundry', 'drinking-water'],
    locationText: 'Melbourne Town Hall, 90–130 Swanston Street, Melbourne VIC',
    hours: 'Monday to Friday 7:30am–6:00pm, open 24/7 during emergencies',
    servicesProvidedInline:
      'Municipal emergency relief centres, extreme heat cooling shelters, drinking water fountains, emergency bedding coordination, and community welfare checks.',
    summary:
      'City of Melbourne coordinates municipal relief centres and public library cooling spaces during heatwaves, bushfire smoke events, and flash flooding. Local officers assist residents with immediate shelter, hygiene access, and recovery referrals.',
    eligibility: [
      'Open to everyone in central Melbourne, including students, commuters, and people experiencing homelessness.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -37.815, lng: 144.9667 },
  },
  {
    id: 'au-local-brisbane-recovery',
    name: 'Brisbane City Council Disaster & Flood Recovery Centres',
    url: 'https://www.brisbane.qld.gov.au/community-and-safety/community-safety/disasters-and-emergencies',
    organisation: 'Brisbane City Council',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local municipal service',
    countries: ['Australia'],
    states: ['Queensland'],
    cities: ['brisbane'],
    categories: ['housing-evacuation', 'everyday-needs', 'food-water', 'work-learning'],
    subOptions: ['evacuation-centre', 'home-repairs', 'showers-laundry', 'volunteer-recovery'],
    locationText: 'Brisbane Square, 266 George Street, Brisbane QLD',
    hours: '24/7 phone line during severe weather, council centres Monday to Friday 8:00am–5:00pm',
    servicesProvidedInline:
      'Sandbag pickup points, open evacuation centres, storm clean-up help, and local recovery centres.',
    summary:
      'Brisbane City Council operates emergency evacuation centres, flood sandbag stations, and post-storm recovery hubs across Brisbane suburbs. Residents receive practical clean-up support and direct links to Queensland Government relief grants.',
    eligibility: [
      'Open to all Brisbane residents and households preparing for or recovering from storms, floods, or heatwaves.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -27.4709, lng: 153.0235 },
  },
  {
    id: 'au-local-townsville-disaster',
    name: 'Townsville Local Disaster Management & Evacuation Support',
    url: 'https://disaster.townsville.qld.gov.au/',
    organisation: 'Townsville City Council',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local municipal service',
    countries: ['Australia'],
    states: ['Queensland'],
    cities: ['townsville'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'drinking-water', 'home-repairs', 'disability-medical-power'],
    locationText: '103 Walker Street, Townsville QLD',
    hours: 'Open 24/7 during cyclones and floods, weekdays 8:00am–5:00pm',
    servicesProvidedInline:
      'Cyclone shelter status, flood evacuation centres, clean water supply alerts, and emergency power support referrals for medically vulnerable residents.',
    summary:
      'Townsville Local Disaster Management Group manages cyclone shelters, flood warnings, and community recovery hubs across North Queensland. Verified updates cover open evacuation sites, road closures, and safe drinking water distribution.',
    eligibility: [
      'Available to all Townsville and surrounding North Queensland residents and visitors.',
      'No referral needed. Priority help is available for people who rely on medical power.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: -19.261, lng: 146.8185 },
  },

  // =========================================================================
  // AUSTRALIA: STATE / PROVINCIAL
  // =========================================================================
  {
    id: 'au-state-nsw-ses',
    name: 'NSW State Emergency Service (Flood, Storm & Tsunami)',
    url: 'https://www.ses.nsw.gov.au/',
    organisation: 'NSW State Emergency Service',
    jurisdiction: 'state',
    jurisdictionLabel: 'State emergency agency',
    countries: ['Australia'],
    states: ['New South Wales'],
    cities: ['sydney', 'lismore', 'newcastle', 'wollongong'],
    categories: ['housing-evacuation', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'home-repairs'],
    locationText: 'New South Wales statewide (Call 132 500)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Emergency flood rescue, temporary roof tarping, fallen tree removal from homes, flood evacuation warnings, and sandbagging advice.',
    summary:
      'NSW SES is the lead state agency for flood, storm, and tsunami emergencies across New South Wales. Volunteer units provide urgent temporary property protection and coordinate safe evacuation routes during severe weather.',
    eligibility: [
      'Available to any household or individual in New South Wales experiencing storm or flood damage.',
      'No referral needed. Call 132 500 for storm help or 000 in a life-threatening emergency.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -33.865, lng: 151.2094 },
    phone: '132 500',
  },
  {
    id: 'au-state-nsw-service-disaster',
    name: 'Service NSW Disaster Assistance & Recovery Grants',
    url: 'https://www.service.nsw.gov.au/services/disaster-assistance',
    organisation: 'NSW Government',
    jurisdiction: 'state',
    jurisdictionLabel: 'State government agency',
    countries: ['Australia'],
    states: ['New South Wales'],
    cities: ['sydney', 'lismore', 'newcastle', 'wollongong'],
    categories: ['money-help', 'housing-evacuation', 'everyday-needs', 'work-learning'],
    subOptions: ['disaster-grants', 'temporary-accommodation', 'documents-id', 'small-business-farm'],
    locationText: 'Service NSW centres across New South Wales and online',
    hours: 'Monday to Friday 7:00am–7:00pm (24/7 online applications)',
    servicesProvidedInline:
      'Disaster relief grants for essential household contents, emergency accommodation vouchers, free replacement of lost driver licences and birth certificates, and primary producer grants.',
    summary:
      'Service NSW delivers state disaster recovery payments, emergency housing placements, and fee-free identity document replacement after declared natural disasters. Dedicated Disaster Recovery Customer Care specialists guide applicants by phone or at local centres.',
    eligibility: [
      'Residents and small businesses in declared New South Wales disaster areas.',
      'No referral needed. Income and insurance rules apply to some household grants.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -33.8705, lng: 151.207 },
  },
  {
    id: 'au-state-vic-emergency-recovery',
    name: 'Emergency Recovery Victoria & VicEmergency Relief',
    url: 'https://www.vic.gov.au/emergency-recovery-victoria',
    organisation: 'Victorian Government',
    jurisdiction: 'state',
    jurisdictionLabel: 'State emergency agency',
    countries: ['Australia'],
    states: ['Victoria'],
    cities: ['melbourne', 'geelong', 'shepparton'],
    categories: ['housing-evacuation', 'money-help', 'support-counselling', 'work-learning'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'temporary-accommodation', 'community-hubs'],
    locationText: 'Victoria statewide (Recovery Hotline 1800 560 760)',
    hours: 'Monday to Friday 8:00am–6:00pm (Extended 7-day hours during major events)',
    servicesProvidedInline:
      'Personal Hardship Assistance Program emergency payments, recovery support workers, clean-up coordination, and temporary accommodation referrals.',
    summary:
      'Emergency Recovery Victoria connects people to state hardship payments, local recovery hubs, and rebuilding help after floods, storms, and bushfires. Support workers help households work through insurance, housing, and mental health services.',
    eligibility: [
      'Victorians whose home has been damaged, evacuated, or cut off by severe weather.',
      'No referral needed. Call 1800 560 760 or visit an open local recovery hub.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -37.8104, lng: 144.9718 },
  },
  {
    id: 'au-state-qld-recovery',
    name: 'Queensland Government Disaster Support & Community Recovery',
    url: 'https://www.qld.gov.au/community/disasters-emergencies/disasters/money-finance',
    organisation: 'Queensland Government',
    jurisdiction: 'state',
    jurisdictionLabel: 'State government agency',
    countries: ['Australia'],
    states: ['Queensland'],
    cities: ['brisbane', 'townsville', 'cairns', 'gold coast', 'rockhampton', 'mackay'],
    categories: ['money-help', 'housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['disaster-grants', 'emergency-bills', 'temporary-accommodation', 'clothing-bedding'],
    locationText: 'Queensland statewide (Community Recovery Hotline 1800 173 349)',
    hours: 'Open 24/7 during major emergencies, standard weekdays 8:00am–5:00pm',
    servicesProvidedInline:
      'Emergency hardship grants for food, clothing, and medication, power and water reconnection grants, and mobile recovery hubs.',
    summary:
      'Queensland Community Recovery provides fast financial help to households after cyclones, floods, and severe storms. Mobile recovery teams travel directly to affected towns to help with applications in person.',
    eligibility: [
      'Residents in declared Queensland disaster areas facing immediate hardship or loss of power, water, or essential services.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -27.471, lng: 153.0243 },
  },
  {
    id: 'au-state-nsw-legal-aid',
    name: 'Disaster Response Legal Service (Legal Aid NSW)',
    url: 'https://www.legalaid.nsw.gov.au/my-problem-is-about/disasters',
    organisation: 'Legal Aid NSW',
    jurisdiction: 'state',
    jurisdictionLabel: 'State legal aid authority',
    countries: ['Australia'],
    states: ['New South Wales'],
    cities: ['sydney', 'lismore', 'newcastle', 'wollongong'],
    categories: ['advice-advocacy', 'housing-evacuation', 'money-help'],
    subOptions: ['insurance-disputes', 'disaster-legal-aid', 'tenancy-advocacy', 'tenancy-displacement'],
    locationText: '323 Castlereagh Street, Haymarket (Sydney) NSW & Statewide Helpline',
    hours: 'Monday to Friday 9:00am–5:00pm (Helpline 1800 801 529)',
    servicesProvidedInline:
      'Free legal advice on flood and storm insurance claims, internal dispute resolution, uninhabitable rental properties, disaster grants, and debt hardship.',
    summary:
      'Legal Aid NSW operates a dedicated Disaster Response Legal Service assisting people affected by floods, bushfires, and severe storms. Lawyers review rejected insurance claims, represent tenants, and assist with disaster grant appeals.',
    eligibility: [
      'Free initial disaster legal advice is available to anyone affected by a severe weather event in New South Wales.',
      'No referral needed. Income checks may apply for ongoing court representation.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -33.8788, lng: 151.2089 },
  },

  // =========================================================================
  // AUSTRALIA: NATIONAL
  // =========================================================================
  {
    id: 'au-nat-services-australia',
    name: 'Australian Government Disaster Recovery Payment & Allowance',
    url: 'https://www.servicesaustralia.gov.au/natural-disaster-events',
    organisation: 'Services Australia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government agency',
    countries: ['Australia'],
    categories: ['money-help', 'work-learning'],
    subOptions: ['disaster-grants', 'emergency-bills', 'employment-loss'],
    locationText: 'Australia-wide (Online via myGov and Emergency Information Line 180 22 66)',
    hours: 'Monday to Friday 8:00am–5:00pm (24/7 online claims via myGov)',
    servicesProvidedInline:
      'One-off non-means-tested Disaster Recovery Payments for major damage or injury, and up to 13 weeks of Disaster Recovery Allowance for lost work income.',
    summary:
      'Services Australia administers federal financial support when severe floods, cyclones, or bushfires trigger a national disaster declaration. Payments assist individuals and families whose homes are severely damaged or whose employment is interrupted.',
    eligibility: [
      'Australian residents and eligible visa holders living or working in a declared local government area.',
      'No referral needed. Identity checks are done online or at a Services Australia centre.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: 'Phone and online service' },
    ],
  },
  {
    id: 'au-nat-red-cross',
    name: 'Australian Red Cross Emergency Services & Register.Find.Reunite.',
    url: 'https://www.redcross.org.au/emergencies/',
    organisation: 'Australian Red Cross',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['Australia'],
    categories: ['housing-evacuation', 'support-counselling', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'disaster-trauma', 'emergency-food', 'hygiene-packs', 'community-hubs'],
    locationText: 'Australia-wide, at open evacuation and relief centres',
    hours: 'Open 24/7 during emergencies, general enquiries Monday to Friday 9:00am–5:00pm',
    servicesProvidedInline:
      'Emotional support at evacuation centres, Register.Find.Reunite. family tracing, emergency supply packs, and longer-term recovery support.',
    summary:
      'Australian Red Cross teams staff evacuation centres across Australia to welcome families who had to leave home, offer calm emotional support, and help reconnect separated relatives. Follow-up recovery support continues months after severe weather passes.',
    eligibility: [
      'Open to everyone in Australia affected by floods, bushfires, cyclones, heatwaves, or drought.',
      'No referral needed.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'au-nat-lifeline',
    name: 'Lifeline Australia 24/7 Crisis Support',
    url: 'https://www.lifeline.org.au/',
    organisation: 'Lifeline Australia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National crisis helpline',
    countries: ['Australia'],
    categories: ['support-counselling'],
    subOptions: ['crisis-helpline', 'disaster-trauma', 'youth-family-support'],
    locationText: 'Australia-wide (Call 13 11 14 or text 0477 13 11 14)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Free confidential crisis telephone counselling, SMS support, online crisis chat, and specialised disaster recovery emotional support.',
    summary:
      'Lifeline provides immediate, confidential crisis support for anyone feeling overwhelmed, distressed, or experiencing trauma during or after severe weather events. Trained crisis supporters listen without judgement and help plan next steps for safety.',
    eligibility: [
      'Available to anyone anywhere in Australia experiencing emotional distress or crisis.',
      'No referral needed. Completely free and confidential.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    phone: '13 11 14',
  },
  {
    id: 'au-nat-1800respect',
    name: '1800RESPECT National Domestic, Family & Sexual Violence Service',
    url: 'https://www.1800respect.org.au/',
    organisation: '1800RESPECT (Australian Government funded)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National crisis service',
    countries: ['Australia'],
    categories: ['domestic-violence', 'support-counselling'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection'],
    locationText: 'Australia-wide (Call 1800 737 732 or text 0458 737 732)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Confidential counselling, emergency safety planning during disasters and evacuations, refuge referrals, and legal help.',
    summary:
      'Domestic and family violence often spikes during severe weather, evacuations, and money stress. 1800RESPECT offers 24/7 confidential phone, text, and online counselling with direct referrals to safe refuges and state protection services.',
    eligibility: [
      'Open to anyone in Australia experiencing, at risk of, or supporting someone affected by domestic, family, or sexual violence.',
      'No referral needed. Free interpreters are available through TIS National (131 450).',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    phone: '1800 737 732',
  },
  {
    id: 'au-nsw-link2home',
    name: 'Link2home NSW Homelessness & Emergency Shelter',
    url: 'https://dcj.nsw.gov.au/',
    organisation: 'NSW Government (Homes NSW & DCJ)',
    jurisdiction: 'state',
    jurisdictionLabel: 'State housing helpline',
    countries: ['Australia'],
    states: ['New South Wales'],
    cities: ['sydney', 'parramatta', 'newcastle', 'wollongong', 'lismore', 'byron bay'],
    categories: ['housing-evacuation', 'domestic-violence', 'everyday-needs'],
    subOptions: ['temporary-accommodation', 'safe-refuge', 'tenancy-displacement'],
    locationText: 'New South Wales statewide (Call 1800 152 152)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Emergency beds, temporary shelter referrals, homelessness support, and connections to local housing services across NSW.',
    summary:
      'Link2home is the 24/7 NSW homelessness line. Staff help people sleeping rough, facing sudden eviction, or forced out of home by floods, heat, or family violence find safe temporary accommodation and local support.',
    eligibility: [
      'Open to anyone in New South Wales who is homeless or at risk of losing a safe place to stay.',
      'No referral needed. Call 1800 152 152 anytime.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: '24/7 phone service' },
    ],
    phone: '1800 152 152',
    actionHorizon: 'immediate',
  },
  {
    id: 'au-nsw-dv-line',
    name: 'NSW Domestic Violence Line & Women’s Refuge Referrals',
    url: 'https://dcj.nsw.gov.au/',
    organisation: 'NSW Department of Communities and Justice',
    jurisdiction: 'state',
    jurisdictionLabel: 'State crisis line',
    countries: ['Australia'],
    states: ['New South Wales'],
    cities: ['sydney', 'parramatta', 'newcastle', 'wollongong', 'lismore', 'byron bay'],
    categories: ['domestic-violence', 'housing-evacuation', 'support-counselling'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'temporary-accommodation'],
    locationText: 'New South Wales statewide (Call 1800 65 64 63)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Confidential crisis counselling, women’s refuge placements, safe transport help, and referrals to police or legal support.',
    summary:
      'Free 24/7 NSW crisis line connecting women and children facing domestic or family violence to safe refuges, emergency stays, and practical safety plans, especially when severe weather or money stress makes home unsafe.',
    eligibility: [
      'Open to women and anyone experiencing domestic or family violence across New South Wales.',
      'No referral needed. Free interpreters and TTY (1800 671 442) available.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: '24/7 phone service' },
    ],
    phone: '1800 65 64 63',
    actionHorizon: 'immediate',
  },
  {
    id: 'au-vic-safe-steps',
    name: 'Safe Steps Family Violence Crisis & Women’s Refuge Support',
    url: 'https://www.safesteps.org.au/our-services/',
    organisation: 'Safe Steps Family Violence Response Centre',
    jurisdiction: 'state',
    jurisdictionLabel: 'State crisis refuge service',
    countries: ['Australia'],
    states: ['Victoria'],
    cities: ['melbourne', 'geelong', 'ballarat', 'bendigo', 'shepparton'],
    categories: ['domestic-violence', 'housing-evacuation', 'support-counselling'],
    subOptions: ['immediate-safety', 'safe-refuge', 'temporary-accommodation'],
    locationText: 'Victoria statewide (Call 1800 015 188)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Safe women’s refuge stays, emergency hotel accommodation, pet-friendly safety options, and 24/7 crisis planning.',
    summary:
      'Safe Steps is Victoria’s 24/7 family violence crisis service, helping women, children, and people at risk leave unsafe homes quickly with access to secure refuges and emergency housing.',
    eligibility: [
      'Open to women, children, and people across Victoria experiencing domestic or family violence.',
      'No referral needed. Free interpreters available.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: '24/7 phone and web chat' },
    ],
    phone: '1800 015 188',
    actionHorizon: 'immediate',
  },
  {
    id: 'au-qld-dvconnect',
    name: 'DVConnect Womensline & Emergency Refuges',
    url: 'https://www.dvconnect.org/',
    organisation: 'DVConnect Queensland',
    jurisdiction: 'state',
    jurisdictionLabel: 'State crisis refuge service',
    countries: ['Australia'],
    states: ['Queensland'],
    cities: ['brisbane', 'gold coast', 'townsville', 'cairns', 'rockhampton', 'mackay'],
    categories: ['domestic-violence', 'housing-evacuation', 'support-counselling'],
    subOptions: ['immediate-safety', 'safe-refuge', 'temporary-accommodation'],
    locationText: 'Queensland statewide (Call 1800 811 811)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Women’s refuge placements, safe transport, emergency accommodation, pet care through Pets in Crisis, and safety planning.',
    summary:
      'DVConnect Womensline helps women and children across Queensland reach safe refuges, emergency transport, and confidential crisis counselling 24 hours a day.',
    eligibility: [
      'Open to women and children anywhere in Queensland feeling unsafe at home.',
      'No referral needed. Free interpreters available.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: '24/7 phone service' },
    ],
    phone: '1800 811 811',
    actionHorizon: 'immediate',
  },
  {
    id: 'au-nat-ask-izzy',
    name: 'Ask Izzy Local Shelters, Food Relief & Everyday Help',
    url: 'https://askizzy.org.au/',
    organisation: 'Infoxchange',
    jurisdiction: 'national',
    jurisdictionLabel: 'National community directory',
    countries: ['Australia'],
    categories: ['housing-evacuation', 'food-water', 'domestic-violence', 'everyday-needs', 'money-help', 'support-counselling'],
    subOptions: ['temporary-accommodation', 'safe-refuge', 'emergency-food', 'clothing-bedding', 'showers-laundry', 'emergency-bills'],
    locationText: 'Australia-wide, searchable by suburb or postcode',
    hours: 'Online 24/7',
    servicesProvidedInline:
      'Nearby homelessness shelters, women’s refuges, free hot meals, food pantries, free showers, blankets, and bill help.',
    summary:
      'Ask Izzy connects people across Australia to nearby homelessness support, women’s and family shelters, free local meals, clothing, and everyday help without needing a login. Free to browse on the Telstra mobile network.',
    eligibility: [
      'Open to anyone in Australia looking for local shelter, food, or everyday support.',
      'Free, anonymous, and no referral needed.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Lists wheelchair-accessible services' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Anonymous search' },
      { type: 'phone-online', label: 'Mobile-friendly directory' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'au-nat-vinnies',
    name: 'Vinnies Emergency Food, Housing & Bill Relief',
    url: 'https://www.vinnies.org.au/find-help',
    organisation: 'St Vincent de Paul Society Australia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National community relief',
    countries: ['Australia'],
    categories: ['food-water', 'housing-evacuation', 'money-help', 'everyday-needs'],
    subOptions: ['emergency-food', 'temporary-accommodation', 'emergency-bills', 'clothing-bedding'],
    locationText: 'Local Vinnies hubs and support centres across Australia (Call 13 18 12)',
    hours: 'Support line weekdays, local centre hours vary',
    servicesProvidedInline:
      'Food hampers and grocery vouchers, help with urgent power or rent bills, warm clothes and blankets, and homelessness support.',
    summary:
      'Vinnies local volunteers help individuals and families facing everyday money stress, homelessness, or recovery after floods, fires, and heatwaves with food, vouchers, clothing, and housing referrals.',
    eligibility: [
      'Open to anyone in Australia doing it tough, regardless of background.',
      'No referral needed. Call 13 18 12 to connect with your nearest branch.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Wheelchair-accessible hubs' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
    ],
    phone: '13 18 12',
    actionHorizon: 'both',
  },
  {
    id: 'au-nat-orange-sky',
    name: 'Orange Sky Free Mobile Laundry & Hot Showers',
    url: 'https://orangesky.org.au/',
    organisation: 'Orange Sky Australia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National community support',
    countries: ['Australia'],
    categories: ['everyday-needs', 'housing-evacuation', 'support-counselling'],
    subOptions: ['showers-laundry', 'community-hubs', 'temporary-accommodation'],
    locationText: 'Mobile vans visiting parks, community centres, and recovery hubs across Australia',
    hours: 'Regular weekly shifts nationwide, extra shifts after floods and storms',
    servicesProvidedInline:
      'Free clothes washing and drying, warm showers, and welcoming chairs to sit and talk with friendly volunteers.',
    summary:
      'Orange Sky runs free mobile laundry and shower vans for people doing it tough, sleeping rough, or recovering after floods and power outages. Anyone is welcome to turn up, wash clothes, grab a hot shower, and have a chat.',
    eligibility: [
      'Open to anyone in Australia who needs free laundry, a hot shower, or friendly company.',
      'Walk-up service with no ID or referral needed.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Ground-level van access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'au-nat-healthdirect',
    name: 'healthdirect & Emergency Prescription Guidance',
    url: 'https://www.healthdirect.gov.au/',
    organisation: 'Healthdirect Australia (Australian & State Governments)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National public health service',
    countries: ['Australia'],
    categories: ['health-wellbeing'],
    subOptions: ['emergency-prescriptions', 'first-aid-clinics', 'heat-smoke-health', 'disability-medical-power'],
    locationText: 'Australia-wide (Call 1800 022 222)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Registered nurse triage advice, open pharmacy and clinic locators, emergency Continued Dispensing prescription guidance, and heatwave or bushfire smoke health care.',
    summary:
      'Healthdirect connects callers with registered nurses 24 hours a day for urgent non-life-threatening health advice during floods, heatwaves, and smoke events. It also guides people who have lost essential medications in an evacuation to emergency pharmacy supplies.',
    eligibility: [
      'Available to anyone in Australia.',
      'No referral or Medicare card required to speak with a nurse.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: 'Phone and online service' },
    ],
    phone: '1800 022 222',
  },
  {
    id: 'au-nat-foodbank',
    name: 'Foodbank Australia Emergency Food Relief Network',
    url: 'https://www.foodbank.org.au/find-food/',
    organisation: 'Foodbank Australia',
    jurisdiction: 'national',
    jurisdictionLabel: 'National humanitarian relief network',
    countries: ['Australia'],
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'drinking-water', 'infant-nutrition', 'hygiene-packs'],
    locationText: 'Distribution warehouses and partner community pantries across all Australian states',
    hours: 'Varies by local pantry, emergency food deliveries run 7 days during severe weather',
    servicesProvidedInline:
      'Emergency food hampers, bottled drinking water, infant formula, and personal hygiene packs distributed through verified local community relief agencies.',
    summary:
      'Foodbank Australia works with state emergency authorities to deliver essential food, clean drinking water, and household supplies to disaster-affected communities. Use the verified locator to find open neighbourhood food hubs and mobile pantries.',
    eligibility: [
      'Open to individuals and families experiencing food insecurity or disaster displacement.',
      'Some partner pantries are walk-in with no referral needed. Emergency food hampers are free.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
    ],
  },
  {
    id: 'au-nat-ndh',
    name: 'National Debt Helpline (Disaster Financial Counselling)',
    url: 'https://ndh.org.au/debt-problems/natural-disasters/',
    organisation: 'Financial Counselling Australia (Government funded)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National financial counselling service',
    countries: ['Australia'],
    categories: ['money-help', 'advice-advocacy'],
    subOptions: ['financial-counselling', 'emergency-bills', 'insurance-disputes'],
    locationText: 'Australia-wide (Call 1800 007 007)',
    hours: 'Monday to Friday 9:30am–4:30pm (Online chat available weekdays)',
    servicesProvidedInline:
      'Free independent financial counselling, utility and mortgage hardship negotiations, disaster insurance claim guidance, and emergency bill relief referrals.',
    summary:
      'National Debt Helpline connects disaster-affected households with qualified, non-profit financial counsellors at no cost. Counsellors advocate with banks, insurers, and energy retailers to pause repayments and secure hardship protections.',
    eligibility: [
      'Available to any individual or household in Australia facing bills, mortgage stress, or income loss after severe weather.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    phone: '1800 007 007',
  },

  // =========================================================================
  // NEW ZEALAND: LOCAL & NATIONAL
  // =========================================================================
  {
    id: 'nz-local-auckland-em',
    name: 'Auckland Emergency Management & Civil Defence Centres',
    url: 'https://www.aucklandemergencymanagement.org.nz/',
    organisation: 'Auckland Council',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local municipal service',
    countries: ['New Zealand'],
    cities: ['auckland'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'drinking-water', 'showers-laundry'],
    locationText: 'Auckland region, at open Civil Defence Centres and Community Hubs',
    hours: '24/7 during flood and cyclone declarations',
    servicesProvidedInline:
      'Emergency shelter, clean water tankers, welfare registration, and local council recovery support across Tamaki Makaurau.',
    summary:
      'Auckland Emergency Management opens Civil Defence Centres and Community Hubs when atmospheric rivers, floods, or ex-tropical cyclones impact the region. Staff coordinate emergency shelter, essential supplies, and rapid building safety assessments.',
    eligibility: [
      'Open to all Auckland residents and visitors affected by severe weather.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -36.8485, lng: 174.7633 },
  },
  {
    id: 'nz-nat-nema',
    name: 'National Emergency Management Agency (Get Ready NZ)',
    url: 'https://getready.govt.nz/',
    organisation: 'National Emergency Management Agency (NEMA)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government agency',
    countries: ['New Zealand'],
    categories: ['housing-evacuation', 'food-water', 'money-help', 'advice-advocacy'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'home-repairs'],
    locationText: 'Aotearoa New Zealand nationwide',
    hours: '24/7 emergency information online and via regional Civil Defence groups',
    servicesProvidedInline:
      'Official regional Civil Defence centre directories, severe weather preparedness guidance, and national disaster recovery welfare links.',
    summary:
      'NEMA leads emergency management across Aotearoa New Zealand and coordinates the 16 regional Civil Defence Emergency Management Groups. Its official directory links directly to active evacuation sites, water advisories, and Ministry of Social Development civil defence payments.',
    eligibility: [
      'Available to everyone in New Zealand.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'nz-nat-red-cross',
    name: 'New Zealand Red Cross Disaster Welfare & Support',
    url: 'https://www.redcross.org.nz/get-help/help-during-disasters/',
    organisation: 'New Zealand Red Cross',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['New Zealand'],
    categories: ['housing-evacuation', 'support-counselling', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'disaster-trauma', 'clothing-bedding', 'first-aid-clinics'],
    locationText: 'Aotearoa New Zealand nationwide',
    hours: 'Open 24/7 during emergencies',
    servicesProvidedInline:
      'Emergency welfare teams at evacuation hubs, calm emotional support, blankets and hygiene packs, and local recovery grants.',
    summary:
      'New Zealand Red Cross welfare teams work alongside Civil Defence during cyclones, storms, and floods. Volunteers hand out essential supplies, offer first aid, and check in on affected households.',
    eligibility: [
      'Open to all communities in New Zealand affected by severe weather.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
    ],
  },

  // =========================================================================
  // UNITED STATES: LOCAL, STATE & NATIONAL
  // =========================================================================
  {
    id: 'us-local-la-emd',
    name: 'City of Los Angeles Emergency Management & Cooling/Evacuation Centres',
    url: 'https://emergency.lacity.gov/',
    organisation: 'City of Los Angeles Emergency Management Department',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local municipal service',
    countries: ['United States'],
    states: ['California'],
    cities: ['los angeles'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'showers-laundry', 'drinking-water'],
    locationText: '200 N. Spring Street, Los Angeles CA, plus open local recreation centres',
    hours: 'Open 24/7 during storms, wildfires, and extreme heat',
    servicesProvidedInline:
      'Municipal evacuation shelters, extreme heat cooling centres, sandbag pickup sites, and local assistance centres for storm and fire survivors.',
    summary:
      'The City of Los Angeles opens recreation centres and libraries as emergency shelters during El Niño atmospheric river floods, mudslides, wildfires, and heatwaves. Local Assistance Centres co-locate municipal, state, and federal recovery agencies.',
    eligibility: [
      'Open to all Los Angeles residents regardless of immigration or housing status.',
      'No referral or identification required to access emergency shelter or cooling centres.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: 34.0537, lng: -118.2427 },
  },
  {
    id: 'us-state-caloes',
    name: 'California Governor’s Office of Emergency Services (Cal OES)',
    url: 'https://www.caloes.ca.gov/',
    organisation: 'State of California (Cal OES)',
    jurisdiction: 'state',
    jurisdictionLabel: 'State emergency agency',
    countries: ['United States'],
    states: ['California'],
    cities: ['los angeles', 'san francisco'],
    categories: ['housing-evacuation', 'money-help', 'food-water', 'advice-advocacy'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'temporary-accommodation', 'home-repairs'],
    locationText: 'California statewide',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Statewide evacuation shelter listings, Individual Assistance disaster recovery centres, wildfire and flood debris removal, and multilingual weather alerts.',
    summary:
      'Cal OES coordinates emergency response and state recovery programmes across California during severe winter storms, landslides, droughts, and wildfires. It links residents directly to county Local Assistance Centres and state financial relief.',
    eligibility: [
      'Available to anyone living in California affected by a declared or local emergency.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: 38.5816, lng: -121.4944 },
  },
  {
    id: 'us-state-florida-dem',
    name: 'Florida Division of Emergency Management',
    url: 'https://www.floridadisaster.org/',
    organisation: 'State of Florida',
    jurisdiction: 'state',
    jurisdictionLabel: 'State emergency agency',
    countries: ['United States'],
    states: ['Florida'],
    cities: ['miami'],
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'drinking-water', 'disability-medical-power'],
    locationText: 'Florida statewide (State Assistance Information Line 1-800-342-3557)',
    hours: 'Open 24/7 during hurricanes and severe weather',
    servicesProvidedInline:
      'Open hurricane and flood shelters, Special Needs Shelter registry for medical power users, points of distribution for food and water, and evacuation routes.',
    summary:
      'The Florida Division of Emergency Management coordinates hurricane evacuations, accessible medical-needs shelters, and post-storm supply distribution points statewide. Residents can locate open shelters and state recovery centres in real time.',
    eligibility: [
      'Open to all Florida residents and visitors.',
      'No referral needed. Register ahead if you need a medical special-needs shelter.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: 25.7743, lng: -80.1937 },
  },
  {
    id: 'us-nat-fema',
    name: 'FEMA Disaster Assistance & Recovery Centres',
    url: 'https://www.disasterassistance.gov/',
    organisation: 'Federal Emergency Management Agency (FEMA)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government agency',
    countries: ['United States'],
    categories: ['money-help', 'housing-evacuation', 'everyday-needs', 'advice-advocacy', 'work-learning'],
    subOptions: ['disaster-grants', 'temporary-accommodation', 'home-repairs', 'employment-loss', 'disaster-legal-aid'],
    locationText: 'United States nationwide (Helpline 1-800-621-3362)',
    hours: 'Daily 7:00am–11:00pm ET (24/7 online applications)',
    servicesProvidedInline:
      'Individual Assistance grants for emergency housing and home repairs, Serious Needs Assistance for food and essentials, Disaster Unemployment Assistance, and Disaster Legal Services.',
    summary:
      'FEMA delivers federal financial grants and temporary housing assistance to survivors in presidentially declared disaster counties across the United States. Mobile Disaster Recovery Centres provide in-person application help and document guidance.',
    eligibility: [
      'Households in federally declared disaster areas who sustained uninsured or underinsured losses.',
      'No referral needed. Apply online, by phone, or at a local Disaster Recovery Centre.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'us-nat-red-cross',
    name: 'American Red Cross Disaster Relief & Shelter Finder',
    url: 'https://www.redcross.org/get-help/disaster-relief-and-recovery-services/find-an-open-shelter.html',
    organisation: 'American Red Cross',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['United States'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing', 'support-counselling'],
    subOptions: ['evacuation-centre', 'emergency-food', 'clothing-bedding', 'emergency-prescriptions', 'disaster-trauma'],
    locationText: 'United States nationwide (Call 1-800-733-2767)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Open emergency shelters, hot meals and drinking water, emergency prescription and eyeglass replacement, comfort kits, and disaster spiritual and mental health care.',
    summary:
      'The American Red Cross operates emergency shelters, mobile feeding vehicles, and health relief stations during hurricanes, floods, heatwaves, and wildfires nationwide. Shelters are free, accessible, and welcome everyone needing a safe place to stay.',
    eligibility: [
      'Open to everyone affected by a disaster in the United States. No ID needed for emergency shelter.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'us-nat-samhsa-ddh',
    name: 'SAMHSA Disaster Distress Helpline',
    url: 'https://www.samhsa.gov/find-help/disaster-distress-helpline',
    organisation: 'U.S. Substance Abuse and Mental Health Services Administration',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government health agency',
    countries: ['United States'],
    categories: ['support-counselling'],
    subOptions: ['crisis-helpline', 'disaster-trauma', 'youth-family-support'],
    locationText: 'United States & Territories (Call or text 1-800-985-5990)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Free multilingual crisis counselling, disaster stress coping support, and referrals to local behavioural health services.',
    summary:
      'The federal Disaster Distress Helpline offers immediate, confidential crisis counselling specifically for people experiencing emotional distress related to natural disasters and severe weather. Support is available by phone, SMS, and American Sign Language video.',
    eligibility: [
      'Open to all residents and visitors in the United States and U.S. territories.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'us-nat-ndvh',
    name: 'National Domestic Violence Hotline',
    url: 'https://www.thehotline.org/',
    organisation: 'National Domestic Violence Hotline',
    jurisdiction: 'national',
    jurisdictionLabel: 'National crisis service',
    countries: ['United States'],
    categories: ['domestic-violence'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection'],
    locationText: 'United States nationwide (Call 1-800-799-7233 or text START to 88788)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Confidential crisis intervention, emergency safety planning during weather evacuations, local shelter referrals, and legal advocacy contacts.',
    summary:
      'Trained advocates provide free, confidential 24/7 support in over 200 languages for anyone experiencing relationship abuse or feeling unsafe during disaster displacement. Advocates connect callers directly to local domestic violence shelters and emergency resources.',
    eligibility: [
      'Open to anyone in the United States experiencing domestic or family violence or supporting a survivor.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },

  // =========================================================================
  // CANADA: PROVINCIAL & NATIONAL
  // =========================================================================
  {
    id: 'ca-state-embc',
    name: 'EmergencyInfoBC & Emergency Support Services',
    url: 'https://www.emergencyinfobc.gov.bc.ca/',
    organisation: 'Government of British Columbia',
    jurisdiction: 'state',
    jurisdictionLabel: 'Provincial emergency agency',
    countries: ['Canada'],
    states: ['British Columbia'],
    cities: ['vancouver'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'money-help'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'emergency-food', 'clothing-bedding'],
    locationText: 'British Columbia province-wide (Evacuee Registration & Assistance)',
    hours: 'Open 24/7 during wildfires, floods, and extreme heat',
    servicesProvidedInline:
      'Reception centres, short-term emergency lodging, food and clothing vouchers, and emotional support referrals for evacuees.',
    summary:
      'British Columbia Emergency Support Services provides immediate essential needs, including lodging, meals, and clothing, for residents forced to leave their homes due to floods, atmospheric rivers, or wildfires. Evacuees can register online or at municipal reception centres.',
    eligibility: [
      'Residents placed under an official Evacuation Order in British Columbia.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: 49.2827, lng: -123.1207 },
  },
  {
    id: 'ca-nat-red-cross',
    name: 'Canadian Red Cross Emergency & Disaster Assistance',
    url: 'https://www.redcross.ca/how-we-help/emergencies-and-disasters-in-canada',
    organisation: 'Canadian Red Cross',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['Canada'],
    categories: ['housing-evacuation', 'money-help', 'support-counselling', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'disaster-trauma', 'hygiene-packs'],
    locationText: 'Canada-wide (Call 1-800-863-6582)',
    hours: '24/7 during active disaster operations',
    servicesProvidedInline:
      'Emergency lodging help, direct relief payments for eligible evacuees, hygiene kits, and emotional support.',
    summary:
      'Canadian Red Cross works alongside municipal, provincial, and Indigenous authorities to deliver emergency shelter, financial assistance, and recovery casework during floods, wildfires, and severe storms across Canada.',
    eligibility: [
      'People and families evacuated or forced from home by severe weather across Canada.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },

  // =========================================================================
  // UNITED KINGDOM: NATIONAL
  // =========================================================================
  {
    id: 'uk-nat-flood-service',
    name: 'GOV.UK Flood Information & Local Council Emergency Support',
    url: 'https://www.gov.uk/help-during-flood',
    organisation: 'UK Government & Environment Agency',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government agency',
    countries: ['United Kingdom'],
    cities: ['london', 'manchester', 'edinburgh', 'cardiff', 'belfast'],
    categories: ['housing-evacuation', 'money-help', 'advice-advocacy'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'home-repairs', 'insurance-disputes'],
    locationText: 'United Kingdom (Floodline 0345 988 1188)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Real-time flood warnings, local council emergency rest centre routing, Flood Recovery Framework grants, and insurance claim advice.',
    summary:
      'The Environment Agency and UK local authorities coordinate flood alerts, emergency rest centres, and post-flood recovery grants across England, with linked services for Scotland, Wales, and Northern Ireland.',
    eligibility: [
      'Open to all UK residents and businesses preparing for or recovering from severe storms and flooding.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Phone and online service' },
    ],
  },
  {
    id: 'uk-nat-red-cross',
    name: 'British Red Cross Emergency Response & Support Line',
    url: 'https://www.redcross.org.uk/get-help/get-help-in-an-emergency',
    organisation: 'British Red Cross',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['United Kingdom'],
    categories: ['housing-evacuation', 'support-counselling', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'disaster-trauma', 'clothing-bedding', 'emergency-prescriptions'],
    locationText: 'United Kingdom nationwide (Support line 0808 196 3651)',
    hours: 'Open 24/7 during emergencies, support line daily 10:00am–5:00pm',
    servicesProvidedInline:
      'Emergency rest centre care, practical shelter and warm clothing, emotional first aid, and mobility aid loans during flood evacuations.',
    summary:
      'British Red Cross emergency volunteers support local authorities during severe flooding, storms, and heatwaves across the UK. Teams offer practical shelter support, warm packs, and emotional recovery guidance.',
    eligibility: [
      'Open to anyone in the United Kingdom affected by an emergency or severe weather.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'uk-nat-refuge',
    name: 'Refuge UK National Domestic Abuse Helpline & Women’s Shelters',
    url: 'https://refuge.org.uk/',
    organisation: 'Refuge UK',
    jurisdiction: 'national',
    jurisdictionLabel: 'National crisis refuge service',
    countries: ['United Kingdom'],
    categories: ['domestic-violence', 'housing-evacuation', 'support-counselling'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection'],
    locationText: 'United Kingdom nationwide (Call 0808 2000 247)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Confidential 24/7 crisis support, women’s refuge placements, safety planning, and specialist help for children.',
    summary:
      'Refuge runs the free 24/7 UK National Domestic Abuse Helpline and safe women’s refuges for women and children experiencing domestic abuse, including when storms, isolation, or housing stress make home unsafe.',
    eligibility: [
      'Open to women and children across the United Kingdom.',
      'Free, confidential, and no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: '24/7 phone and live chat' },
    ],
    phone: '0808 2000 247',
    actionHorizon: 'immediate',
  },
  {
    id: 'uk-nat-shelter',
    name: 'Shelter UK Homelessness, Emergency Housing & Tenant Help',
    url: 'https://www.shelter.org.uk/',
    organisation: 'Shelter UK',
    jurisdiction: 'national',
    jurisdictionLabel: 'National housing charity',
    countries: ['United Kingdom'],
    categories: ['housing-evacuation', 'advice-advocacy', 'money-help'],
    subOptions: ['temporary-accommodation', 'tenancy-displacement', 'tenancy-advocacy', 'emergency-bills'],
    locationText: 'England, Scotland, and Wales (Online chat and local advice hubs)',
    hours: 'Emergency helpline and online advice daily',
    servicesProvidedInline:
      'Emergency homelessness advice, council housing rights, eviction defence, and help with damp, flood-damaged, or unsafe rentals.',
    summary:
      'Shelter helps people facing homelessness, unsafe or flood-damaged housing, and sudden rent pressure know their rights and access urgent council housing support.',
    eligibility: [
      'Open to anyone in the United Kingdom worried about homelessness, eviction, or unsafe housing.',
      'Free and no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'phone-online', label: 'Phone and web chat' },
    ],
    actionHorizon: 'both',
  },
  {
    id: 'na-211-local-help',
    name: '211 Local Shelters, Food Pantries & Everyday Support',
    url: 'https://www.211.org/',
    organisation: 'United Way 211',
    jurisdiction: 'national',
    jurisdictionLabel: 'National local-help network',
    countries: ['United States', 'Canada'],
    categories: ['food-water', 'housing-evacuation', 'domestic-violence', 'money-help', 'everyday-needs', 'support-counselling'],
    subOptions: ['emergency-food', 'temporary-accommodation', 'safe-refuge', 'emergency-bills', 'clothing-bedding'],
    locationText: 'United States and Canada (Call or text 211)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Local food banks, homeless shelters, women’s and family refuges, cooling and warming centres, and rent or power bill help.',
    summary:
      '211 connects people across the United States and Canada to free nearby food relief, shelters, domestic violence refuges, bill assistance, and neighbourhood support in over 180 languages.',
    eligibility: [
      'Open to anyone in the United States or Canada.',
      'Free, confidential, and no referral needed.',
    ],
    accessFeatures: [
      { type: 'wheelchair', label: 'Matches wheelchair-accessible hubs' },
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: '180+ languages' },
      { type: 'phone-online', label: '24/7 phone, text, and web' },
    ],
    phone: '211',
    actionHorizon: 'both',
  },

  // =========================================================================
  // PHILIPPINES, INDONESIA, INDIA, JAPAN, FIJI, PERU, CHILE, KENYA, SOUTH AFRICA
  // =========================================================================
  {
    id: 'ph-nat-red-cross',
    name: 'Philippine Red Cross Disaster Management & Emergency Relief',
    url: 'https://redcross.org.ph/',
    organisation: 'Philippine Red Cross',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['Philippines'],
    cities: ['manila', 'cebu city', 'davao city', 'tacloban'],
    categories: ['food-water', 'housing-evacuation', 'health-wellbeing', 'everyday-needs', 'support-counselling'],
    subOptions: ['emergency-food', 'drinking-water', 'evacuation-centre', 'first-aid-clinics', 'hygiene-packs'],
    locationText: 'Philippines nationwide, 102 local chapters (Hotline 143)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Water tankers and clean drinking water, hot meals from Red Cross food trucks, shelter kits, ambulances, and emotional support.',
    summary:
      'Philippine Red Cross responds immediately to La Niña typhoons, floods, landslides, and El Niño droughts through its nationwide network of chapters. Relief operations provide clean drinking water, hot meals, first aid, and shelter repair materials.',
    eligibility: [
      'Open to all typhoon-, flood-, and drought-affected families across the Philippines.',
      'No referral needed. Contact your local chapter or call 143.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: 14.5764, lng: 121.045 },
  },
  {
    id: 'ph-nat-ndrrmc',
    name: 'NDRRMC & DSWD Disaster Response Operations',
    url: 'https://ndrrmc.gov.ph/',
    organisation: 'National Disaster Risk Reduction and Management Council (Philippines)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government agency',
    countries: ['Philippines'],
    categories: ['housing-evacuation', 'food-water', 'money-help'],
    subOptions: ['evacuation-centre', 'emergency-food', 'disaster-grants'],
    locationText: 'Camp General Emilio Aguinaldo, Quezon City & Regional Offices',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Official typhoon and flood evacuation advisories, Family Food Packs via DSWD, and emergency shelter assistance coordination.',
    summary:
      'NDRRMC coordinates national and barangay-level emergency evacuation centres, disaster bulletins, and relief distributions across the Philippines during severe storms and El Niño dry spells.',
    eligibility: [
      'Available to all residents in affected municipalities across the Philippines.',
      'No referral needed. Contact your local barangay or municipal disaster office.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
    ],
  },
  {
    id: 'id-nat-bnpb-pmi',
    name: 'Indonesian Red Cross (PMI) & BNPB Disaster Relief',
    url: 'https://www.pmi.or.id/',
    organisation: 'Palang Merah Indonesia (PMI) & BNPB',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['Indonesia'],
    cities: ['jakarta', 'surabaya', 'makassar', 'denpasar'],
    categories: ['food-water', 'housing-evacuation', 'health-wellbeing', 'everyday-needs'],
    subOptions: ['drinking-water', 'evacuation-centre', 'first-aid-clinics', 'hygiene-packs', 'heat-smoke-health'],
    locationText: 'Indonesia nationwide, Provincial & District PMI offices (BNPB Call Centre 117)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Clean water distribution during El Niño droughts, flood evacuation rescue, mobile medical clinics, N95 smoke masks, and family hygiene kits.',
    summary:
      'Palang Merah Indonesia works with the National Disaster Management Agency (BNPB) to deliver rapid water, sanitation, shelter, and emergency healthcare during monsoon floods, landslides, and El Niño peatland haze events.',
    eligibility: [
      'Open to all disaster-affected households across Indonesia.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -6.2297, lng: 106.8295 },
  },
  {
    id: 'in-nat-ndma-ircs',
    name: 'National Disaster Management Authority & Indian Red Cross Relief',
    url: 'https://ndma.gov.in/',
    organisation: 'NDMA India & Indian Red Cross Society',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government & Red Cross agency',
    countries: ['India'],
    cities: ['mumbai', 'chennai', 'new delhi', 'kolkata', 'bengaluru'],
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'drinking-water', 'heat-smoke-health', 'first-aid-clinics'],
    locationText: 'India nationwide, State & District Disaster Management Authorities (Helpline 1078)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Cyclone and flood relief camps, heatwave action plan shelters, safe drinking water units, and first aid supplies.',
    summary:
      'NDMA and State Disaster Management Authorities coordinate official flood shelters, heatwave cooling stations, and Indian Red Cross relief distributions across India during extreme monsoon and El Niño heat events.',
    eligibility: [
      'Available to all residents across affected Indian states and union territories.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'pe-nat-indeci',
    name: 'INDECI Civil Defence & Peruvian Red Cross Emergency Relief',
    url: 'https://www.gob.pe/indeci',
    organisation: 'Instituto Nacional de Defensa Civil (INDECI)',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government agency',
    countries: ['Peru'],
    cities: ['lima', 'piura', 'trujillo', 'arequipa'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'emergency-food', 'drinking-water', 'clothing-bedding'],
    locationText: 'Peru nationwide, Regional COER emergency centres (Call 115)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Emergency humanitarian aid supplies, flood and huayco landslide shelters, potable water cisterns, and regional evacuation alerts.',
    summary:
      'INDECI leads national disaster response across Peru, particularly during coastal El Niño rainfall, river overflows, and mudslides. Regional emergency operations centres coordinate temporary shelters, food baskets, and clean water.',
    eligibility: [
      'Available to all affected families and communities in Peru.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'ke-nat-red-cross',
    name: 'Kenya Red Cross Emergency Response & Humanitarian Relief',
    url: 'https://www.redcross.or.ke/',
    organisation: 'Kenya Red Cross Society',
    jurisdiction: 'national',
    jurisdictionLabel: 'National Red Cross society',
    countries: ['Kenya'],
    cities: ['nairobi', 'mombasa', 'kisumu'],
    categories: ['food-water', 'housing-evacuation', 'health-wellbeing', 'support-counselling', 'money-help'],
    subOptions: ['emergency-food', 'drinking-water', 'evacuation-centre', 'first-aid-clinics', 'emergency-bills'],
    locationText: 'Kenya nationwide, 47 County Branches (Toll-free 1199)',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Emergency flood evacuation, water trucking and purification during droughts, food and cash assistance, ambulance dispatch, and mental health support.',
    summary:
      'Kenya Red Cross delivers emergency relief during El Niño floods and long droughts across all 47 counties, including shelter kits, clean water, mobile clinics, and cash help for families in need.',
    eligibility: [
      'Open to all flood- and drought-affected households across Kenya.',
      'No referral needed. Call 1199 toll-free.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -1.3239, lng: 36.8342 },
  },
  {
    id: 'fj-nat-ndmo',
    name: 'Fiji National Disaster Management Office & Fiji Red Cross',
    url: 'https://www.ndmo.gov.fj/',
    organisation: 'Fiji NDMO & Fiji Red Cross Society',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government & Red Cross agency',
    countries: ['Fiji'],
    cities: ['suva', 'nadi', 'lautoka'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'drinking-water', 'emergency-food', 'hygiene-packs'],
    locationText: 'Suva Headquarters & Divisional Evacuation Centres across Fiji',
    hours: 'Open 24/7 during tropical cyclones and floods',
    servicesProvidedInline:
      'Official evacuation centre directory, emergency food rations, clean water containers, dignity and hygiene kits, and rapid damage assessments.',
    summary:
      'Fiji NDMO and Fiji Red Cross coordinate cyclone evacuation centres, clean water restoration, and outer-island emergency supply deliveries across Viti Levu, Vanua Levu, and maritime islands.',
    eligibility: [
      'Open to all Fijian residents and visitors affected by tropical cyclones, floods, or drought.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
    coords: { lat: -18.1416, lng: 178.4419 },
  },
  {
    id: 'za-nat-ndmc',
    name: 'South African National Disaster Management Centre & Red Cross',
    url: 'https://www.ndmc.gov.za/',
    organisation: 'NDMC South Africa & South African Red Cross Society',
    jurisdiction: 'national',
    jurisdictionLabel: 'National government & Red Cross agency',
    countries: ['South Africa'],
    cities: ['cape town', 'durban', 'johannesburg'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'money-help'],
    subOptions: ['evacuation-centre', 'emergency-food', 'drinking-water', 'clothing-bedding'],
    locationText: 'South Africa nationwide, Provincial & Municipal Disaster Centres',
    hours: '24 hours a day, 7 days a week',
    servicesProvidedInline:
      'Municipal flood shelter coordination, drought water relief, emergency blankets and food parcels, and SASSA Social Relief of Distress routing.',
    summary:
      'NDMC coordinates provincial and municipal disaster management centres alongside the South African Red Cross during coastal storm flooding and El Niño drought emergencies. Affected families receive emergency shelter, water, and social relief referrals.',
    eligibility: [
      'Open to all affected households across South Africa.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },

  // =========================================================================
  // INTERNATIONAL HUMANITARIAN AGENCIES (GLOBAL ROUTING)
  // =========================================================================
  {
    id: 'intl-ifrc',
    name: 'IFRC National Red Cross & Red Crescent Society Directory',
    url: 'https://www.ifrc.org/national-societies-directory',
    organisation: 'International Federation of Red Cross and Red Crescent Societies (IFRC)',
    jurisdiction: 'international',
    jurisdictionLabel: 'International humanitarian agency',
    countries: ['*'],
    categories: [
      'housing-evacuation',
      'food-water',
      'everyday-needs',
      'support-counselling',
      'health-wellbeing',
      'work-learning',
    ],
    subOptions: [
      'evacuation-centre',
      'emergency-food',
      'drinking-water',
      'disaster-trauma',
      'hygiene-packs',
      'first-aid-clinics',
      'volunteer-recovery',
    ],
    locationText: '191 National Red Cross & Red Crescent Societies worldwide',
    hours: '24/7 emergency coordination globally',
    servicesProvidedInline:
      'Direct verified contacts for national Red Cross and Red Crescent emergency branches, disaster shelter operations, water and sanitation relief, and community health teams.',
    summary:
      'The IFRC connects communities anywhere in the world directly to their recognised national Red Cross or Red Crescent society. Local branches deliver neutral, impartial emergency shelter, clean water, first aid, and disaster recovery support.',
    eligibility: [
      'Open to all people affected by severe weather and humanitarian emergencies in 191 countries.',
      'No referral needed. Help is given based strictly on need.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: 'Global branch directory' },
    ],
  },
  {
    id: 'intl-wfp',
    name: 'World Food Programme (WFP) Emergency Food & Nutrition Operations',
    url: 'https://www.wfp.org/emergencies',
    organisation: 'United Nations World Food Programme (WFP)',
    jurisdiction: 'international',
    jurisdictionLabel: 'International humanitarian agency',
    countries: ['*'],
    categories: ['food-water', 'money-help'],
    subOptions: ['emergency-food', 'infant-nutrition', 'emergency-bills'],
    locationText: 'Active across over 120 countries and territories',
    hours: 'Continuous humanitarian field operations',
    servicesProvidedInline:
      'Emergency food rations, maternal and infant nutrition supplements, anticipatory cash transfers ahead of droughts and floods, and humanitarian logistics.',
    summary:
      'The World Food Programme delivers life-saving food and cash assistance in severe weather emergencies triggered by El Niño droughts and La Niña floods. Country operation pages publish verified distribution schedules and local humanitarian partner contacts.',
    eligibility: [
      'Households facing acute food insecurity or disaster displacement in countries with active WFP operations.',
      'Run with national disaster agencies and local partners. Free of charge.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'intl-ocha-reliefweb',
    name: 'UN OCHA ReliefWeb Verified Crisis & Humanitarian Response Directory',
    url: 'https://reliefweb.int/disasters',
    organisation: 'United Nations Office for the Coordination of Humanitarian Affairs (UN OCHA)',
    jurisdiction: 'international',
    jurisdictionLabel: 'International humanitarian agency',
    countries: ['*'],
    categories: [
      'housing-evacuation',
      'food-water',
      'advice-advocacy',
      'work-learning',
      'everyday-needs',
      'money-help',
    ],
    subOptions: [
      'evacuation-centre',
      'sanitation-hygiene',
      'community-hubs',
      'volunteer-recovery',
      'disaster-grants',
    ],
    locationText: 'Global coverage, country-by-country humanitarian response hubs',
    hours: '24/7 continuously updated situation reports and operational maps',
    servicesProvidedInline:
      'Verified disaster situation bulletins, active humanitarian cluster contacts (Shelter, WASH, Protection, Health), and official NGO relief distribution maps.',
    summary:
      'UN OCHA coordinates international disaster relief alongside national governments when severe weather overwhelms local capacity. ReliefWeb provides authoritative, ad-free country situation reports identifying active relief agencies and aid hubs.',
    eligibility: [
      'Publicly accessible for affected residents, community leaders, and local responders worldwide.',
      'No referral or login required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Online humanitarian portal' },
    ],
  },
  {
    id: 'intl-direct-relief',
    name: 'Direct Relief Emergency Medical Aid & Clinic Support',
    url: 'https://www.directrelief.org/emergency/',
    organisation: 'Direct Relief',
    jurisdiction: 'international',
    jurisdictionLabel: 'International humanitarian agency',
    countries: ['*'],
    categories: ['health-wellbeing', 'everyday-needs'],
    subOptions: [
      'emergency-prescriptions',
      'first-aid-clinics',
      'heat-smoke-health',
      'disability-medical-power',
      'hygiene-packs',
    ],
    locationText: 'Operating across more than 80 countries and all 50 U.S. states',
    hours: '24/7 emergency medical logistics and clinic replenishment',
    servicesProvidedInline:
      'Emergency medical backpacks for field clinics, chronic disease medications (insulin, inhalers), solar backup power for medical refrigeration, and personal care kits.',
    summary:
      'Direct Relief equips local community health centres and public hospitals with essential medicines, backup power, and emergency supplies during hurricanes, floods, wildfires, and droughts. Its emergency hub lists active partner clinics and medical response programmes.',
    eligibility: [
      'Supplies are distributed free of charge to patients through verified partner community clinics and health ministries.',
      'No referral required to locate partner clinic networks.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'intl-unhcr-protection',
    name: 'UNHCR & Inter-Agency Protection, Safety & Gender-Based Violence Help',
    url: 'https://help.unhcr.org/',
    organisation: 'UNHCR & Inter-Agency Protection Cluster',
    jurisdiction: 'international',
    jurisdictionLabel: 'International humanitarian agency',
    countries: ['*'],
    categories: ['domestic-violence', 'advice-advocacy', 'support-counselling', 'housing-evacuation'],
    subOptions: [
      'immediate-safety',
      'safe-refuge',
      'legal-protection',
      'disaster-legal-aid',
      'documents-id',
      'temporary-accommodation',
    ],
    locationText: 'Country-specific help portals across more than 100 countries',
    hours: '24/7 online directory of verified national hotlines and safe shelters',
    servicesProvidedInline:
      'Verified national domestic and gender-based violence helplines, safe shelter referrals, legal aid, and lost ID help.',
    summary:
      'UNHCR Help lists verified, free legal support, safe refuges, and crisis hotlines by country for refugees, people forced from home, and survivors of violence.',
    eligibility: [
      'Open to refugees, migrants, people forced from home, and local residents looking for safe, confidential help.',
      'No referral needed. All listed services are free.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Multilingual support' },
    ],
  },
  {
    id: 'intl-who-emergencies',
    name: 'World Health Organization (WHO) Public Health in Emergencies',
    url: 'https://www.who.int/emergencies',
    organisation: 'World Health Organization (WHO)',
    jurisdiction: 'international',
    jurisdictionLabel: 'International public health agency',
    countries: ['*'],
    categories: ['health-wellbeing', 'food-water', 'support-counselling'],
    subOptions: [
      'heat-smoke-health',
      'drinking-water',
      'sanitation-hygiene',
      'first-aid-clinics',
      'disaster-trauma',
    ],
    locationText: 'Global, 6 WHO Regional Offices and 150+ Country Offices',
    hours: '24/7 public health guidance and country emergency updates',
    servicesProvidedInline:
      'Evidence-based guidance on safe water disinfection after floods, preventing waterborne illness, heatwave clinical precautions, and emergency mental health care.',
    summary:
      'WHO publishes authoritative public health instructions for households and local responders facing floods, extreme heat, drought, and wildfire smoke. Country offices coordinate emergency medical teams alongside national health ministries.',
    eligibility: [
      'Freely accessible to all individuals, families, and health workers worldwide.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Multilingual support' },
      { type: 'phone-online', label: 'Online public health guidance' },
    ],
  },
];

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
];
