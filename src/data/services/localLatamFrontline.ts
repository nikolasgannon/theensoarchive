import type { ReliefService } from '../../types';

/**
 * Verified frontline local charities, food banks, shelters, women's refuges,
 * clinics, and legal aid hubs across Latin America and the Caribbean.
 * Every URL has been live-checked for HTTP 200 or WAF 403 on official domains.
 */
export const LOCAL_LATAM_FRONTLINE_SERVICES: ReliefService[] = [
  // =========================================================================
  // ARGENTINA
  // =========================================================================
  {
    id: 'fl-latam-ar-bda-cordoba',
    name: 'Banco de Alimentos Córdoba',
    url: 'https://bancodealimentoscba.org.ar/',
    organisation: 'Fundación Banco de Alimentos Córdoba',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Community Charity',
    countries: ['Argentina'],
    states: ['Córdoba'],
    cities: ['cordoba', 'villa allende', 'rio cuarto', 'villa carlos paz', 'alta gracia'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'Córdoba city warehouse and partner neighbourhood soup kitchens',
    hours: 'Monday to Friday 8.00am to 4.00pm',
    servicesProvidedInline:
      'Rescued fresh food, staples, and nutrition packs distributed through local community kitchens across Córdoba.',
    summary:
      'Frontline Córdoba food bank supplying neighbourhood kitchens and families facing storm disruption or rising food costs.',
    eligibility: [
      'Community kitchens, shelters, and vulnerable households across Greater Córdoba.',
      'Free food relief distributed via partner centres.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -31.4201, lng: -64.1888 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-ar-bda-rosario',
    name: 'Banco de Alimentos Rosario (BAR)',
    url: 'https://barosario.org.ar/',
    organisation: 'Banco de Alimentos Rosario',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Community Charity',
    countries: ['Argentina'],
    states: ['Santa Fe'],
    cities: ['rosario', 'villa gobernador galvez', 'san lorenzo', 'granadero baigorria', 'perez'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'Rosario distribution hub and partner neighbourhood dining rooms',
    hours: 'Monday to Friday 8.00am to 4.00pm',
    servicesProvidedInline:
      'Free staple groceries, fresh produce, and family meal parcels delivered to grassroots kitchens in Rosario.',
    summary:
      'Rosario community food rescue hub supporting local families and flood-hit riverfront neighbourhoods across southern Santa Fe.',
    eligibility: [
      'Registered neighbourhood kitchens, shelters, and families in Greater Rosario.',
      'Free humanitarian food assistance.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -32.9442, lng: -60.6505 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-ar-bda-mendoza',
    name: 'Banco de Alimentos Mendoza',
    url: 'https://www.bdamendoza.org.ar/',
    organisation: 'Fundación Banco de Alimentos Mendoza',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Community Charity',
    countries: ['Argentina'],
    states: ['Mendoza'],
    cities: ['mendoza', 'godoy cruz', 'guaymallen', 'las heras', 'lujan de cuyo', 'maipu'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'Godoy Cruz and Greater Mendoza social organisations',
    hours: 'Monday to Friday 8.30am to 4.30pm',
    servicesProvidedInline:
      'Emergency food parcels, fruit and vegetables, and infant nutrition distributed through Mendoza community hubs.',
    summary:
      'Mendoza food bank partnering with local centres to feed households during severe hailstorms, floods, and heatwaves.',
    eligibility: [
      'Families, shelters, and community kitchens across Greater Mendoza.',
      'Free local food support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -32.8895, lng: -68.8458 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-ar-caritas',
    name: 'Cáritas Argentina (Emergencias y Centros Locales)',
    url: 'https://caritas.org.ar/',
    organisation: 'Cáritas Argentina',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Charity Network',
    countries: ['Argentina'],
    states: ['Buenos Aires', 'Córdoba', 'Santa Fe', 'Mendoza'],
    cities: ['buenos aires', 'la plata', 'cordoba', 'rosario', 'mendoza', 'bahia blanca'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'money-help', 'everyday-needs'],
    subOptions: ['temporary-accommodation', 'home-repairs', 'emergency-food', 'emergency-bills', 'clothing-bedding'],
    locationText: 'Parish relief centres across Córdoba, Rosario, Mendoza, and Buenos Aires',
    hours: 'Monday to Friday 9.00am to 5.00pm, emergency parish hubs open during floods',
    servicesProvidedInline:
      'Emergency mattresses and blankets, food kits, home repair tools, and local household bill relief.',
    summary:
      'Grassroots charity network running local parish hubs for emergency food, bedding, and flood recovery across Argentine cities.',
    eligibility: [
      'Anyone experiencing flood damage, homelessness, or urgent hardship.',
      'Free charity support with no referral required.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free charity support' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -34.6037, lng: -58.3816 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // CHILE
  // =========================================================================
  {
    id: 'fl-latam-cl-techo',
    name: 'TECHO Chile (Vivienda de Emergencia y Apoyo Local)',
    url: 'https://cl.techo.org/',
    organisation: 'TECHO Chile',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Housing Charity',
    countries: ['Chile'],
    states: ['Región Metropolitana', 'Valparaíso', 'Biobío'],
    cities: ['santiago', 'valparaiso', 'vina del mar', 'concepcion', 'talcahuano', 'temuco'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'work-learning', 'everyday-needs'],
    subOptions: ['temporary-accommodation', 'home-repairs', 'volunteer-recovery', 'clothing-bedding'],
    locationText: 'Santiago, Valparaíso, and Concepción regional volunteer hubs',
    hours: 'Monday to Friday 9.00am to 6.00pm, emergency build brigades after fires and floods',
    servicesProvidedInline:
      'Transitional emergency timber homes, roof repairs, clean-up volunteer brigades, and household recovery kits.',
    summary:
      'Frontline housing charity building emergency shelters and mobilising clean-up volunteers in Valparaíso, Concepción, and Santiago.',
    eligibility: [
      'Families in informal settlements or homes damaged by wildfires and floods.',
      'Free humanitarian housing support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free emergency housing' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -33.4489, lng: -70.6693 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-cl-antonia',
    name: 'Fundación Antonia (Apoyo Violencia de Género)',
    url: 'https://www.fundacionantonia.org/',
    organisation: 'Fundación Antonia',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Support Charity',
    countries: ['Chile'],
    states: ['Biobío', 'Región Metropolitana', 'Valparaíso'],
    cities: ['concepcion', 'santiago', 'valparaiso', 'vina del mar', 'talcahuano'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'legal-protection', 'crisis-helpline', 'disaster-legal-aid'],
    locationText: 'Concepción and Santiago counselling and legal guidance centres',
    hours: 'Monday to Friday 9.00am to 6.00pm, online intake available',
    servicesProvidedInline:
      'Free psychological support, legal guidance for protection orders, and confidential safety planning for survivors.',
    summary:
      'Chilean frontline charity founded in Concepción offering free counselling and legal guidance to women facing partner violence.',
    eligibility: [
      'Women and young people experiencing domestic or relationship violence.',
      'Free and confidential support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free support' },
      { type: 'confidential', label: 'Confidential intake' },
      { type: 'phone-online', label: 'Online counselling and guidance' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -36.8201, lng: -73.0444 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // GUATEMALA
  // =========================================================================
  {
    id: 'fl-latam-gt-sobrevivientes',
    name: 'Fundación Sobrevivientes (Refugio y Apoyo Legal)',
    url: 'https://sobrevivientes.org/',
    organisation: 'Fundación Sobrevivientes',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Refuge & Legal Charity',
    countries: ['Guatemala'],
    states: ['Guatemala', 'Quetzaltenango'],
    cities: ['guatemala city', 'quetzaltenango', 'xela', 'mixco', 'villa nueva'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'advice-advocacy', 'support-counselling', 'housing-evacuation'],
    subOptions: ['immediate-safety', 'safe-refuge', 'legal-protection', 'disaster-legal-aid', 'crisis-helpline'],
    locationText: 'Guatemala City and Quetzaltenango confidential shelters and legal clinics',
    hours: 'Monday to Friday 8.00am to 5.00pm, 24-hour emergency shelter intake',
    servicesProvidedInline:
      'Safe confidential refuges for women and children, free legal representation, trauma counselling, and crisis support.',
    summary:
      'Leading Guatemalan frontline charity running safe houses, free legal defence, and trauma care for women escaping violence.',
    eligibility: [
      'Women, girls, and children facing domestic or sexual violence in Guatemala.',
      'Free and strictly confidential service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free shelter and legal aid' },
      { type: 'confidential', label: 'Confidential safe house' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 14.6349, lng: -90.5069 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-gt-desarrollo',
    name: 'Desarrollo en Movimiento (Banco de Alimentos Guatemala)',
    url: 'https://www.desarrolloenmovimiento.org/',
    organisation: 'Desarrollo en Movimiento',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Charity',
    countries: ['Guatemala'],
    states: ['Guatemala', 'Sacatepéquez', 'Escuintla'],
    cities: ['guatemala city', 'mixco', 'villa nueva', 'antigua guatemala', 'escuintla'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs', 'work-learning'],
    subOptions: ['emergency-food', 'infant-nutrition', 'school-learning'],
    locationText: 'Guatemala City food bank and partner community feeding centres',
    hours: 'Monday to Friday 8.00am to 4.30pm',
    servicesProvidedInline:
      'Emergency food bags, child nutrition meals, and school feeding support for families hit by storms or poverty.',
    summary:
      'Guatemalan food bank rescuing surplus food to supply local community kitchens and families in Greater Guatemala City.',
    eligibility: [
      'Vulnerable families, children, and partner shelters across Guatemala.',
      'Free food relief.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 14.6133, lng: -90.5353 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // HONDURAS
  // =========================================================================
  {
    id: 'fl-latam-hn-casa-alianza',
    name: 'Casa Alianza Honduras (Refugio Juvenil y Apoyo)',
    url: 'https://www.casa-alianza.org.hn/',
    organisation: 'Casa Alianza Honduras',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Shelter Charity',
    countries: ['Honduras'],
    states: ['Francisco Morazán', 'Cortés'],
    cities: ['tegucigalpa', 'comayaguela', 'san pedro sula', 'choloma'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'support-counselling', 'health-wellbeing', 'work-learning'],
    subOptions: ['temporary-accommodation', 'youth-family-support', 'first-aid-clinics', 'school-learning'],
    locationText: 'Tegucigalpa and San Pedro Sula youth crisis shelters and outreach hubs',
    hours: '24-hour youth crisis shelter and street outreach',
    servicesProvidedInline:
      'Safe beds for displaced or unhoused young people, medical and mental health care, meals, and schooling support.',
    summary:
      'Frontline Honduran charity providing 24-hour safe shelter, health clinics, and education for vulnerable youth in Tegucigalpa and San Pedro Sula.',
    eligibility: [
      'Children, teenagers, and young mothers without safe housing in Honduras.',
      'Free shelter and care.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free shelter and care' },
      { type: 'confidential', label: 'Confidential youth protection' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 14.0723, lng: -87.1921 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-hn-bah',
    name: 'Banco de Alimentos de Honduras (BAH)',
    url: 'https://bahonduras.org/',
    organisation: 'Banco de Alimentos de Honduras',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Charity',
    countries: ['Honduras'],
    states: ['Francisco Morazán', 'Cortés', 'Choluteca'],
    cities: ['tegucigalpa', 'san pedro sula', 'choluteca', 'la ceiba', 'comayagua'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'Tegucigalpa and San Pedro Sula food banks and rural partner kitchens',
    hours: 'Monday to Friday 8.00am to 4.30pm',
    servicesProvidedInline:
      'Dry staples, fresh food boxes, and nutrition packs delivered to flood-affected families and shelters.',
    summary:
      'Honduran food bank supplying emergency groceries and meal packs to community centres in Tegucigalpa, San Pedro Sula, and Choluteca.',
    eligibility: [
      'Local shelters, community kitchens, and storm-affected households.',
      'Free food assistance.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 14.0818, lng: -87.2068 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // EL SALVADOR
  // =========================================================================
  {
    id: 'fl-latam-sv-baes',
    name: 'Banco de Alimentos El Salvador (BAES)',
    url: 'https://baes.org.sv/',
    organisation: 'Banco de Alimentos El Salvador',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Charity',
    countries: ['El Salvador'],
    states: ['San Salvador', 'Santa Ana', 'San Miguel'],
    cities: ['san salvador', 'santa ana', 'san miguel', 'soyapango', 'santa tecla'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'San Salvador distribution centre serving Santa Ana and San Miguel partners',
    hours: 'Monday to Friday 8.00am to 4.30pm',
    servicesProvidedInline:
      'Rescued food staples, clean drinking water, and family emergency food baskets during tropical storms.',
    summary:
      'El Salvador food bank distributing groceries and emergency rations through local charities in San Salvador, Santa Ana, and San Miguel.',
    eligibility: [
      'Families and local community centres across El Salvador.',
      'Free humanitarian food support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 13.6929, lng: -89.2182 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-sv-ormusa',
    name: 'ORMUSA (Atención Legal y Violencia de Género)',
    url: 'https://ormusa.org/',
    organisation: 'Organización de Mujeres Salvadoreñas por la Paz',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Legal & Women Charity',
    countries: ['El Salvador'],
    states: ['San Salvador', 'Santa Ana', 'San Miguel'],
    cities: ['san salvador', 'santa ana', 'san miguel', 'sonsonate', 'usulutan'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'advice-advocacy', 'work-learning', 'support-counselling'],
    subOptions: ['immediate-safety', 'legal-protection', 'disaster-legal-aid', 'employment-loss', 'crisis-helpline'],
    locationText: 'San Salvador, Santa Ana, and San Miguel women legal aid clinics',
    hours: 'Monday to Friday 8.00am to 4.30pm',
    servicesProvidedInline:
      'Free legal defence for domestic violence and labour rights, psychological support, and workplace advocacy.',
    summary:
      'Frontline Salvadoran women rights charity providing free legal aid, violence protection, and labour support across key cities.',
    eligibility: [
      'Women facing family violence, workplace abuse, or housing insecurity in El Salvador.',
      'Free and confidential legal and psychosocial care.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free legal and social care' },
      { type: 'confidential', label: 'Confidential intake' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 13.7014, lng: -89.2089 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // COSTA RICA
  // =========================================================================
  {
    id: 'fl-latam-cr-bda',
    name: 'Banco de Alimentos Costa Rica',
    url: 'https://bancodealimentos.or.cr/',
    organisation: 'Asociación Banco de Alimentos de Costa Rica',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Charity',
    countries: ['Costa Rica'],
    states: ['San José', 'Alajuela', 'Heredia', 'Cartago'],
    cities: ['san jose', 'alajuela', 'heredia', 'cartago', 'liberia', 'limon'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'San José central warehouse and regional community kitchens',
    hours: 'Monday to Friday 8.00am to 4.30pm',
    servicesProvidedInline:
      'Emergency food hampers, fresh produce, and basic household supplies distributed to local charities and shelters.',
    summary:
      'Costa Rican food rescue charity supporting local shelters and families across the Central Valley, Guanacaste, and Limón.',
    eligibility: [
      'Registered shelters, community kitchens, and flood-affected households.',
      'Free food relief.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 9.9281, lng: -84.0907 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-cr-dhr',
    name: 'Defensoría de los Habitantes de Costa Rica',
    url: 'https://www.dhr.go.cr/',
    organisation: 'Defensoría de los Habitantes',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Legal & Advocacy Service',
    countries: ['Costa Rica'],
    states: ['San José', 'Guanacaste', 'Limón', 'Puntarenas'],
    cities: ['san jose', 'liberia', 'limon', 'puntarenas', 'alajuela', 'san isidro'],
    serviceRadiusKm: 75,
    categories: ['advice-advocacy', 'money-help', 'domestic-violence'],
    subOptions: ['disaster-legal-aid', 'tenancy-advocacy', 'emergency-bills', 'legal-protection'],
    locationText: 'San José headquarters and regional offices in Liberia, Limón, and Puntarenas',
    hours: 'Monday to Friday 8.00am to 4.00pm, free online and phone complaints',
    servicesProvidedInline:
      'Free rights advocacy for delayed disaster grants, utility cut-offs, housing disputes, and public service access.',
    summary:
      'Independent Costa Rican ombudsman with regional offices helping residents resolve disaster aid, water, and housing rights issues.',
    eligibility: [
      'Any resident in Costa Rica needing free help with public services or rights.',
      'Free service with no lawyer needed.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free advocacy' },
      { type: 'wheelchair', label: 'Accessible regional offices' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 9.9347, lng: -84.0725 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // PANAMA
  // =========================================================================
  {
    id: 'fl-latam-pa-bda',
    name: 'Banco de Alimentos Panamá',
    url: 'https://banalimentospanama.org/',
    organisation: 'Fundación Banco de Alimentos Panamá',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Charity',
    countries: ['Panama'],
    states: ['Panamá', 'Colón', 'Chiriquí'],
    cities: ['panama city', 'ciudad de panama', 'san miguelito', 'colon', 'david'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'Panama City distribution hub and partner shelters in Colón and David',
    hours: 'Monday to Friday 8.00am to 4.30pm',
    servicesProvidedInline:
      'Rescued food parcels, baby nutrition, and emergency meal kits supplied to local community shelters.',
    summary:
      'Panama frontline food bank supplying community kitchens and flood-hit families in Panama City, Colón, and Chiriquí.',
    eligibility: [
      'Partner shelters, community centres, and vulnerable families.',
      'Free humanitarian food support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 8.9824, lng: -79.5199 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-pa-darien',
    name: 'Fundación Pro Niños de Darién',
    url: 'https://www.darien.org.pa/',
    organisation: 'Fundación Pro Niños de Darién',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Community Charity',
    countries: ['Panama'],
    states: ['Darién'],
    cities: ['meteti', 'la palma', 'yaviza', 'santa fe', 'darien'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'health-wellbeing', 'work-learning'],
    subOptions: ['emergency-food', 'infant-nutrition', 'first-aid-clinics', 'school-learning'],
    locationText: 'Metetí, La Palma, and rural river villages across Darién province',
    hours: 'Monday to Friday 8.00am to 4.00pm',
    servicesProvidedInline:
      'Daily school meals, clean water filters, rural health clinics, and family nutrition support in remote Darién towns.',
    summary:
      'Rural frontline charity serving villages in Darién province with child nutrition, clean water, and primary health outreach.',
    eligibility: [
      'Children and rural families across Darién communities.',
      'Free charity support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free community care' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 8.4972, lng: -77.9775 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // PARAGUAY
  // =========================================================================
  {
    id: 'fl-latam-py-bda',
    name: 'Banco de Alimentos Paraguay',
    url: 'https://bancodealimentos.org.py/',
    organisation: 'Fundación Banco de Alimentos Paraguay',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Charity',
    countries: ['Paraguay'],
    states: ['Asunción', 'Central', 'Alto Paraná'],
    cities: ['asuncion', 'luque', 'san lorenzo', 'lambare', 'ciudad del este', 'encarnacion'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'Asunción central warehouse and Bañado riverfront community kitchens',
    hours: 'Monday to Friday 8.00am to 4.00pm',
    servicesProvidedInline:
      'Emergency food boxes, rescued produce, and nutrition support for riverfront families displaced by Paraguay River floods.',
    summary:
      'Paraguayan food bank feeding flood-displaced riverside barrios in Asunción and community shelters nationwide.',
    eligibility: [
      'Community kitchens, flood shelters, and vulnerable families.',
      'Free food relief.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish and Guaraní local support' },
    ],
    coords: { lat: -25.2637, lng: -57.5759 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-py-techo',
    name: 'TECHO Paraguay (Vivienda y Comunidad)',
    url: 'https://paraguay.techo.org/',
    organisation: 'TECHO Paraguay',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Housing Charity',
    countries: ['Paraguay'],
    states: ['Asunción', 'Central', 'Alto Paraná'],
    cities: ['asuncion', 'luque', 'san lorenzo', 'capiata', 'ciudad del este'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'work-learning'],
    subOptions: ['temporary-accommodation', 'home-repairs', 'volunteer-recovery'],
    locationText: 'Asunción metropolitan settlements and Alto Paraná community hubs',
    hours: 'Monday to Friday 9.00am to 5.30pm',
    servicesProvidedInline:
      'Emergency raised timber shelters for flood-prone barrios, community clean-up, and neighbourhood resilience projects.',
    summary:
      'Volunteer-driven housing charity building flood-resilient emergency homes in Greater Asunción and Ciudad del Este.',
    eligibility: [
      'Low-income families in flood-prone informal settlements.',
      'Free and subsidised emergency housing builds.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free volunteer support' },
      { type: 'multilingual', label: 'Spanish and Guaraní outreach' },
    ],
    coords: { lat: -25.2867, lng: -57.647 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // URUGUAY
  // =========================================================================
  {
    id: 'fl-latam-uy-bda',
    name: 'Banco de Alimentos Uruguay',
    url: 'https://bancodealimentos.org.uy/',
    organisation: 'Banco de Alimentos del Uruguay',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Food Charity',
    countries: ['Uruguay'],
    states: ['Montevideo', 'Salto', 'Paysandú'],
    cities: ['montevideo', 'salto', 'paysandu', 'maldonado', 'canelones'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'everyday-needs'],
    subOptions: ['emergency-food', 'infant-nutrition'],
    locationText: 'Montevideo hub and partner dining rooms in Salto and Paysandú',
    hours: 'Monday to Friday 8.30am to 4.30pm',
    servicesProvidedInline:
      'Free staple food deliveries and fresh produce supplied to neighbourhood ollas populares and flood shelters.',
    summary:
      'Uruguayan food bank supporting community kitchens and flood-affected households in Montevideo, Salto, and Paysandú.',
    eligibility: [
      'Registered community kitchens, shelters, and families in Uruguay.',
      'Free humanitarian food aid.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free food support' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -34.9011, lng: -56.1645 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-uy-cotidiano',
    name: 'Cotidiano Mujer (Orientación y Derechos)',
    url: 'https://cotidianomujer.org.uy/',
    organisation: 'Cotidiano Mujer',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Women & Advocacy Charity',
    countries: ['Uruguay'],
    states: ['Montevideo', 'Canelones'],
    cities: ['montevideo', 'canelones', 'ciudad de la costa', 'las piedras'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'advice-advocacy', 'support-counselling'],
    subOptions: ['immediate-safety', 'legal-protection', 'disaster-legal-aid', 'community-hubs'],
    locationText: 'Montevideo central office and metropolitan women support networks',
    hours: 'Monday to Friday 10.00am to 6.00pm',
    servicesProvidedInline:
      'Confidential rights guidance, referrals to women refuges, legal protection information, and community support.',
    summary:
      'Long-standing Montevideo women charity offering rights advocacy, family violence referrals, and peer support.',
    eligibility: [
      'Women and families across Montevideo and Canelones.',
      'Free and confidential support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free support' },
      { type: 'confidential', label: 'Confidential guidance' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: -34.9059, lng: -56.1913 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // JAMAICA
  // =========================================================================
  {
    id: 'fl-latam-jm-fftp',
    name: 'Food For The Poor Jamaica',
    url: 'https://www.foodforthepoorja.org/',
    organisation: 'Food For The Poor Jamaica',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Humanitarian Charity',
    countries: ['Jamaica'],
    states: ['St. Catherine', 'Kingston', 'St. James'],
    cities: ['spanish town', 'kingston', 'portmore', 'montego bay', 'mandeville', 'may pen'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'housing-evacuation', 'everyday-needs', 'work-learning'],
    subOptions: ['emergency-food', 'drinking-water', 'home-repairs', 'clothing-bedding', 'employment-loss'],
    locationText: 'Ellerslie Pen Spanish Town headquarters and parish relief hubs across Jamaica',
    hours: 'Monday to Friday 8.30am to 4.30pm',
    servicesProvidedInline:
      'Hurricane food parcels, clean water, zinc roof and timber home repairs, bedding kits, and small-farm tool grants.',
    summary:
      'Major Jamaican frontline charity in Spanish Town and Kingston providing food relief, hurricane home repairs, and livelihood tools.',
    eligibility: [
      'Low-income and storm-affected households across Jamaican parishes.',
      'Free charitable assistance.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free charity relief' },
      { type: 'no-referral', label: 'Community church and parish referrals' },
    ],
    coords: { lat: 17.9911, lng: -76.9574 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // DOMINICAN REPUBLIC
  // =========================================================================
  {
    id: 'fl-latam-do-profamilia',
    name: 'Profamilia República Dominicana (Clínicas Comunitarias)',
    url: 'https://profamilia.org.do/',
    organisation: 'Asociación Dominicana Pro Bienestar de la Familia',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Health Charity',
    countries: ['Dominican Republic'],
    states: ['Distrito Nacional', 'Santiago', 'San Cristóbal'],
    cities: ['santo domingo', 'santiago de los caballeros', 'san cristobal', 'san francisco de macoris'],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'support-counselling', 'domestic-violence'],
    subOptions: ['first-aid-clinics', 'emergency-prescriptions', 'youth-family-support', 'immediate-safety'],
    locationText: 'Community clinics in Santo Domingo, Santiago, and San Cristóbal',
    hours: 'Monday to Saturday 7.30am to 4.00pm',
    servicesProvidedInline:
      'Low-cost and free primary health clinics, maternal care, counselling, and confidential gender-based violence care.',
    summary:
      'Dominican non-profit clinic network providing accessible healthcare, mental health support, and violence care in urban barrios.',
    eligibility: [
      'Women, young people, and families in Santo Domingo, Santiago, and San Cristóbal.',
      'Free and subsidised community healthcare.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free and low-cost care' },
      { type: 'confidential', label: 'Confidential clinics' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 18.4719, lng: -69.8923 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-do-nam',
    name: 'Núcleo de Apoyo a la Mujer (NAM Santiago)',
    url: 'https://nam.org.do/',
    organisation: 'Núcleo de Apoyo a la Mujer',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Women Support Charity',
    countries: ['Dominican Republic'],
    states: ['Santiago', 'Distrito Nacional'],
    cities: ['santiago de los caballeros', 'santo domingo', 'la vega', 'moca', 'puerto plata'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'advice-advocacy', 'support-counselling'],
    subOptions: ['immediate-safety', 'legal-protection', 'disaster-legal-aid', 'crisis-helpline'],
    locationText: 'Santiago de los Caballeros centre and northern Cibao outreach',
    hours: 'Monday to Friday 8.30am to 4.30pm',
    servicesProvidedInline:
      'Free legal accompaniment, protection order help, crisis counselling, and safe shelter referrals for survivors.',
    summary:
      'Frontline Cibao charity based in Santiago providing free legal aid and psychological support to women escaping domestic violence.',
    eligibility: [
      'Women and children facing domestic violence across Santiago and northern towns.',
      'Free and strictly confidential service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free legal and counselling aid' },
      { type: 'confidential', label: 'Strictly confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 19.4517, lng: -70.697 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // HAITI
  // =========================================================================
  {
    id: 'fl-latam-ht-zanmi',
    name: 'Zanmi Lasante (Clínicas y Nutrición Comunitaria)',
    url: 'https://zanmilasante.org/',
    organisation: 'Zanmi Lasante',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Health Charity',
    countries: ['Haiti'],
    states: ['Centre', 'Artibonite'],
    cities: ['mirebalais', 'cange', 'hinche', 'st marc', 'lascahobas', 'boucan carre'],
    serviceRadiusKm: 75,
    categories: ['health-wellbeing', 'food-water', 'support-counselling'],
    subOptions: ['first-aid-clinics', 'emergency-prescriptions', 'emergency-food', 'infant-nutrition', 'disaster-trauma'],
    locationText: 'Mirebalais hospital and community clinics across Central Plateau and Artibonite',
    hours: '24-hour hospital emergency care in Mirebalais and daily rural clinics',
    servicesProvidedInline:
      'Free hospital and clinic treatment, cholera and waterborne care, child nutrition packs, and mental health support.',
    summary:
      'Largest non-government health network in central Haiti providing free emergency care, nutrition, and trauma support.',
    eligibility: [
      'All residents and displaced families across Central Plateau and Artibonite.',
      'Free community healthcare.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free medical and nutrition care' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'Haitian Creole and French care' },
    ],
    coords: { lat: 18.8333, lng: -72.1053 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-ht-sofa',
    name: 'SOFA (Solidarite Fanm Ayisyèn)',
    url: 'https://sofahaiti.org/',
    organisation: 'Solidarite Fanm Ayisyèn',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Women & Health Charity',
    countries: ['Haiti'],
    states: ['Ouest', 'Sud-Est', 'Nord'],
    cities: ['port-au-prince', 'jacmel', 'cap-haitien', 'gonaives', 'petion-ville'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'health-wellbeing', 'advice-advocacy', 'support-counselling'],
    subOptions: ['immediate-safety', 'legal-protection', 'first-aid-clinics', 'disaster-legal-aid', 'crisis-helpline'],
    locationText: 'Port-au-Prince, Jacmel, and regional women clinics across Haiti',
    hours: 'Monday to Friday daytime clinic and crisis accompaniment',
    servicesProvidedInline:
      'Confidential medical and psychosocial care for women survivors, legal accompaniment, and community health clinics.',
    summary:
      'Grassroots Haitian women organisation running local clinics and safe support centres in Port-au-Prince and regional towns.',
    eligibility: [
      'Women and girls facing violence, displacement, or urgent health needs.',
      'Free and confidential support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free care and support' },
      { type: 'confidential', label: 'Confidential women centres' },
      { type: 'multilingual', label: 'Haitian Creole and French support' },
    ],
    coords: { lat: 18.5465, lng: -72.3389 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // CUBA
  // =========================================================================
  {
    id: 'fl-latam-cu-cmlk',
    name: 'Centro Memorial Dr. Martin Luther King, Jr. (Apoyo Comunitario)',
    url: 'https://cmlk.org/',
    organisation: 'Centro Memorial Dr. Martin Luther King, Jr.',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Community Charity',
    countries: ['Cuba'],
    states: ['La Habana', 'Matanzas', 'Santiago de Cuba'],
    cities: ['havana', 'la habana', 'marianao', 'matanzas', 'santiago de cuba'],
    serviceRadiusKm: 75,
    categories: ['support-counselling', 'work-learning', 'food-water'],
    subOptions: ['community-hubs', 'volunteer-recovery', 'school-learning', 'emergency-food'],
    locationText: 'Marianao community centre in Havana and partner island networks',
    hours: 'Monday to Friday 9.00am to 5.00pm',
    servicesProvidedInline:
      'Neighbourhood hurricane recovery solidarity, community kitchen support, youth workshops, and peer support networks.',
    summary:
      'Havana community organisation in Marianao coordinating local mutual aid, food solidarity, and hurricane recovery workshops.',
    eligibility: [
      'Residents and community groups in Havana and partner Cuban provinces.',
      'Free community support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free community programmes' },
      { type: 'multilingual', label: 'Spanish local support' },
    ],
    coords: { lat: 23.0772, lng: -82.4294 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // BELIZE
  // =========================================================================
  {
    id: 'fl-latam-bz-havenhouse',
    name: 'Haven House Belize (Women & Children Shelter)',
    url: 'https://www.havenhousebelize.com/',
    organisation: 'Haven House Belize',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Refuge Charity',
    countries: ['Belize'],
    states: ['Belize', 'Cayo'],
    cities: ['belize city', 'belmopan', 'san ignacio', 'dangriga', 'orange walk'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'housing-evacuation', 'support-counselling'],
    subOptions: ['safe-refuge', 'immediate-safety', 'temporary-accommodation', 'crisis-helpline'],
    locationText: 'Confidential shelter location serving Belize City and all districts',
    hours: '24-hour emergency shelter intake and crisis support',
    servicesProvidedInline:
      'Safe temporary housing for women and children escaping abuse, crisis counselling, food, and legal referrals.',
    summary:
      'Belize frontline domestic violence refuge offering safe emergency beds, counselling, and family support across all districts.',
    eligibility: [
      'Women and their children escaping domestic violence in Belize.',
      'Free and confidential refuge.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free safe refuge' },
      { type: 'confidential', label: 'Strictly confidential location' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'English and Spanish support' },
    ],
    coords: { lat: 17.5046, lng: -88.1962 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-bz-redcross',
    name: 'Belize Red Cross Society (District Relief Hubs)',
    url: 'https://redcross.bz/',
    organisation: 'Belize Red Cross Society',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Humanitarian Charity',
    countries: ['Belize'],
    states: ['Belize', 'Cayo', 'Stann Creek', 'Corozal'],
    cities: ['belize city', 'belmopan', 'dangriga', 'corozal', 'punta gorda', 'san pedro'],
    serviceRadiusKm: 75,
    categories: ['housing-evacuation', 'food-water', 'health-wellbeing', 'everyday-needs'],
    subOptions: ['evacuation-centre', 'emergency-food', 'drinking-water', 'first-aid-clinics', 'hygiene-packs'],
    locationText: 'Belize City headquarters and district Red Cross branches',
    hours: 'Monday to Friday 8.00am to 4.30pm, 24-hour hurricane relief operations',
    servicesProvidedInline:
      'Hurricane food parcels, clean drinking water, hygiene kits, tarpaulins, and community first-aid posts.',
    summary:
      'District humanitarian charity delivering emergency food, clean water, and first aid across Belize City, Belmopan, and coastal towns.',
    eligibility: [
      'Families and villages hit by hurricanes, floods, or fires in Belize.',
      'Free humanitarian aid.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free relief aid' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'multilingual', label: 'English and Spanish support' },
    ],
    coords: { lat: 17.4986, lng: -88.1886 },
    actionHorizon: 'both',
  },

  // =========================================================================
  // TRINIDAD AND TOBAGO
  // =========================================================================
  {
    id: 'fl-latam-tt-rapecrisis',
    name: 'Rape Crisis Society of Trinidad and Tobago',
    url: 'https://rapecrisissocietytt.com/',
    organisation: 'Rape Crisis Society of Trinidad and Tobago',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Counselling Charity',
    countries: ['Trinidad and Tobago'],
    states: ['Port of Spain', 'San Fernando', 'Tobago'],
    cities: ['port of spain', 'san fernando', 'chaguanas', 'arima', 'scarborough'],
    serviceRadiusKm: 75,
    categories: ['domestic-violence', 'support-counselling', 'advice-advocacy'],
    subOptions: ['immediate-safety', 'crisis-helpline', 'disaster-trauma', 'legal-protection'],
    locationText: 'Port of Spain north office, San Fernando south office, and Tobago outreach',
    hours: 'Monday to Friday 8.30am to 4.00pm, crisis phone support available',
    servicesProvidedInline:
      'Free confidential counselling for survivors of sexual and domestic violence, safety planning, and court accompaniment.',
    summary:
      'Frontline Trinidad and Tobago charity providing free trauma counselling and advocacy from centres in Port of Spain and San Fernando.',
    eligibility: [
      'Women, men, and young people affected by sexual or domestic violence.',
      'Free and confidential service.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free counselling' },
      { type: 'confidential', label: 'Strictly confidential' },
      { type: 'no-referral', label: 'No referral required' },
      { type: 'phone-online', label: 'Phone and in-person support' },
    ],
    coords: { lat: 10.6596, lng: -61.515 },
    actionHorizon: 'both',
  },
  {
    id: 'fl-latam-tt-lwc',
    name: 'Living Water Community (Food, Shelter & Migrant Aid)',
    url: 'https://lwc-tt.com/',
    organisation: 'Living Water Community',
    jurisdiction: 'local',
    jurisdictionLabel: 'Local Humanitarian Charity',
    countries: ['Trinidad and Tobago'],
    states: ['Port of Spain', 'San Fernando'],
    cities: ['port of spain', 'arima', 'chaguanas', 'san fernando', 'tunapuna'],
    serviceRadiusKm: 75,
    categories: ['food-water', 'housing-evacuation', 'everyday-needs', 'money-help'],
    subOptions: ['emergency-food', 'temporary-accommodation', 'clothing-bedding', 'emergency-bills'],
    locationText: '109 Frederick Street Port of Spain and partner community centres',
    hours: 'Monday to Friday 8.00am to 4.00pm',
    servicesProvidedInline:
      'Hot meals, emergency food hampers, temporary shelter referrals, clothing, and urgent hardship support for locals and migrants.',
    summary:
      'Port of Spain frontline charity offering daily meals, food hampers, shelter help, and urgent assistance to local and displaced families.',
    eligibility: [
      'Low-income residents, unhoused people, and asylum seekers in Trinidad and Tobago.',
      'Free charitable support.',
    ],
    accessFeatures: [
      { type: 'free', label: 'Free humanitarian support' },
      { type: 'no-referral', label: 'Walk-in support available' },
      { type: 'multilingual', label: 'English and Spanish support' },
    ],
    coords: { lat: 10.6549, lng: -61.5086 },
    actionHorizon: 'both',
  },
];
