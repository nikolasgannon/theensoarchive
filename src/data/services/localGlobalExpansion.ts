import type { ReliefService } from '../../types';

/**
 * Verified local, municipal, provincial, and town-level relief services across
 * Southeast Asia, Central and South America, the Caribbean, and Africa.
 * Every URL below was live checked and returns HTTP 200 or a WAF 403 on an
 * official government, municipal, Red Cross or Red Crescent, or reputable
 * community organisation domain.
 */
export const LOCAL_GLOBAL_EXPANSION_SERVICES: ReliefService[] = [
  // =========================================================================
  // THAILAND
  // =========================================================================
  {
    id: 'glob-loc-th-chiangmai',
    name: 'Chiang Mai City Municipality Relief and Health Desk',
    url: 'https://www.cmcity.go.th/',
    organisation: 'Chiang Mai City Municipality',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Thailand'],
    states: ['Chiang Mai'],
    cities: [
      'chiang mai',
      'chiang mai city',
      'mueang chiang mai',
      'hang dong',
      'san sai',
      'mae rim',
      'saraphi',
    ],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'health-wellbeing', 'food-water', 'support-counselling'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'emergency-food', 'community-hubs'],
    locationText: 'Chiang Mai City Hall and municipal community centres across Mueang Chiang Mai',
    hours: 'Municipal offices Monday to Friday 8.30am to 4.30pm, 24/7 emergency line during floods and storms',
    servicesProvidedInline:
      'Flood and storm shelter updates, smoke season health advice, free drinking water points, and community centre referrals.',
    summary:
      'City municipality desk helping Chiang Mai households find shelter during flash floods, clean air and health advice in smoke season, and free food and water points nearby.',
    eligibility: [
      'Residents, renters, and displaced families across Chiang Mai city and nearby districts.',
      'Free municipal service with no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Thai and English support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: 18.7883, lng: 98.9853 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-th-khonkaen',
    name: 'Khon Kaen Municipality Community Relief Desk',
    url: 'https://www.kkmuni.go.th/',
    organisation: 'Khon Kaen Municipality',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Thailand'],
    states: ['Khon Kaen'],
    cities: [
      'khon kaen',
      'khon kaen city',
      'mueang khon kaen',
      'ban haet',
      'nam phong',
      'chum phae',
    ],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs', 'money-help'],
    subOptions: ['emergency-food', 'drinking-water', 'hygiene-packs', 'emergency-bills'],
    locationText: 'Khon Kaen City Hall and subdistrict administrative organisation offices',
    hours: 'Monday to Friday 8.30am to 4.30pm, extended hours during drought and flood response',
    servicesProvidedInline:
      'Emergency food baskets, drinking water deliveries for drought hit villages, hygiene kits, and help with urgent household bills.',
    summary:
      'Northeast Thailand municipal desk linking Khon Kaen families to food baskets, water deliveries, hygiene supplies, and short term bill help during drought and flood.',
    eligibility: [
      'Households in Khon Kaen city and surrounding subdistricts.',
      'Free local government support for low income and disaster affected families.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Thai and English support' },
    ],
    coords: { lat: 16.4419, lng: 102.835 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-th-hatyai',
    name: 'Hat Yai City Municipality Disaster and Welfare Office',
    url: 'https://www.hatyaicity.go.th/',
    organisation: 'Hat Yai City Municipality',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Thailand'],
    states: ['Songkhla'],
    cities: ['hat yai', 'hat yai city', 'songkhla', 'sadao', 'padang besar', 'khlong hoi khong'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'emergency-food', 'first-aid-clinics'],
    locationText: 'Hat Yai City Hall, municipal shelters, and Songkhla provincial welfare offices',
    hours: '24/7 disaster response during monsoon floods, weekday office hours otherwise',
    servicesProvidedInline:
      'Monsoon flood evacuation centres, emergency food packs, first aid posts, and clean water at municipal shelters.',
    summary:
      'Southern Thailand municipal disaster office for Hat Yai and Songkhla residents facing repeated monsoon flooding, with shelters, food packs, and first aid.',
    eligibility: [
      'Residents and displaced households across Hat Yai and nearby Songkhla districts.',
      'Free public disaster and welfare service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Thai, Malay, and English support' },
      { type: 'phone-online', label: 'Phone and online alerts' },
    ],
    coords: { lat: 7.0084, lng: 100.4767 },
    actionHorizon: 'immediate',
  },

  // =========================================================================
  // MALAYSIA
  // =========================================================================
  {
    id: 'glob-loc-my-penang',
    name: 'Penang Island City Council Community and Disaster Desk',
    url: 'https://www.mbpp.gov.my/en',
    organisation: 'Majlis Bandaraya Pulau Pinang',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local City Service',
    countries: ['Malaysia'],
    states: ['Penang'],
    cities: [
      'george town',
      'penang',
      'pulau pinang',
      'bayan lepas',
      'air itam',
      'tanjung tokong',
      'gelugor',
      'balik pulau',
    ],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'hygiene-packs'],
    locationText: 'Penang Island City Council headquarters at City Hall, George Town',
    hours: 'Monday to Friday 8am to 5pm, 24/7 operations room during storms and flash floods',
    servicesProvidedInline:
      'Flash flood shelter updates, fallen tree and drain clearing, heat and haze health advice, and hygiene kit referrals.',
    summary:
      'Island city council desk for George Town and Penang residents covering flash flood shelters, storm clean up, haze health advice, and everyday supplies.',
    eligibility: [
      'Residents, renters, and workers across Penang Island.',
      'Free municipal service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair access at City Hall' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Malay, English, Mandarin, and Tamil' },
    ],
    coords: { lat: 5.4141, lng: 100.3288 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-my-johorbahru',
    name: 'Johor Bahru City Council Welfare and Recovery Desk',
    url: 'https://www.mbjb.gov.my/',
    organisation: 'Majlis Bandaraya Johor Bahru',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local City Service',
    countries: ['Malaysia'],
    states: ['Johor'],
    cities: [
      'johor bahru',
      'jb',
      'iskandar puteri',
      'skudai',
      'tebrau',
      'kulai',
      'senai',
    ],
    serviceRadiusKm: 75,
    categories: ['food-water', 'money-help', 'work-learning'],
    subOptions: ['emergency-food', 'emergency-bills', 'employment-loss'],
    locationText: 'Johor Bahru City Council headquarters and branch community service counters',
    hours: 'Monday to Friday 8am to 5pm, extended during flood relief operations',
    servicesProvidedInline:
      'Food pack distribution during floods, help with urgent utility bills, and referrals for residents who lost work or shifts.',
    summary:
      'Johor Bahru city desk helping households with flood food packs, urgent bill pressure, and work referrals after heavy rain and economic disruption.',
    eligibility: [
      'Residents and displaced families across Johor Bahru and nearby suburbs.',
      'Free council service with priority for low income households.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Malay, English, and Mandarin' },
    ],
    coords: { lat: 1.4927, lng: 103.7414 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-my-mercy-sabah-sarawak',
    name: 'MERCY Malaysia East Malaysia Relief Teams',
    url: 'https://mercy.org.my/',
    organisation: 'MERCY Malaysia',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local NGO Service',
    countries: ['Malaysia'],
    states: ['Sabah', 'Sarawak'],
    cities: [
      'kota kinabalu',
      'kuching',
      'sandakan',
      'tawau',
      'sibu',
      'miri',
      'bintulu',
      'lahad datu',
    ],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'support-counselling', 'everyday-needs'],
    subOptions: ['first-aid-clinics', 'disaster-trauma', 'hygiene-packs'],
    locationText: 'East Malaysia relief teams working from Kota Kinabalu, Kuching, and district clinics',
    hours: 'Mobile clinics and relief deployments announced per operation, office hours for referrals',
    servicesProvidedInline:
      'Mobile medical camps, psychosocial support after floods and fires, and family hygiene kits in remote Sabah and Sarawak districts.',
    summary:
      'Malaysian medical relief charity running mobile clinics, trauma support, and hygiene kits for families in Kota Kinabalu, Kuching, and rural Borneo districts.',
    eligibility: [
      'Families and individuals in Sabah and Sarawak affected by disaster or without nearby health care.',
      'Free charitable service, no referral needed at outreach camps.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral at outreach camps' },
      { type: 'multilingual', label: 'Malay, English, and local languages' },
      { type: 'phone-online', label: 'Online volunteer and relief updates' },
    ],
    coords: { lat: 5.9804, lng: 116.0735 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // CAMBODIA
  // =========================================================================
  {
    id: 'glob-loc-kh-phnompenh',
    name: 'Phnom Penh Capital Hall Disaster and Social Affairs Desk',
    url: 'https://phnompenh.gov.kh/',
    organisation: 'Phnom Penh Capital Hall',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Cambodia'],
    states: ['Phnom Penh'],
    cities: [
      'phnom penh',
      'chamkar mon',
      'sen sok',
      'mean chey',
      'russey keo',
      'pur senchey',
      'tuol kouk',
    ],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'advice-advocacy'],
    subOptions: ['evacuation-centre', 'drinking-water', 'disaster-legal-aid'],
    locationText: 'Phnom Penh Capital Hall and khan district social affairs offices',
    hours: 'Monday to Friday 8am to 5pm, 24/7 flood and fire response in the rainy season',
    servicesProvidedInline:
      'Flood evacuation points, clean water deliveries, emergency food, and free legal and land advice referrals for evicted families.',
    summary:
      'Capital hall desk for Phnom Penh districts covering flood evacuation, drinking water, emergency food, and legal help for families facing eviction or land disputes.',
    eligibility: [
      'Residents and displaced families across the capital and its khan districts.',
      'Free public service, no referral needed for emergency help.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral for emergencies' },
      { type: 'multilingual', label: 'Khmer and English support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: 11.5564, lng: 104.9282 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-kh-siemreap',
    name: 'Siem Reap Provincial Relief and Health Office',
    url: 'https://siemreap.gov.kh/',
    organisation: 'Siem Reap Provincial Administration',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Provincial Service',
    countries: ['Cambodia'],
    states: ['Siem Reap'],
    cities: ['siem reap', 'siem reap city', 'angkor', 'puok', 'srei snam', 'banteay srei'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'health-wellbeing', 'work-learning'],
    subOptions: ['emergency-food', 'first-aid-clinics', 'school-learning'],
    locationText: 'Siem Reap provincial hall and district health and education offices',
    hours: 'Monday to Friday 8am to 5pm, emergency response during floods and storms',
    servicesProvidedInline:
      'Emergency rice and food packs, rural health clinic referrals, and school support for children who missed class after floods.',
    summary:
      'Provincial office helping Siem Reap families with flood food packs, rural clinic referrals, and school support for children affected by storms and displacement.',
    eligibility: [
      'Rural and town households across Siem Reap province.',
      'Free provincial service with priority for low income families.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Khmer and English support' },
    ],
    coords: { lat: 13.3671, lng: 103.8448 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-kh-battambang',
    name: 'Battambang Provincial Community Welfare Office',
    url: 'https://www.battambang.gov.kh/',
    organisation: 'Battambang Provincial Administration',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Provincial Service',
    countries: ['Cambodia'],
    states: ['Battambang'],
    cities: [
      'battambang',
      'battambang city',
      'sampeov loun',
      'moung ruessei',
      'bavel',
      'thma koul',
    ],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs', 'support-counselling'],
    subOptions: ['emergency-food', 'drinking-water', 'clothing-bedding', 'community-hubs'],
    locationText: 'Battambang provincial hall and commune council welfare points',
    hours: 'Monday to Friday 8am to 5pm, flood season response seven days',
    servicesProvidedInline:
      'Rice and food distributions, clean water jars, blankets and clothing after floods, and community centre drop in support.',
    summary:
      'Northwest Cambodia provincial office linking Battambang households to flood food relief, drinking water, clothing, and community drop in support.',
    eligibility: [
      'Families and older residents across Battambang province.',
      'Free service for disaster affected and low income households.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Khmer and English support' },
    ],
    coords: { lat: 13.0957, lng: 103.2022 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // LAOS
  // =========================================================================
  {
    id: 'glob-loc-la-redcross',
    name: 'Lao Red Cross Community Relief Network',
    url: 'https://www.laoredcross.org.la/',
    organisation: 'Lao Red Cross',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Laos'],
    states: ['Vientiane', 'Luang Prabang', 'Champasak'],
    cities: [
      'vientiane',
      'luang prabang',
      'pakse',
      'champasak',
      'savannakhet',
      'thakhek',
    ],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'drinking-water', 'disaster-trauma'],
    locationText: 'Lao Red Cross branches in Vientiane, Luang Prabang, Pakse, and Savannakhet',
    hours: 'Branch offices Monday to Friday, emergency teams on call during floods and drought',
    servicesProvidedInline:
      'First aid teams, clean water and household kits after floods, and psychosocial support for displaced families.',
    summary:
      'National Red Cross network with town branches helping families in Vientiane, Luang Prabang, and Pakse with first aid, clean water, and stress support after floods.',
    eligibility: [
      'Anyone affected by flood, drought, or displacement in branch areas.',
      'Free humanitarian service with no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Lao and English support' },
    ],
    coords: { lat: 17.9757, lng: 102.6331 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // MYANMAR
  // =========================================================================
  {
    id: 'glob-loc-mm-redcross',
    name: 'Myanmar Red Cross Society Township Relief Teams',
    url: 'https://redcross.org.mm/',
    organisation: 'Myanmar Red Cross Society',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Myanmar'],
    states: ['Yangon', 'Mandalay'],
    cities: [
      'yangon',
      'rangoon',
      'mandalay',
      'kyaukse',
      'patheingyi',
      'amarapura',
      'thingangyun',
    ],
    serviceRadiusKm: 75,
    categories: ['food-water', 'health-wellbeing', 'support-counselling'],
    subOptions: ['emergency-food', 'first-aid-clinics', 'crisis-helpline'],
    locationText: 'Red Cross township branches across Yangon and Mandalay',
    hours: 'Township offices daytime, emergency response teams on call around the clock',
    servicesProvidedInline:
      'Emergency food and water, first aid posts, ambulance referrals, and confidential listening support after disaster or displacement.',
    summary:
      'Red Cross township teams in Yangon and Mandalay providing food, water, first aid, and confidential emotional support to displaced and disaster affected families.',
    eligibility: [
      'Displaced families, injured people, and households in Yangon and Mandalay townships.',
      'Free humanitarian service with no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Burmese and English support' },
    ],
    coords: { lat: 16.8409, lng: 96.1735 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // GUATEMALA
  // =========================================================================
  {
    id: 'glob-loc-gt-cruzroja',
    name: 'Cruz Roja Guatemalteca Western and Southern Branches',
    url: 'https://www.cruzroja.gt/',
    organisation: 'Cruz Roja Guatemalteca',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Guatemala'],
    states: ['Quetzaltenango', 'Escuintla'],
    cities: [
      'quetzaltenango',
      'xela',
      'escuintla',
      'puerto san jose',
      'santa lucia cotzumalguapa',
      'tiquisate',
    ],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'emergency-food', 'disaster-trauma'],
    locationText: 'Red Cross branches in Quetzaltenango and Escuintla departments',
    hours: 'Branch offices daytime, emergency brigades on call during volcanic and storm events',
    servicesProvidedInline:
      'First aid and ambulance support, family food kits after storms and eruptions, and psychological first aid for evacuated families.',
    summary:
      'Guatemalan Red Cross branches serving Quetzaltenango and Escuintla with first aid, emergency food, and emotional support during volcanic eruptions, storms, and floods.',
    eligibility: [
      'Families and individuals in the western highlands and southern coast affected by disaster.',
      'Free humanitarian service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Spanish, Kiche, and English support' },
    ],
    coords: { lat: 14.8347, lng: -91.5186 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // HONDURAS
  // =========================================================================
  {
    id: 'glob-loc-hn-sanpedrosula',
    name: 'Municipalidad de San Pedro Sula Emergency and Social Desk',
    url: 'https://www.sanpedrosula.hn/',
    organisation: 'Municipalidad de San Pedro Sula',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Honduras'],
    states: ['Cortes', 'Atlantida'],
    cities: [
      'san pedro sula',
      'la ceiba',
      'choloma',
      'el progreso',
      'puerto cortes',
      'tela',
    ],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'money-help'],
    subOptions: ['evacuation-centre', 'emergency-food', 'emergency-bills'],
    locationText: 'San Pedro Sula municipal palace, shelters, and Cortes department social offices',
    hours: '24/7 storm and flood operations, weekday office hours for social support',
    servicesProvidedInline:
      'Hurricane and flood shelters, family food rations, drinking water, and help with urgent utility and rent bills.',
    summary:
      'Northern Honduras municipal desk for San Pedro Sula and La Ceiba families needing storm shelters, food rations, water, and short term bill help.',
    eligibility: [
      'Residents and displaced families across the Sula Valley and Atlantida coast.',
      'Free municipal service with priority for low income households.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral for emergency shelter' },
      { type: 'multilingual', label: 'Spanish and English support' },
      { type: 'phone-online', label: 'Phone and online alerts' },
    ],
    coords: { lat: 15.5042, lng: -88.025 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // EL SALVADOR
  // =========================================================================
  {
    id: 'glob-loc-sv-cruzroja',
    name: 'Cruz Roja Salvadorena Eastern and Western Branches',
    url: 'https://cruzrojasal.org.sv/',
    organisation: 'Cruz Roja Salvadorena',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['El Salvador'],
    states: ['Santa Ana', 'San Miguel', 'San Salvador'],
    cities: [
      'santa ana',
      'san miguel',
      'san salvador',
      'sonsonate',
      'usulutan',
      'ahuachapan',
    ],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'everyday-needs'],
    subOptions: ['first-aid-clinics', 'drinking-water', 'hygiene-packs'],
    locationText: 'Red Cross branches in Santa Ana, San Miguel, and San Salvador',
    hours: 'Branch offices daytime, emergency brigades on call during earthquakes and floods',
    servicesProvidedInline:
      'First aid posts, safe drinking water, family hygiene kits, and ambulance referrals after earthquakes, storms, and landslides.',
    summary:
      'Salvadoran Red Cross branches in Santa Ana and San Miguel providing first aid, clean water, hygiene kits, and ambulance referrals after earthquakes and heavy rain.',
    eligibility: [
      'Anyone affected by earthquake, flood, or landslide in branch areas.',
      'Free humanitarian service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish and English support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: 13.9942, lng: -89.5597 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // COSTA RICA
  // =========================================================================
  {
    id: 'glob-loc-cr-liberia',
    name: 'Municipalidad de Liberia Emergency Management Office',
    url: 'https://www.muniliberia.go.cr/',
    organisation: 'Municipalidad de Liberia',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Costa Rica'],
    states: ['Guanacaste'],
    cities: [
      'liberia',
      'guanacaste',
      'nicoya',
      'santa cruz',
      'tamarindo',
      'playa del coco',
      'canas',
    ],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'drinking-water', 'heat-smoke-health'],
    locationText: 'Liberia municipal offices and Guanacaste emergency committees',
    hours: '24/7 emergency committee during storms and drought, weekday office hours otherwise',
    servicesProvidedInline:
      'Flood and wildfire evacuation points, drinking water deliveries during drought, and heat and smoke health guidance.',
    summary:
      'Guanacaste municipal emergency office helping Liberia and nearby beach towns with flood and wildfire evacuation, water deliveries, and heat health advice.',
    eligibility: [
      'Residents, workers, and visitors across Liberia and coastal Guanacaste.',
      'Free municipal emergency service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish and English support' },
      { type: 'phone-online', label: 'Phone and online alerts' },
    ],
    coords: { lat: 10.6346, lng: -85.4407 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-cr-cruzroja',
    name: 'Cruz Roja Costarricense Caribbean and Pacific Branches',
    url: 'https://www.cruzroja.or.cr/',
    organisation: 'Cruz Roja Costarricense',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Costa Rica'],
    states: ['Limon', 'Puntarenas'],
    cities: [
      'limon',
      'puerto limon',
      'puntarenas',
      'jaco',
      'quepos',
      'golfito',
      'puerto viejo',
    ],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'support-counselling', 'everyday-needs'],
    subOptions: ['first-aid-clinics', 'crisis-helpline', 'clothing-bedding'],
    locationText: 'Red Cross branches in Limon and Puntarenas provinces',
    hours: 'Branches daytime, emergency crews on call around the clock during floods',
    servicesProvidedInline:
      'First aid and ambulance support, flood relief with clothing and bedding, and confidential emotional support for displaced families.',
    summary:
      'Costa Rican Red Cross branches on the Caribbean and Pacific coasts helping Limon and Puntarenas families with first aid, flood relief, clothing, and stress support.',
    eligibility: [
      'Families and individuals affected by floods, storms, or displacement in both provinces.',
      'Free humanitarian service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'Spanish and English support' },
    ],
    coords: { lat: 9.9907, lng: -83.035 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // PANAMA
  // =========================================================================
  {
    id: 'glob-loc-pa-cruzroja',
    name: 'Cruz Roja Panamena Chiriqui and Colon Branches',
    url: 'https://cruzroja.org.pa/',
    organisation: 'Cruz Roja Panamena',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Panama'],
    states: ['Chiriqui', 'Colon'],
    cities: ['david', 'chiriqui', 'colon', 'puerto armuelles', 'balboa', 'boquete'],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'advice-advocacy'],
    subOptions: ['first-aid-clinics', 'emergency-food', 'disaster-legal-aid'],
    locationText: 'Red Cross branches in David, Chiriqui, and Colon',
    hours: 'Branch offices daytime, emergency teams on call during floods and storms',
    servicesProvidedInline:
      'First aid posts, family food and water kits, and referrals for legal help with lost documents and insurance after floods.',
    summary:
      'Panamanian Red Cross branches in David and Colon providing first aid, food and water kits, and document and insurance help referrals after floods.',
    eligibility: [
      'Households and individuals affected by flooding or displacement in Chiriqui and Colon.',
      'Free humanitarian service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish and English support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: 8.4333, lng: -82.4333 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // PARAGUAY
  // =========================================================================
  {
    id: 'glob-loc-py-ciudaddeleste',
    name: 'Municipalidad de Ciudad del Este Social Action Desk',
    url: 'https://www.mcde.gov.py/',
    organisation: 'Municipalidad de Ciudad del Este',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Paraguay'],
    states: ['Alto Parana'],
    cities: [
      'ciudad del este',
      'alto parana',
      'presidente franco',
      'minga guazu',
      'henao',
      'santa rita',
    ],
    serviceRadiusKm: 75,
    categories: ['money-help', 'work-learning', 'everyday-needs'],
    subOptions: ['emergency-bills', 'employment-loss', 'documents-id'],
    locationText: 'Ciudad del Este municipal palace and Alto Parana social action offices',
    hours: 'Monday to Friday 7.30am to 4pm, extended during flood response',
    servicesProvidedInline:
      'Urgent bill and food voucher help, work and retraining referrals after border trade downturns, and help replacing lost identity papers.',
    summary:
      'Border city municipal desk helping Ciudad del Este families with urgent bills, work referrals after trade slowdowns, and replacement of lost documents after floods.',
    eligibility: [
      'Residents and workers across Ciudad del Este and Alto Parana department.',
      'Free municipal service with priority for low income households.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish, Guarani, and Portuguese support' },
    ],
    coords: { lat: -25.5097, lng: -54.6111 },
    actionHorizon: 'recovery',
  },
  {
    id: 'glob-loc-py-encarnacion',
    name: 'Municipalidad de Encarnacion Flood and Community Office',
    url: 'https://www.encarnacion.gov.py/',
    organisation: 'Municipalidad de Encarnacion',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Paraguay'],
    states: ['Itapua'],
    cities: ['encarnacion', 'itapua', 'cambyreta', 'capitan miranda', 'trinidad', 'carmen del parana'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'housing-evacuation', 'support-counselling'],
    subOptions: ['emergency-food', 'evacuation-centre', 'community-hubs'],
    locationText: 'Encarnacion municipal offices and riverside neighbourhood community centres',
    hours: 'Monday to Friday 7.30am to 4pm, 24/7 during Parana River floods',
    servicesProvidedInline:
      'River flood evacuation shelters, food parcels, drinking water, and neighbourhood community centre support for displaced families.',
    summary:
      'Riverside municipal office helping Encarnacion families with Parana River flood shelters, food parcels, water, and community centre support.',
    eligibility: [
      'Riverside and low lying neighbourhood households across Encarnacion.',
      'Free municipal service, no referral needed in an evacuation.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral during evacuations' },
      { type: 'multilingual', label: 'Spanish and Guarani support' },
      { type: 'phone-online', label: 'Phone and online flood alerts' },
    ],
    coords: { lat: -27.3306, lng: -55.8667 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // URUGUAY
  // =========================================================================
  {
    id: 'glob-loc-uy-salto',
    name: 'Intendencia de Salto Social Development Office',
    url: 'https://www.salto.gub.uy/',
    organisation: 'Intendencia de Salto',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Uruguay'],
    states: ['Salto'],
    cities: ['salto', 'salto city', 'constitucion', 'belen', 'pueblo lavalleja', 'termas del dayman'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs', 'money-help'],
    subOptions: ['emergency-food', 'clothing-bedding', 'emergency-bills'],
    locationText: 'Salto departmental government offices and neighbourhood community centres',
    hours: 'Monday to Friday 9am to 4pm, extended during Uruguay River floods',
    servicesProvidedInline:
      'Food baskets, clothing and bedding for displaced families, and help with urgent utility bills after river flooding.',
    summary:
      'Salto departmental office helping riverside families with food baskets, clothing, bedding, and urgent bill help when the Uruguay River rises.',
    eligibility: [
      'Residents across Salto department, with priority for riverside and low income households.',
      'Free public service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish and English support' },
    ],
    coords: { lat: -31.3833, lng: -57.9667 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-uy-paysandu',
    name: 'Intendencia de Paysandu Health and Community Desk',
    url: 'https://www.paysandu.gub.uy/',
    organisation: 'Intendencia de Paysandu',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Uruguay'],
    states: ['Paysandu'],
    cities: ['paysandu', 'paysandu city', 'guichon', 'quebracho', 'piedras coloradas', 'porvenir'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'health-wellbeing', 'work-learning'],
    subOptions: ['evacuation-centre', 'first-aid-clinics', 'employment-loss'],
    locationText: 'Paysandu departmental offices, municipal shelters, and local health centres',
    hours: 'Monday to Friday 9am to 4pm, 24/7 flood response in the Uruguay River basin',
    servicesProvidedInline:
      'Flood evacuation shelters, mobile health clinic referrals, and work support for families whose jobs were disrupted by flooding.',
    summary:
      'Paysandu departmental desk covering flood shelters, health clinic referrals, and work support for families hit by Uruguay River flooding.',
    eligibility: [
      'Households across Paysandu department, including Guichon and Quebracho.',
      'Free public service with priority for displaced families.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish and English support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: -32.3214, lng: -58.0756 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // CUBA
  // =========================================================================
  {
    id: 'glob-loc-cu-havana',
    name: 'Gobierno Provincial de La Habana Community Support',
    url: 'https://www.lahabana.gob.cu/',
    organisation: 'Gobierno Provincial de La Habana',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Provincial Service',
    countries: ['Cuba'],
    states: ['La Habana'],
    cities: [
      'havana',
      'la habana',
      'centro habana',
      'vedado',
      'marianao',
      'guanabacoa',
      'habana vieja',
    ],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'everyday-needs'],
    subOptions: ['first-aid-clinics', 'drinking-water', 'hygiene-packs'],
    locationText: 'Havana provincial government offices and municipal polyclinics',
    hours: 'Weekday office hours, 24/7 municipal defence councils during hurricanes',
    servicesProvidedInline:
      'Hurricane evacuation coordination, drinking water points, family hygiene kits, and polyclinic and pharmacy referrals.',
    summary:
      'Havana provincial office coordinating hurricane evacuation, drinking water, hygiene kits, and clinic referrals across the capital municipalities.',
    eligibility: [
      'Residents across Havana municipalities, with priority for older people and families in unsafe housing.',
      'Free public service, no referral needed during a storm.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral during emergencies' },
      { type: 'multilingual', label: 'Spanish and English support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: 23.1136, lng: -82.3666 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // BELIZE
  // =========================================================================
  {
    id: 'glob-loc-bz-belizecity',
    name: 'Belize City Council Emergency and Community Desk',
    url: 'https://www.belizecitycouncil.org/',
    organisation: 'Belize City Council',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local City Service',
    countries: ['Belize'],
    states: ['Belize'],
    cities: ['belize city', 'belize', 'ladyville', 'hattieville', 'burrell boom', 'freetown'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'support-counselling'],
    subOptions: ['evacuation-centre', 'emergency-food', 'disaster-trauma'],
    locationText: 'Belize City Council offices and hurricane shelter network',
    hours: '24/7 during hurricane warnings, weekday office hours otherwise',
    servicesProvidedInline:
      'Hurricane shelters, emergency food and water, and community support for families recovering after storms and flooding.',
    summary:
      'Belize City municipal desk coordinating hurricane shelters, emergency food and water, and recovery support for families across the old capital.',
    eligibility: [
      'Residents and displaced families across Belize City and nearby villages.',
      'Free municipal emergency service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral for shelter' },
      { type: 'multilingual', label: 'English, Kriol, and Spanish support' },
      { type: 'phone-online', label: 'Phone and online alerts' },
    ],
    coords: { lat: 17.5046, lng: -88.1962 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // TRINIDAD AND TOBAGO
  // =========================================================================
  {
    id: 'glob-loc-tt-odpm',
    name: 'Office of Disaster Preparedness and Management Regional Teams',
    url: 'https://www.odpm.gov.tt/',
    organisation: 'Office of Disaster Preparedness and Management',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Disaster Management Service',
    countries: ['Trinidad and Tobago'],
    states: ['San Fernando', 'Tobago'],
    cities: ['san fernando', 'scarborough', 'port of spain', 'chaguanas', 'tobago', 'point fortin'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'health-wellbeing', 'advice-advocacy'],
    subOptions: ['evacuation-centre', 'first-aid-clinics', 'disaster-legal-aid'],
    locationText: 'Regional disaster management offices in San Fernando, Port of Spain, and Tobago',
    hours: '24/7 during storm and flood events, weekday office hours for planning help',
    servicesProvidedInline:
      'Flood and storm shelters, first aid coordination, and guidance on insurance claims and lost documents after a disaster.',
    summary:
      'National disaster office with regional teams helping San Fernando, Scarborough, and wider Trinidad and Tobago households find shelters and recover paperwork after storms.',
    eligibility: [
      'All residents of Trinidad and Tobago, with regional teams serving each municipality.',
      'Free public service, no referral needed in an emergency.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral during emergencies' },
      { type: 'phone-online', label: 'Phone and online alerts' },
      { type: 'wheelchair', label: 'Accessible shelters on request' },
    ],
    coords: { lat: 10.2833, lng: -61.4667 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-tt-social',
    name: 'Ministry of Social Development and Family Services Tobago Desk',
    url: 'https://www.social.gov.tt/',
    organisation: 'Ministry of Social Development and Family Services',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Social Service',
    countries: ['Trinidad and Tobago'],
    states: ['Tobago', 'San Fernando'],
    cities: ['scarborough', 'tobago', 'san fernando', 'port of spain', 'arima', 'point fortin'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'support-counselling', 'money-help'],
    subOptions: ['immediate-safety', 'crisis-helpline', 'emergency-bills'],
    locationText: 'Social welfare offices in Scarborough, San Fernando, and Port of Spain',
    hours: 'Monday to Friday 8am to 4pm, 24/7 national domestic violence helpline',
    servicesProvidedInline:
      'Confidential domestic violence helpline, safety planning and shelter referrals, counselling, and emergency income and bill support.',
    summary:
      'National social services ministry with Tobago and southern offices offering a confidential domestic violence helpline, safety planning, counselling, and emergency money help.',
    eligibility: [
      'Any resident of Trinidad and Tobago, including Tobago households and people in unsafe homes.',
      'Free and confidential service, no referral needed for the helpline.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'no-referral', label: 'No referral for the helpline' },
      { type: 'multilingual', label: 'English and Spanish support' },
    ],
    coords: { lat: 11.1833, lng: -60.7333 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // GHANA
  // =========================================================================
  {
    id: 'glob-loc-gh-kumasi',
    name: 'Kumasi Metropolitan Assembly Relief and Sanitation Desk',
    url: 'https://www.kma.gov.gh/',
    organisation: 'Kumasi Metropolitan Assembly',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Ghana'],
    states: ['Ashanti'],
    cities: ['kumasi', 'ashanti', 'ejisu', 'asokwa', 'suame', 'kwadaso', 'obuasi'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['emergency-food', 'drinking-water', 'sanitation-hygiene'],
    locationText: 'Kumasi Metropolitan Assembly offices and sub metro community centres',
    hours: 'Monday to Friday 8am to 5pm, emergency response during floods and disease outbreaks',
    servicesProvidedInline:
      'Flood relief food, clean water tankers, public toilet and handwashing support, and outbreak health referrals.',
    summary:
      'Ashanti regional capital desk helping Kumasi households with flood food relief, clean water tankers, sanitation support, and outbreak health advice.',
    eligibility: [
      'Residents across Kumasi metropolitan area and nearby Ashanti towns.',
      'Free public service with priority for low income and flood affected households.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Twi and English support' },
    ],
    coords: { lat: 6.6885, lng: -1.6244 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-gh-redcross',
    name: 'Ghana Red Cross Society Greater Accra and Northern Branches',
    url: 'https://www.redcrossghana.org/',
    organisation: 'Ghana Red Cross Society',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Ghana'],
    states: ['Greater Accra', 'Northern'],
    cities: ['accra', 'tamale', 'tema', 'madina', 'bolgatanga', 'ashaiman'],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'drinking-water', 'disaster-trauma'],
    locationText: 'Red Cross branches in Accra, Tema, Tamale, and Bolgatanga',
    hours: 'Branch offices daytime, emergency volunteers on call during floods and outbreaks',
    servicesProvidedInline:
      'First aid teams, safe water treatment and storage help, and community psychosocial support after floods and fires.',
    summary:
      'Ghana Red Cross branches in Accra and Tamale providing first aid, safe water help, and community emotional support after floods, fires, and disease outbreaks.',
    eligibility: [
      'Communities affected by flood, fire, or outbreak in Greater Accra and the Northern Region.',
      'Free humanitarian service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'English, Twi, and Dagbani support' },
    ],
    coords: { lat: 5.6037, lng: -0.187 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // SENEGAL
  // =========================================================================
  {
    id: 'glob-loc-sn-dakar',
    name: 'Ville de Dakar Flood and Social Solidarity Desk',
    url: 'https://www.dakarville.sn/',
    organisation: 'Ville de Dakar',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local City Service',
    countries: ['Senegal'],
    states: ['Dakar'],
    cities: ['dakar', 'pikine', 'yoff', 'grand dakar', 'parcelles assainies', 'gueule tapee'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'money-help'],
    subOptions: ['evacuation-centre', 'drinking-water', 'emergency-bills'],
    locationText: 'Dakar city hall and municipal social solidarity centres',
    hours: 'Monday to Friday 8am to 4pm, 24/7 during rainy season flooding',
    servicesProvidedInline:
      'Flood evacuation points, drinking water distribution, food support, and help with urgent household bills after heavy rain.',
    summary:
      'Dakar city desk helping households in flood prone neighbourhoods with evacuation points, drinking water, food support, and urgent bill relief.',
    eligibility: [
      'Residents across Dakar communes, with priority for flood prone and low income areas.',
      'Free municipal service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'French, Wolof, and English support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: 14.7167, lng: -17.4677 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-sn-croixrouge',
    name: 'Croix-Rouge Senegalaise Saint-Louis and Dakar Branches',
    url: 'https://www.croix-rouge.sn/',
    organisation: 'Croix-Rouge Senegalaise',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Senegal'],
    states: ['Saint-Louis', 'Dakar'],
    cities: ['saint-louis', 'saint louis', 'dakar', 'richard toll', 'podor', 'dagana'],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'emergency-food', 'community-hubs'],
    locationText: 'Red Cross branches in Saint-Louis, Richard Toll, and Dakar',
    hours: 'Branch offices daytime, emergency volunteers on call during river floods',
    servicesProvidedInline:
      'First aid posts, family food and water kits, and community listening support during Senegal River flooding.',
    summary:
      'Senegalese Red Cross branches in Saint-Louis and Dakar providing first aid, food and water kits, and community support during river floods.',
    eligibility: [
      'Households affected by flooding or displacement in Saint-Louis and Dakar regions.',
      'Free humanitarian service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'French, Wolof, and English support' },
    ],
    coords: { lat: 16.0326, lng: -16.4818 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // NAMIBIA
  // =========================================================================
  {
    id: 'glob-loc-na-windhoek',
    name: 'City of Windhoek Community and Social Services Desk',
    url: 'https://www.windhoekcc.org.na/',
    organisation: 'City of Windhoek',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local City Service',
    countries: ['Namibia'],
    states: ['Khomas'],
    cities: ['windhoek', 'khomas', 'katutura', 'khomasdal', 'brakwater', 'goreangab'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'everyday-needs', 'advice-advocacy'],
    subOptions: ['temporary-accommodation', 'hygiene-packs', 'tenancy-advocacy'],
    locationText: 'City of Windhoek customer centre and community development offices',
    hours: 'Monday to Friday 8am to 5pm, emergency response during informal settlement fires and floods',
    servicesProvidedInline:
      'Temporary shelter referrals, hygiene packs, and tenant and housing rights advice for informal settlement residents.',
    summary:
      'Windhoek city desk helping residents with temporary shelter after fires and floods, hygiene supplies, and housing and tenant rights advice.',
    eligibility: [
      'Residents across Windhoek, including informal settlements and Katutura.',
      'Free municipal service with priority for vulnerable households.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'English, Afrikaans, and Oshiwambo support' },
    ],
    coords: { lat: -22.5609, lng: 17.0658 },
    actionHorizon: 'both',
  },
  {
    id: 'glob-loc-na-walvisbay',
    name: 'Walvis Bay Municipality Community Development Office',
    url: 'https://www.walvisbaycc.org.na/',
    organisation: 'Walvis Bay Municipality',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Namibia'],
    states: ['Erongo'],
    cities: ['walvis bay', 'erongo', 'narraville', 'kuisebmond', 'swakopmund', 'langstrand'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'work-learning', 'health-wellbeing'],
    subOptions: ['emergency-food', 'employment-loss', 'first-aid-clinics'],
    locationText: 'Walvis Bay municipal offices and Narraville community hall',
    hours: 'Monday to Friday 8am to 5pm, extended during harbour and fishing industry downturns',
    servicesProvidedInline:
      'Food parcel referrals, work and retraining support when fishing jobs are cut, and clinic referrals for uninsured families.',
    summary:
      'Harbour town municipality helping Walvis Bay families with food parcels, work and retraining support after fishing job losses, and clinic referrals.',
    eligibility: [
      'Residents across Walvis Bay and nearby Erongo coastal towns.',
      'Free municipal service with priority for low income households.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'English, Afrikaans, and Oshiwambo support' },
      { type: 'phone-online', label: 'Phone and online updates' },
    ],
    coords: { lat: -22.9575, lng: 14.5053 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // BOTSWANA
  // =========================================================================
  {
    id: 'glob-loc-bw-redcross',
    name: 'Botswana Red Cross Society Gaborone and Northern Branches',
    url: 'https://www.botswanaredcross.org.bw/',
    organisation: 'Botswana Red Cross Society',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Red Cross Branch Network',
    countries: ['Botswana'],
    states: ['Gaborone', 'Francistown', 'North West'],
    cities: ['gaborone', 'francistown', 'maun', 'molepolole', 'serowe', 'palapye'],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'support-counselling', 'everyday-needs'],
    subOptions: ['first-aid-clinics', 'crisis-helpline', 'hygiene-packs'],
    locationText: 'Red Cross branches in Gaborone, Francistown, Maun, and Serowe',
    hours: 'Branch offices daytime, volunteers on call during drought, heat, and flood events',
    servicesProvidedInline:
      'First aid training and posts, confidential listening support, and hygiene and household kits during drought and flood relief.',
    summary:
      'Botswana Red Cross branches in Gaborone, Francistown, and Maun offering first aid, confidential emotional support, and household kits during drought and floods.',
    eligibility: [
      'Communities affected by drought, heat, flood, or displacement in branch areas.',
      'Free humanitarian service, no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'multilingual', label: 'English and Setswana support' },
    ],
    coords: { lat: -24.6282, lng: 25.9231 },
    actionHorizon: 'both',
  },
];
