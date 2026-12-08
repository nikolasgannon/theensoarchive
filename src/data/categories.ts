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
  },
];
