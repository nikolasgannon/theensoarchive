import type { ReliefService } from '../../types';

/**
 * Verified local and regional relief services across MENA (Morocco, Egypt, Jordan, Lebanon)
 * and Southern Europe (Spain, Greece, Portugal, Italy).
 * Every entry uses a live-verified HTTPS URL and targets specific cities and regions.
 */
export const LOCAL_MENA_EUROPE_SERVICES: ReliefService[] = [
  // =========================================================================
  // MOROCCO (Marrakech, Casablanca, Agadir)
  // =========================================================================
  {
    id: 'menaeu-loc-ma-marrakech',
    name: 'Ville de Marrakech Municipal Relief & Community Support',
    url: 'https://www.ville-marrakech.ma/',
    organisation: 'Commune de Marrakech',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Morocco'],
    states: ['Marrakech-Safi'],
    cities: ['marrakech', 'gueliz', 'medina', 'menara', 'sidi youssef ben ali'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'drinking-water', 'home-repairs', 'showers-laundry'],
    locationText: 'Avenue Mohammed V, Marrakech 40000, Morocco',
    hours: 'Monday to Friday 8:30am to 4:30pm, emergency municipal coordination active during severe weather',
    servicesProvidedInline:
      'Local shelter coordination, clean water distribution, heatwave cooling spaces, and neighbourhood recovery referrals across Marrakech.',
    summary:
      'Municipal portal and local service network for Marrakech residents needing emergency shelter updates, water access, and post-storm repairs.',
    eligibility: [
      'Open to all residents and displaced families in Marrakech and surrounding districts.',
      'Free public municipal service with no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Arabic and French support' },
    ],
    coords: { lat: 31.6295, lng: -7.9811 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-ma-casablanca-foodbank',
    name: 'Banque Alimentaire Maroc (Casablanca)',
    url: 'https://www.banquealimentaire.ma/',
    organisation: 'Banque Alimentaire Maroc',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Relief Service',
    countries: ['Morocco'],
    states: ['Casablanca-Settat'],
    cities: ['casablanca', 'mohammedia', 'dar bouazza', 'ain diab', 'maarif'],
    categories: ['food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['emergency-food', 'infant-nutrition', 'hygiene-packs', 'volunteer-recovery'],
    locationText: 'Casablanca metropolitan distribution hubs, Morocco',
    hours: 'Monday to Friday 9:00am to 5:00pm',
    servicesProvidedInline:
      'Emergency food parcels, staple groceries, infant nutrition items, and community partner meal distribution across Casablanca.',
    summary:
      'Casablanca food bank supplying emergency groceries and family nutrition packs through local community centres during floods, heatwaves, and economic hardship.',
    eligibility: [
      'Households and individuals experiencing food insecurity in Casablanca-Settat.',
      'Distribution coordinated directly and through local partner associations.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food relief' },
      { type: 'no-referral', label: 'Community walk-in access' },
      { type: 'multilingual', label: 'Arabic and French support' },
    ],
    coords: { lat: 33.5731, lng: -7.5898 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-ma-agadir',
    name: 'Commune d’Agadir Local Emergency & Welfare Hub',
    url: 'https://www.agadir.ma/',
    organisation: 'Commune d’Agadir',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Morocco'],
    states: ['Souss-Massa'],
    cities: ['agadir', 'inezgane', 'ait melloul', 'anzarane', 'talborjt'],
    categories: ['housing-evacuation', 'health-wellbeing', 'support-counselling'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'community-hubs'],
    locationText: 'Hôtel de Ville, Avenue Hassan II, Agadir 80000, Morocco',
    hours: 'Monday to Friday 8:30am to 4:30pm',
    servicesProvidedInline:
      'Municipal civil protection updates, temporary shelter referrals, heatwave health guidance, and neighbourhood support in Agadir.',
    summary:
      'Local city administration supporting Agadir and Souss-Massa neighbourhoods during coastal storms, flash flooding, and extreme heat.',
    eligibility: [
      'Residents and visitors in Agadir and neighbouring Souss-Massa towns.',
      'Free municipal service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair accessible' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 30.4278, lng: -9.5981 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // EGYPT (Cairo, Alexandria, Aswan)
  // =========================================================================
  {
    id: 'menaeu-loc-eg-cairo-gov',
    name: 'Cairo Governorate Emergency & Civil Defence Portal',
    url: 'https://www.cairo.gov.eg/',
    organisation: 'Cairo Governorate',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Egypt'],
    states: ['Cairo'],
    cities: ['cairo', 'giza', 'helwan', 'maadi', 'shubra', 'nasr city', 'zamalek'],
    categories: ['housing-evacuation', 'health-wellbeing', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'home-repairs', 'documents-id'],
    locationText: 'Abdeen Square, Downtown Cairo, Egypt',
    hours: '24/7 governorate operations room, public offices Sunday to Thursday 8:00am to 3:00pm',
    servicesProvidedInline:
      'District emergency alerts, temporary shelter coordination, heatwave health advisories, and civic document replacement in Greater Cairo.',
    summary:
      'Official Cairo Governorate service coordinating local district response, emergency shelter, and public health alerts across Greater Cairo.',
    eligibility: [
      'Open to all residents and families across Cairo districts.',
      'Free public government service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Online and hotline access' },
    ],
    coords: { lat: 30.0444, lng: 31.2357 },
    actionHorizon: 'immediate',
  },
  {
    id: 'menaeu-loc-eg-cairo-cewla',
    name: 'Center for Egyptian Women’s Legal Assistance (CEWLA)',
    url: 'https://www.cewla.org/',
    organisation: 'CEWLA',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Legal & Safety Service',
    countries: ['Egypt'],
    states: ['Cairo'],
    cities: ['cairo', 'giza', 'bulaq el dakrour', 'imbaba'],
    categories: ['domestic-violence', 'advice-advocacy', 'support-counselling'],
    subOptions: ['immediate-safety', 'legal-protection', 'disaster-legal-aid', 'crisis-helpline'],
    locationText: 'Bulaq El Dakrour and Greater Cairo community offices, Egypt',
    hours: 'Sunday to Thursday 9:00am to 5:00pm',
    servicesProvidedInline:
      'Free legal representation, domestic violence support, family law advocacy, and confidential counselling for women in Cairo.',
    summary:
      'Cairo-based legal and support centre providing free confidential advice, protection orders, and social assistance for women facing violence or housing disputes.',
    eligibility: [
      'Women and families across Greater Cairo seeking legal or family violence support.',
      'Free confidential service with no referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'confidential', label: 'Confidential support' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 30.0561, lng: 31.2089 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-eg-resala-alex-aswan',
    name: 'Resala Charity Relief (Alexandria, Aswan & Cairo)',
    url: 'https://resala.org/',
    organisation: 'Resala Charity Organization',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Community Relief Service',
    countries: ['Egypt'],
    states: ['Alexandria', 'Aswan', 'Cairo'],
    cities: ['alexandria', 'aswan', 'cairo', 'smouha', 'sidi gaber', 'kom ombo'],
    categories: ['food-water', 'everyday-needs', 'money-help', 'work-learning'],
    subOptions: ['emergency-food', 'clothing-bedding', 'emergency-bills', 'volunteer-recovery'],
    locationText: 'Branch hubs in Alexandria, Aswan, and Cairo, Egypt',
    hours: 'Daily 9:00am to 9:00pm',
    servicesProvidedInline:
      'Free hot meals, food boxes, blankets, medical aid referrals, and volunteer community relief across Alexandria and Aswan.',
    summary:
      'Volunteer-run Egyptian charity operating local hubs in Alexandria, Aswan, and Cairo for emergency food, clothing, and household relief.',
    eligibility: [
      'Open to low-income households, elderly residents, and families hit by storms or heatwaves.',
      'No referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Hotline and branch walk-in' },
    ],
    coords: { lat: 31.2001, lng: 29.9187 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // JORDAN (Amman, Irbid, Aqaba)
  // =========================================================================
  {
    id: 'menaeu-loc-jo-amman-municipality',
    name: 'Greater Amman Municipality Emergency & Civic Services',
    url: 'https://www.ammancity.gov.jo/',
    organisation: 'Greater Amman Municipality',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Jordan'],
    states: ['Amman'],
    cities: ['amman', 'abdali', 'sweileh', 'marka', 'wadi al seer'],
    categories: ['housing-evacuation', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'home-repairs', 'heat-smoke-health'],
    locationText: 'Ras Al Ain, Amman 11118, Jordan',
    hours: '24/7 municipal emergency room, civic desks Sunday to Thursday 8:00am to 3:00pm',
    servicesProvidedInline:
      'Flash flood drainage response, winter storm shelter updates, heatwave cooling spaces, and municipal clean-up across Amman.',
    summary:
      'City of Amman emergency and civic operations supporting neighbourhoods during winter storms, flash floods, and summer heatwaves.',
    eligibility: [
      'All residents and neighbourhoods within Greater Amman.',
      'Free municipal service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Online and 24/7 phone line' },
    ],
    coords: { lat: 31.9454, lng: 35.9284 },
    actionHorizon: 'immediate',
  },
  {
    id: 'menaeu-loc-jo-tua-food',
    name: 'Tkiyet Um Ali Food Relief (Amman, Irbid & Aqaba)',
    url: 'https://www.tua.jo/',
    organisation: 'Tkiyet Um Ali',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Relief Service',
    countries: ['Jordan'],
    states: ['Amman', 'Irbid', 'Aqaba'],
    cities: ['amman', 'irbid', 'aqaba', 'zarqa', 'mafraq'],
    categories: ['food-water', 'everyday-needs', 'money-help'],
    subOptions: ['emergency-food', 'infant-nutrition', 'emergency-bills'],
    locationText: 'Al Mahatta, Amman and regional distribution centres in Irbid and Aqaba, Jordan',
    hours: 'Sunday to Thursday 8:30am to 4:00pm, daily hot meal service',
    servicesProvidedInline:
      'Daily hot meals, monthly family food parcels, and seasonal winter and Ramadan food support across Amman, Irbid, and Aqaba.',
    summary:
      'Established Jordanian food relief organisation delivering hot meals and monthly food parcels to vulnerable households in Amman, Irbid, and Aqaba.',
    eligibility: [
      'Families and individuals facing severe food insecurity across Jordan.',
      'Walk-in hot meals available daily in Amman.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'no-referral', label: 'Walk-in meal access' },
      { type: 'multilingual', label: 'Arabic and English support' },
    ],
    coords: { lat: 31.9632, lng: 35.9304 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-jo-ardd-legal',
    name: 'ARDD Legal Aid & Community Support (Irbid, Amman & Aqaba)',
    url: 'https://ardd-jo.org/',
    organisation: 'Arab Renaissance for Democracy and Development',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Legal & Community Service',
    countries: ['Jordan'],
    states: ['Irbid', 'Amman', 'Aqaba'],
    cities: ['irbid', 'amman', 'aqaba', 'ramtha', 'mafraq'],
    categories: ['advice-advocacy', 'domestic-violence', 'work-learning'],
    subOptions: ['disaster-legal-aid', 'tenancy-advocacy', 'legal-protection', 'employment-loss'],
    locationText: 'Community legal clinics in Irbid, Amman, and Aqaba, Jordan',
    hours: 'Sunday to Thursday 9:00am to 5:00pm',
    servicesProvidedInline:
      'Free legal counselling, tenancy and civil documentation help, gender-based violence legal protection, and livelihood support.',
    summary:
      'Jordanian legal aid and community empowerment group helping residents and refugees in Irbid, Amman, and Aqaba resolve housing, ID, and safety issues.',
    eligibility: [
      'Vulnerable Jordanian residents and refugees in Irbid, Amman, Aqaba, and nearby towns.',
      'Free legal clinic with confidential intake.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free legal aid' },
      { type: 'confidential', label: 'Confidential service' },
      { type: 'multilingual', label: 'Arabic and English support' },
    ],
    coords: { lat: 32.5568, lng: 35.8469 },
    actionHorizon: 'recovery',
  },

  // =========================================================================
  // LEBANON (Beirut, Tripoli, Sidon)
  // =========================================================================
  {
    id: 'menaeu-loc-lb-foodbank',
    name: 'Lebanese Food Bank (Beirut, Tripoli & Sidon)',
    url: 'https://lebanesefoodbank.org/',
    organisation: 'Lebanese Food Bank',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Relief Service',
    countries: ['Lebanon'],
    states: ['Beirut', 'North Governorate', 'South Governorate'],
    cities: ['beirut', 'tripoli', 'sidon', 'saida', 'jounieh', 'achrafieh'],
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition', 'hygiene-packs'],
    locationText: 'Beirut distribution base serving Beirut, Tripoli, and Sidon, Lebanon',
    hours: 'Monday to Friday 8:30am to 4:30pm',
    servicesProvidedInline:
      'Emergency food boxes, hot meals, clean drinking water, and basic household supplies distributed with local neighbourhood kitchens.',
    summary:
      'Non-profit food relief network supplying emergency groceries and cooked meals to households and shelters across Beirut, Tripoli, and Sidon.',
    eligibility: [
      'Displaced families, older adults, and households facing acute food shortages.',
      'No referral required through partner community kitchens.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food relief' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Arabic, French, and English' },
    ],
    coords: { lat: 33.8938, lng: 35.5018 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-lb-abaad-safehouses',
    name: 'ABAAD Safe Shelters & Women’s Support (Beirut, Tripoli & Sidon)',
    url: 'https://www.abaadmena.org/',
    organisation: 'ABAAD Resource Center for Gender Equality',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Safe Shelter & Crisis Service',
    countries: ['Lebanon'],
    states: ['Beirut', 'North Governorate', 'South Governorate'],
    cities: ['beirut', 'tripoli', 'sidon', 'saida', 'zahle', 'tyre'],
    categories: ['domestic-violence', 'housing-evacuation', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'crisis-helpline', 'legal-protection'],
    locationText: 'Safe women’s centres in Beirut, Tripoli, and Sidon, Lebanon',
    hours: '24/7 confidential helpline and emergency safe shelter intake',
    servicesProvidedInline:
      '24/7 confidential crisis line, safe emergency shelters for women and children, trauma counselling, and legal protection referrals.',
    summary:
      'Trusted Lebanese organisation running safe houses and 24/7 crisis support for women and girls experiencing violence or displacement in Beirut, Tripoli, and Sidon.',
    eligibility: [
      'Women, girls, and children at risk of domestic or gender-based violence in Lebanon.',
      'Free and strictly confidential.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'confidential', label: 'Strictly confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 crisis helpline' },
    ],
    coords: { lat: 33.8886, lng: 35.4955 },
    actionHorizon: 'immediate',
  },
  {
    id: 'menaeu-loc-lb-amel-clinics',
    name: 'Amel Association Community Health & Relief (Sidon, Beirut & Tripoli)',
    url: 'https://amel.org/',
    organisation: 'Amel Association International',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Health & Community Service',
    countries: ['Lebanon'],
    states: ['South Governorate', 'Beirut', 'North Governorate'],
    cities: ['sidon', 'saida', 'beirut', 'tripoli', 'tyre', 'chiah'],
    categories: ['health-wellbeing', 'work-learning', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'emergency-prescriptions', 'school-learning', 'disaster-trauma'],
    locationText: 'Primary health and community centres across Beirut, Sidon, and northern Lebanon',
    hours: 'Monday to Saturday 8:00am to 4:00pm',
    servicesProvidedInline:
      'Low-cost and free primary healthcare clinics, essential medicine, mobile medical units, child education support, and psychosocial care.',
    summary:
      'Lebanese humanitarian NGO operating local clinics and community centres in Beirut, Sidon, and regional towns for healthcare, medicine, and family support.',
    eligibility: [
      'Open to all residents, displaced people, and refugees regardless of background.',
      'Walk-in clinic access available.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free and subsidised clinics' },
      { type: 'wheelchair', label: 'Accessible ground-floor clinics' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Arabic, French, and English' },
    ],
    coords: { lat: 33.5606, lng: 35.3758 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // SPAIN (Valencia, Seville, Barcelona, Madrid)
  // =========================================================================
  {
    id: 'menaeu-loc-es-valencia-city',
    name: 'Ajuntament de València Flood & Emergency Social Support',
    url: 'https://www.valencia.es/',
    organisation: 'Ajuntament de València',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Spain'],
    states: ['Valencian Community'],
    cities: ['valencia', 'paiporta', 'catarroja', 'torrent', 'castellar-oliveral'],
    categories: ['housing-evacuation', 'money-help', 'everyday-needs', 'food-water'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'home-repairs', 'emergency-food'],
    locationText: 'Plaça de l’Ajuntament 1, 46002 València, Spain',
    hours: 'Monday to Friday 8:30am to 2:00pm, 24/7 municipal emergency coordination',
    servicesProvidedInline:
      'Municipal flood recovery centres, emergency housing referrals, local disaster grant applications, and clean-up coordination in Valencia.',
    summary:
      'City of Valencia municipal hub connecting storm and flood-affected households with emergency beds, financial aid, and neighbourhood recovery teams.',
    eligibility: [
      'Residents and affected households across Valencia and nearby districts.',
      'Free municipal public service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish and Valencian' },
    ],
    coords: { lat: 39.4699, lng: -0.3763 },
    phone: '010',
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-es-barcelona-sindicat',
    name: 'Sindicat de Llogateres i Llogaters (Barcelona)',
    url: 'https://sindicatdellogateres.org/',
    organisation: 'Sindicat de Llogateres',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Tenant Advocacy Service',
    countries: ['Spain'],
    states: ['Catalonia'],
    cities: ['barcelona', 'hospitalet de llobregat', 'badalona', 'sabadell', 'terrassa'],
    categories: ['advice-advocacy', 'housing-evacuation', 'money-help'],
    subOptions: ['tenancy-advocacy', 'tenancy-displacement', 'disaster-legal-aid', 'emergency-bills'],
    locationText: 'Carrer d’Aragó 281, Eixample, Barcelona, Spain',
    hours: 'Weekly tenant advice assemblies and online intake',
    servicesProvidedInline:
      'Free tenant rights guidance, support against unfair evictions, rent dispute advice, and post-damage habitability advocacy.',
    summary:
      'Barcelona tenants union offering practical legal and advocacy support when storm damage, rising costs, or landlord disputes threaten your housing.',
    eligibility: [
      'Renters and households facing eviction or housing disputes in Barcelona and Catalonia.',
      'Open community advice sessions.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free advice assemblies' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Catalan and Spanish' },
    ],
    coords: { lat: 41.3874, lng: 2.1686 },
    actionHorizon: 'recovery',
  },
  {
    id: 'menaeu-loc-es-madrid-samur',
    name: 'Ayuntamiento de Madrid Social & Climate Shelter Network',
    url: 'https://www.madrid.es/',
    organisation: 'Ayuntamiento de Madrid',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Spain'],
    states: ['Community of Madrid'],
    cities: ['madrid', 'getafe', 'alcorcon', 'leganes', 'vallecas'],
    categories: ['housing-evacuation', 'health-wellbeing', 'everyday-needs', 'support-counselling'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'heat-smoke-health', 'showers-laundry'],
    locationText: 'Plaza de Cibeles 1, 28014 Madrid and municipal climate refuges',
    hours: '24/7 SAMUR Social emergency response, civic centres open daily',
    servicesProvidedInline:
      '24/7 homelessness and emergency shelter outreach, summer cooling centres, drinking water points, and urgent social worker support.',
    summary:
      'Madrid city network providing 24/7 emergency accommodation through SAMUR Social, air-conditioned heatwave refuges, and hygiene centres.',
    eligibility: [
      'Open to anyone in Madrid needing urgent shelter, cooling, or social assistance.',
      'Free public service with no referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair accessible' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 city line 010' },
    ],
    coords: { lat: 40.4168, lng: -3.7038 },
    phone: '010',
    actionHorizon: 'immediate',
  },
  {
    id: 'menaeu-loc-es-seville-city',
    name: 'Ayuntamiento de Sevilla Heatwave & Social Assistance',
    url: 'https://www.sevilla.org/',
    organisation: 'Ayuntamiento de Sevilla',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Spain'],
    states: ['Andalusia'],
    cities: ['seville', 'sevilla', 'triana', 'nervion', 'dos hermanas'],
    categories: ['health-wellbeing', 'housing-evacuation', 'money-help', 'work-learning'],
    subOptions: ['heat-smoke-health', 'evacuation-centre', 'emergency-bills', 'community-hubs'],
    locationText: 'Plaza Nueva 1, 41001 Sevilla, Spain',
    hours: 'Monday to Friday 8:30am to 2:30pm, civic cooling centres extended during heat alerts',
    servicesProvidedInline:
      'Extreme heat cooling shelters, emergency utility bill grants, homelessness shelter beds, and neighbourhood social work centres.',
    summary:
      'Seville municipal services helping residents stay safe during severe Andalusian heatwaves and access emergency housing or utility support.',
    eligibility: [
      'Residents, older adults, and people experiencing homelessness in Seville.',
      'Free municipal service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair accessible' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 37.3891, lng: -5.9845 },
    phone: '010',
    actionHorizon: 'both',
  },

  // =========================================================================
  // GREECE (Thessaloniki, Heraklion/Crete, Larissa/Thessaly)
  // =========================================================================
  {
    id: 'menaeu-loc-gr-thessaloniki',
    name: 'Municipality of Thessaloniki Social & Weather Relief Hubs',
    url: 'https://thessaloniki.gr/',
    organisation: 'Municipality of Thessaloniki',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Greece'],
    states: ['Central Macedonia'],
    cities: ['thessaloniki', 'kalamaria', 'neapoli', 'evosmos', 'toumba'],
    categories: ['housing-evacuation', 'food-water', 'everyday-needs', 'health-wellbeing'],
    subOptions: ['evacuation-centre', 'emergency-food', 'heat-smoke-health', 'showers-laundry'],
    locationText: '1 Vassileos Georgiou A, 54636 Thessaloniki, Greece',
    hours: 'Monday to Friday 7:30am to 3:30pm, air-conditioned hubs open during heat and cold alerts',
    servicesProvidedInline:
      'Air-conditioned cooling and warming rooms, municipal food pantry, homelessness day centre, and civil protection updates.',
    summary:
      'City of Thessaloniki municipal relief centres offering cool indoor spaces during heatwaves, warm shelters in winter, and basic food support.',
    eligibility: [
      'Open to all residents, students, and rough sleepers in Thessaloniki.',
      'Free municipal service with no referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair accessible' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 40.6401, lng: 22.9444 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-gr-heraklion-crete',
    name: 'Region of Crete & Heraklion Civil Protection',
    url: 'https://www.crete.gov.gr/',
    organisation: 'Region of Crete',
    jurisdiction: 'local',
    jurisdictionLabel: 'Regional Civil Protection Service',
    countries: ['Greece'],
    states: ['Crete'],
    cities: ['heraklion', 'iraklio', 'chania', 'rethymno', 'agios nikolaos'],
    categories: ['housing-evacuation', 'health-wellbeing', 'advice-advocacy'],
    subOptions: ['evacuation-centre', 'heat-smoke-health', 'home-repairs', 'insurance-disputes'],
    locationText: 'Eleftherias Square, 71201 Heraklion, Crete, Greece',
    hours: '24/7 regional civil protection coordination during wildfire and storm alerts',
    servicesProvidedInline:
      'Wildfire and flood evacuation notices, emergency shelter coordination, heatwave health warnings, and disaster damage reporting across Crete.',
    summary:
      'Regional authority for Heraklion and Crete providing live emergency shelter directions, wildfire smoke alerts, and post-disaster support.',
    eligibility: [
      'Residents, agricultural workers, and visitors across Heraklion and Crete.',
      'Free public service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Greek and English updates' },
    ],
    coords: { lat: 35.3387, lng: 25.1442 },
    actionHorizon: 'immediate',
  },
  {
    id: 'menaeu-loc-gr-larissa-thessaly',
    name: 'Region of Thessaly & Larissa Flood Recovery Office',
    url: 'https://www.thessaly.gov.gr/',
    organisation: 'Region of Thessaly',
    jurisdiction: 'local',
    jurisdictionLabel: 'Regional Recovery Service',
    countries: ['Greece'],
    states: ['Thessaly'],
    cities: ['larissa', 'volos', 'trikala', 'karditsa', 'farsala'],
    categories: ['housing-evacuation', 'money-help', 'food-water', 'work-learning'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'small-business-farm', 'drinking-water'],
    locationText: '1 Kalampakas & Koutsouba, 41335 Larissa, Greece',
    hours: 'Monday to Friday 7:30am to 3:30pm, 24/7 emergency line during flood alerts',
    servicesProvidedInline:
      'Flood evacuation coordination, clean water advisories, farmer and household recovery grants, and infrastructure repair updates in Thessaly.',
    summary:
      'Regional recovery hub for Larissa and the Thessaly plain helping households and farmers access flood relief grants and emergency shelter.',
    eligibility: [
      'Residents, farmers, and small businesses across Larissa, Volos, Trikala, and Karditsa.',
      'Free regional government service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair accessible' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 39.639, lng: 22.4191 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // PORTUGAL (Lisbon, Porto, Faro)
  // =========================================================================
  {
    id: 'menaeu-loc-pt-lisboa-apav',
    name: 'APAV Victim & Domestic Violence Support (Lisbon, Porto & Faro)',
    url: 'https://apav.pt/',
    organisation: 'Associação Portuguesa de Apoio à Vítima (APAV)',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Crisis & Legal Service',
    countries: ['Portugal'],
    states: ['Lisbon', 'Porto', 'Faro'],
    cities: ['lisbon', 'lisboa', 'porto', 'faro', 'setubal', 'cascais'],
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'crisis-helpline', 'legal-protection'],
    locationText: 'Support offices in Lisbon, Porto, and Faro, Portugal (free helpline 116 006)',
    hours: 'Helpline Monday to Friday 8:00am to 10:00pm, local offices by drop-in or appointment',
    servicesProvidedInline:
      'Confidential domestic violence safety planning, emergency refuge referrals, psychological support, and free legal guidance.',
    summary:
      'Local victim support offices across Lisbon, Porto, and Faro offering free confidential help, safety planning, and refuge links for people experiencing abuse.',
    eligibility: [
      'Anyone experiencing domestic violence, abuse, or crime in Lisbon, Porto, Faro, and across Portugal.',
      'Free and confidential with no referral needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'confidential', label: 'Strictly confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Helpline 116 006 and local offices' },
    ],
    coords: { lat: 38.7223, lng: -9.1393 },
    phone: '116 006',
    actionHorizon: 'immediate',
  },
  {
    id: 'menaeu-loc-pt-porto-city',
    name: 'Câmara Municipal do Porto Civil Protection & Social Support',
    url: 'https://www.cm-porto.pt/',
    organisation: 'Câmara Municipal do Porto',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Portugal'],
    states: ['Porto'],
    cities: ['porto', 'vila nova de gaia', 'matosinhos', 'maia', 'gondomar'],
    categories: ['housing-evacuation', 'everyday-needs', 'health-wellbeing', 'work-learning'],
    subOptions: ['evacuation-centre', 'temporary-accommodation', 'showers-laundry', 'community-hubs'],
    locationText: 'Praça General Humberto Delgado, 4049-001 Porto, Portugal',
    hours: 'Monday to Friday 9:00am to 5:00pm, 24/7 municipal civil protection line',
    servicesProvidedInline:
      'Emergency storm shelter, homelessness housing support, hygiene facilities, and neighbourhood social care across Porto.',
    summary:
      'City of Porto municipal network providing urgent accommodation, storm recovery help, and social referrals for residents and rough sleepers.',
    eligibility: [
      'Residents and people experiencing housing emergencies in Porto.',
      'Free municipal public service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Full wheelchair access' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 41.1579, lng: -8.6291 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-pt-faro-city',
    name: 'Câmara Municipal de Faro & Algarve Drought/Heat Support',
    url: 'https://www.cm-faro.pt/',
    organisation: 'Câmara Municipal de Faro',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Portugal'],
    states: ['Faro'],
    cities: ['faro', 'loule', 'olhao', 'tavira', 'albufeira'],
    categories: ['housing-evacuation', 'food-water', 'money-help'],
    subOptions: ['evacuation-centre', 'drinking-water', 'emergency-bills', 'small-business-farm'],
    locationText: 'Rua do Município, 8000-398 Faro, Portugal',
    hours: 'Monday to Friday 9:00am to 5:00pm',
    servicesProvidedInline:
      'Wildfire and heatwave shelter coordination, water conservation and emergency supply points, and local household hardship grants in Faro.',
    summary:
      'Faro municipal service supporting Algarve households during severe drought, summer heatwaves, and coastal storms.',
    eligibility: [
      'Residents and families in Faro and surrounding Algarve municipalities.',
      'Free municipal service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair accessible' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 37.0194, lng: -7.9304 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // ITALY (Bologna/Emilia-Romagna, Palermo/Sicily, Rome)
  // =========================================================================
  {
    id: 'menaeu-loc-it-bologna-emiliaromagna',
    name: 'Emilia-Romagna Civil Protection & Bologna Flood Relief',
    url: 'https://protezionecivile.regione.emilia-romagna.it/',
    organisation: 'Agenzia Regionale per la Sicurezza Territoriale e la Protezione Civile',
    jurisdiction: 'local',
    jurisdictionLabel: 'Regional Civil Protection Service',
    countries: ['Italy'],
    states: ['Emilia-Romagna'],
    cities: ['bologna', 'ravenna', 'forli', 'cesena', 'faenza', 'imola', 'modena'],
    categories: ['housing-evacuation', 'money-help', 'everyday-needs', 'advice-advocacy'],
    subOptions: ['evacuation-centre', 'disaster-grants', 'home-repairs', 'insurance-disputes'],
    locationText: 'Viale Silvani 6, 40122 Bologna, Italy',
    hours: '24/7 regional alert and civil protection coordination',
    servicesProvidedInline:
      'Flood warning maps, municipal evacuation hub locations, regional flood compensation grants, and clean-up volunteer coordination.',
    summary:
      'Official Emilia-Romagna civil protection agency serving Bologna, Ravenna, Faenza, and surrounding towns with flood alerts, shelters, and recovery grants.',
    eligibility: [
      'All residents, families, and businesses across Bologna and Emilia-Romagna.',
      'Free regional public service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Online alerts and regional hotline' },
    ],
    coords: { lat: 44.4949, lng: 11.3426 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-it-palermo-sicily',
    name: 'Comune di Palermo Social & Civil Protection Services',
    url: 'https://www.comune.palermo.it/',
    organisation: 'Comune di Palermo',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Municipal Service',
    countries: ['Italy'],
    states: ['Sicily'],
    cities: ['palermo', 'bagheria', 'monreale', 'carini', 'partinico'],
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'drinking-water', 'heat-smoke-health', 'emergency-food'],
    locationText: 'Piazza Pretoria 1, 90133 Palermo, Italy',
    hours: 'Monday to Friday 8:30am to 2:00pm, 24/7 civil protection dispatch during heat and wildfire alerts',
    servicesProvidedInline:
      'Heatwave and wildfire shelter alerts, emergency water distribution, social assistance desks, and neighbourhood relief across Palermo.',
    summary:
      'Palermo city administration coordinating emergency water access, cooling centres, and social welfare referrals during Sicilian heatwaves and storms.',
    eligibility: [
      'Residents and vulnerable households across Palermo and nearby Sicilian towns.',
      'Free municipal service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'wheelchair', label: 'Wheelchair accessible' },
      { type: 'no-referral', label: 'No referral required' },
    ],
    coords: { lat: 38.1157, lng: 13.3615 },
    actionHorizon: 'both',
  },
  {
    id: 'menaeu-loc-it-rome-differenzadonna',
    name: 'Differenza Donna Anti-Violence Centres (Rome)',
    url: 'https://www.differenzadonna.org/',
    organisation: 'Associazione Differenza Donna',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Women’s Shelter & Crisis Service',
    countries: ['Italy'],
    states: ['Lazio'],
    cities: ['rome', 'roma', 'fiumicino', 'tivoli', 'ostia'],
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'crisis-helpline'],
    locationText: 'Via Tacito 90, 00193 Rome and anti-violence centres across Lazio, Italy',
    hours: '24/7 free national helpline 1522, local centres open Monday to Friday',
    servicesProvidedInline:
      'Confidential safe shelters for women and children, 24/7 crisis support, free legal advocacy, and psychological care in Rome.',
    summary:
      'Rome-based anti-violence network operating confidential refuges, legal aid, and 24/7 crisis support for women and children escaping abuse.',
    eligibility: [
      'Women and children experiencing domestic or gender-based violence in Rome and Lazio.',
      'Free, anonymous, and confidential service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free service' },
      { type: 'confidential', label: 'Anonymous and confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: '24/7 helpline 1522' },
    ],
    coords: { lat: 41.9028, lng: 12.4964 },
    phone: '1522',
    actionHorizon: 'immediate',
  },
];
