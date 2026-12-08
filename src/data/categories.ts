import type { ReliefCategory } from '../types';

export const RELIEF_CATEGORIES: ReliefCategory[] = [
  {
    id: 'food-water',
    title: 'Food & Clean Water',
    sublabel: 'Emergency food relief, clean drinking water, and sanitation',
    subOptions: [
      {
        id: 'emergency-food',
        label: 'Emergency food parcels and hot meals',
        keywords: ['food', 'meal', 'parcel', 'pantry', 'groceries', 'nutrition', 'hunger'],
      },
      {
        id: 'drinking-water',
        label: 'Safe drinking water and water purification',
        keywords: ['water', 'drinking', 'sanitation', 'wash', 'hydration', 'boil'],
      },
      {
        id: 'infant-nutrition',
        label: 'Baby formula, infant supplies, and special diets',
        keywords: ['baby', 'infant', 'formula', 'child', 'nutrition'],
      },
      {
        id: 'sanitation-hygiene',
        label: 'Emergency toilets, handwashing, and sanitation stations',
        keywords: ['sanitation', 'toilet', 'wash', 'hygiene'],
      },
    ],
    shortTermSteps: [
      'Boil tap water for at least 1 minute or use sealed bottled water if local floodwaters or mains outages affect supply.',
      'Check municipal or Red Cross distribution points for same-day food parcels, drinking water tankers, and infant supplies.',
    ],
    longTermSteps: [
      'Apply for ongoing government household food stipends or social protection cards if crops, wages, or markets are disrupted.',
      'Restock a 72-hour home water and dry-food reserve and inspect water tanks or wells for contamination after floods recede.',
    ],
  },
  {
    id: 'housing-evacuation',
    title: 'Housing & Evacuation',
    sublabel: 'Evacuation centres, emergency shelter, and housing issues',
    subOptions: [
      {
        id: 'evacuation-centre',
        label: 'Find an open evacuation or relief centre nearby',
        keywords: ['evacuation', 'shelter', 'centre', 'flood', 'cyclone', 'bushfire'],
      },
      {
        id: 'temporary-accommodation',
        label: 'Emergency or temporary accommodation after storm damage',
        keywords: ['accommodation', 'temporary', 'housing', 'motel', 'homeless'],
      },
      {
        id: 'home-repairs',
        label: 'Storm clean-up, tarping, and home safety checks',
        keywords: ['repair', 'tarp', 'storm', 'clean-up', 'ses', 'damage', 'roof'],
      },
      {
        id: 'tenancy-displacement',
        label: 'Help if your rental home is uninhabitable',
        keywords: ['rental', 'tenancy', 'landlord', 'uninhabitable', 'eviction'],
      },
    ],
    shortTermSteps: [
      'Follow local civil defence or municipal evacuation orders early and register your household at the nearest official shelter.',
      'Take clear photos and videos of storm or flood damage before moving furniture or starting clean-up.',
    ],
    longTermSteps: [
      'Check government home-repair grants, temporary rent relief, and tenancy rights before signing repair or lease agreements.',
      'Ask local authorities about flood-resilient repairs, drainage clearing, or relocation assistance for high-risk areas.',
    ],
  },
  {
    id: 'money-help',
    title: 'Money Help',
    sublabel: 'Disaster recovery grants, emergency funds, and financial assistance',
    subOptions: [
      {
        id: 'disaster-grants',
        label: 'Government disaster recovery payments and grants',
        keywords: ['grant', 'payment', 'disaster', 'recovery', 'allowance', 'fema'],
      },
      {
        id: 'emergency-bills',
        label: 'Emergency cash relief for essentials and utility bills',
        keywords: ['cash', 'bills', 'electricity', 'gas', 'hardship', 'voucher'],
      },
      {
        id: 'financial-counselling',
        label: 'Free financial counselling and debt hardship support',
        keywords: ['debt', 'financial', 'counselling', 'mortgage', 'loan'],
      },
      {
        id: 'small-business-farm',
        label: 'Primary producer, drought, and small business recovery funds',
        keywords: ['farm', 'drought', 'business', 'agricultural', 'livelihood'],
      },
    ],
    shortTermSteps: [
      'Check emergency government disaster payments or municipal cash relief designed to cover food, fuel, and immediate essentials.',
      'Contact utility providers and banks right away to request emergency hardship pauses on power, water, or loan bills.',
    ],
    longTermSteps: [
      'Apply for agricultural drought or flood recovery loans, seed and livestock replacement programmes, or small-business grants.',
      'Speak with a free financial counsellor or social welfare office to map out multi-month recovery budgets and debt relief.',
    ],
  },
  {
    id: 'support-counselling',
    title: 'Support & Counselling',
    sublabel: 'Mental health support, crisis counselling, and community recovery',
    subOptions: [
      {
        id: 'crisis-helpline',
        label: '24/7 crisis telephone and text counselling',
        keywords: ['crisis', 'helpline', '24/7', 'lifeline', 'distress', 'suicide'],
      },
      {
        id: 'disaster-trauma',
        label: 'Disaster trauma and psychosocial recovery support',
        keywords: ['trauma', 'psychosocial', 'mental health', 'grief', 'anxiety'],
      },
      {
        id: 'youth-family-support',
        label: 'Support for children, young people, and parents after emergencies',
        keywords: ['children', 'youth', 'family', 'parents', 'school'],
      },
      {
        id: 'community-hubs',
        label: 'Local recovery hubs and peer support check-ins',
        keywords: ['recovery hub', 'community', 'peer', 'outreach'],
      },
    ],
    shortTermSteps: [
      'Call a free 24/7 crisis or psychosocial support helpline if shock, panic, or exhaustion feels overwhelming.',
      'Check in on older neighbours, children, and people living alone during prolonged heatwaves, blackouts, or evacuations.',
    ],
    longTermSteps: [
      'Connect with community health clinics or trauma-informed counselling in the weeks after a disaster when delayed stress surfaces.',
      'Join local neighbourhood recovery groups to share practical updates and steady support through rebuilding.',
    ],
  },
  {
    id: 'domestic-violence',
    title: 'Domestic & Family Violence Help',
    sublabel: 'Feeling unsafe, experiencing violence or abuse from a partner or family member',
    subOptions: [
      {
        id: 'immediate-safety',
        label: 'Immediate confidential safety planning and crisis hotline',
        keywords: ['unsafe', 'abuse', 'violence', 'safety', 'hotline', 'crisis'],
      },
      {
        id: 'safe-refuge',
        label: 'Safe crisis refuge and emergency relocation during disasters',
        keywords: ['refuge', 'shelter', 'relocation', 'escape', 'safe house'],
      },
      {
        id: 'legal-protection',
        label: 'Protection orders and confidential family law advice',
        keywords: ['protection', 'legal', 'court', 'order', 'advocate'],
      },
    ],
    shortTermSteps: [
      'If you are in immediate danger, call your local emergency number or a confidential family violence hotline for rapid safety planning.',
      'Ask emergency shelter coordinators or women and family services about safe, separate crisis refuge options.',
    ],
    longTermSteps: [
      'Connect with free public legal defence or family advocacy services for protection orders, safe housing transfers, and financial independence.',
      'Ask a specialist caseworker for ongoing trauma counselling and safe long-term accommodation pathways.',
    ],
  },
  {
    id: 'everyday-needs',
    title: 'Everyday Needs',
    sublabel: 'Clothes, showers, hygiene supplies, and essential items',
    subOptions: [
      {
        id: 'clothing-bedding',
        label: 'Emergency clothing, blankets, and bedding',
        keywords: ['clothes', 'clothing', 'blanket', 'bedding', 'shoes'],
      },
      {
        id: 'showers-laundry',
        label: 'Showers, laundry facilities, and power charging points',
        keywords: ['shower', 'laundry', 'charging', 'power', 'hygiene'],
      },
      {
        id: 'hygiene-packs',
        label: 'Toiletries, sanitary products, and family hygiene kits',
        keywords: ['toiletries', 'hygiene', 'sanitary', 'nappies', 'soap'],
      },
      {
        id: 'documents-id',
        label: 'Replacing lost identification and essential records',
        keywords: ['id', 'passport', 'documents', 'records', 'birth certificate'],
      },
    ],
    shortTermSteps: [
      'Pick up dry clothing, blankets, nappies, and family hygiene kits from Red Cross or municipal relief centres.',
      'Locate community charging points, public showers, and safe storage for essential medications and papers.',
    ],
    longTermSteps: [
      'Request fee-waived replacements for lost national IDs, birth certificates, property deeds, or school records through civil registry offices.',
      'Store digital photos of vital IDs and insurance papers securely so future emergencies are easier to navigate.',
    ],
  },
  {
    id: 'health-wellbeing',
    title: 'Health & Wellbeing',
    sublabel: 'First aid, doctors, clinics, emergency prescriptions, and medical support',
    subOptions: [
      {
        id: 'emergency-prescriptions',
        label: 'Emergency medicine refills and lost prescriptions',
        keywords: ['medicine', 'prescription', 'pharmacy', 'insulin', 'inhaler'],
      },
      {
        id: 'first-aid-clinics',
        label: 'Mobile medical clinics, first aid, and urgent care',
        keywords: ['clinic', 'doctor', 'first aid', 'medical', 'injury', 'nurse'],
      },
      {
        id: 'heat-smoke-health',
        label: 'Heatwave, floodwater infection, and smoke inhalation advice',
        keywords: ['heatwave', 'smoke', 'floodwater', 'mould', 'respiratory', 'health'],
      },
      {
        id: 'disability-medical-power',
        label: 'Medical equipment power support and disability health services',
        keywords: ['disability', 'oxygen', 'power', 'medical equipment', 'accessible'],
      },
    ],
    shortTermSteps: [
      'Seek urgent care or mobile Red Cross clinics for injuries, heat exhaustion, smoke inhalation, or floodwater skin infections.',
      'Ask a local pharmacy or public health line for emergency refills of insulin, inhalers, or daily prescriptions.',
    ],
    longTermSteps: [
      'Watch for post-flood waterborne illnesses, mosquito-borne fevers, and damp mould respiratory symptoms over the following weeks.',
      'Register medical-equipment power needs with your local clinic or electricity distributor ahead of future severe weather.',
    ],
  },
  {
    id: 'advice-advocacy',
    title: 'Advice & Advocacy',
    sublabel: 'Legal help, tenancy rights, insurance disputes, and representation',
    subOptions: [
      {
        id: 'insurance-disputes',
        label: 'Disaster insurance claims, assessments, and dispute help',
        keywords: ['insurance', 'claim', 'dispute', 'flood cover', 'ombudsman'],
      },
      {
        id: 'disaster-legal-aid',
        label: 'Free disaster legal advice and community legal centres',
        keywords: ['legal', 'lawyer', 'legal aid', 'advocacy', 'rights'],
      },
      {
        id: 'tenancy-advocacy',
        label: 'Tenancy rights, rent reductions, and lease termination advice',
        keywords: ['tenancy', 'rent', 'lease', 'housing rights'],
      },
    ],
    shortTermSteps: [
      'Save receipts, official evacuation notices, and dated photos of any damage to support future aid or insurance claims.',
      'Contact free public legal defence or ombudsman services before signing waivers or urgent repair contracts.',
    ],
    longTermSteps: [
      'Challenge denied insurance claims, unfair evictions, or delayed disaster assistance through national human rights or legal aid offices.',
      'Seek legal support for lost land titles, business lease disputes, or cross-border documentation issues.',
    ],
  },
  {
    id: 'work-learning',
    title: 'Work, Learning & Community',
    sublabel: 'Employment support, skills, and local community recovery groups',
    subOptions: [
      {
        id: 'employment-loss',
        label: 'Support if severe weather has disrupted your work or income',
        keywords: ['work', 'job', 'employment', 'income', 'stand down'],
      },
      {
        id: 'school-learning',
        label: 'School continuity, study resources, and youth programmes',
        keywords: ['school', 'education', 'learning', 'students', 'study'],
      },
      {
        id: 'volunteer-recovery',
        label: 'Local recovery committees and community resilience groups',
        keywords: ['community', 'volunteer', 'resilience', 'recovery', 'neighbourhood'],
      },
    ],
    shortTermSteps: [
      'Tell your employer, school, or university as soon as severe weather disrupts travel, power, or workplace safety.',
      'Check municipal and Red Cross channels for verified local volunteer clean-up shifts and safe community hubs.',
    ],
    longTermSteps: [
      'Explore government income-support payments, agricultural retraining, or livelihood recovery grants if your sector was hit by drought or floods.',
      'Join local community resilience committees to strengthen early warnings and neighbourhood preparedness before the next season.',
    ],
  },
];
