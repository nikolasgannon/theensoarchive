import type { ReliefCategory } from '../types';

/**
 * Ordered by urgency so immediate survival and personal safety appear first:
 * Row 1: Food & Clean Water, Housing & Shelter, Domestic & Family Violence Help
 * Row 2: Health & Wellbeing, Support & Counselling, Everyday Needs
 * Row 3: Financial Assistance, Legal & Tenant Advice, Work & Learning
 */
export const RELIEF_CATEGORIES: ReliefCategory[] = [
  {
    id: 'food-water',
    title: 'Food & Clean Water',
    sublabel: 'Free food relief, pantries, hot meals, and clean drinking water',
    subOptions: [
      {
        id: 'emergency-food',
        label: 'Free food parcels, community pantries, and hot meals',
        keywords: ['food', 'meal', 'parcel', 'pantry', 'groceries', 'nutrition', 'hunger'],
      },
      {
        id: 'drinking-water',
        label: 'Clean drinking water and safe water refill points',
        keywords: ['water', 'drinking', 'sanitation', 'wash', 'hydration', 'boil'],
      },
      {
        id: 'infant-nutrition',
        label: 'Baby formula, nappies, and special food needs',
        keywords: ['baby', 'infant', 'formula', 'child', 'nutrition'],
      },
      {
        id: 'sanitation-hygiene',
        label: 'Public toilets, handwashing, and clean-up stations',
        keywords: ['sanitation', 'toilet', 'wash', 'hygiene'],
      },
    ],
    shortTermSteps: [
      'Boil tap water for 1 minute or drink sealed bottled water if floods or pipe outages hit your area.',
      'Check local councils, food pantries, and Red Cross hubs for free food parcels, hot meals, water, and baby supplies today.',
    ],
    longTermSteps: [
      'Apply for ongoing food payments or grocery vouchers if your work, crops, or local shops were hit.',
      'Keep three days of drinking water and dry food at home, and check water tanks or wells are safe before drinking after floods go down.',
    ],
  },
  {
    id: 'housing-evacuation',
    title: 'Housing & Shelter',
    sublabel: 'Evacuation centres, homelessness support, women’s shelters, and home repairs',
    subOptions: [
      {
        id: 'evacuation-centre',
        label: 'Find an open evacuation or cool-down centre nearby',
        keywords: ['evacuation', 'shelter', 'centre', 'flood', 'cyclone', 'bushfire'],
      },
      {
        id: 'temporary-accommodation',
        label: 'Homelessness support, emergency beds, and temporary housing',
        keywords: ['accommodation', 'temporary', 'housing', 'motel', 'homeless', 'sleeping rough'],
      },
      {
        id: 'home-repairs',
        label: 'Storm clean-up, roof tarps, and home safety checks',
        keywords: ['repair', 'tarp', 'storm', 'clean-up', 'ses', 'damage', 'roof'],
      },
      {
        id: 'tenancy-displacement',
        label: 'Rent relief and help if storm damage made your home unsafe',
        keywords: ['tenancy', 'rental', 'eviction', 'landlord', 'bond'],
      },
    ],
    shortTermSteps: [
      'Leave early if local warnings tell you to evacuate, and check in with an open shelter or homelessness helpline if you need a safe bed tonight.',
      'Take clear photos and videos of any storm or flood damage before moving furniture or cleaning up.',
    ],
    longTermSteps: [
      'Check government repair grants, rent help, and your tenant rights before signing a new lease or repair deal.',
      'Ask local housing services about longer-term housing help if rising costs or storm damage made your home unsafe.',
    ],
  },
  {
    id: 'domestic-violence',
    title: 'Domestic & Family Violence Help',
    sublabel: 'Safe women’s and family shelters, confidential helplines, and safety planning',
    subOptions: [
      {
        id: 'immediate-safety',
        label: 'Free 24/7 confidential helpline and immediate safety plan',
        keywords: ['unsafe', 'abuse', 'violence', 'safety', 'hotline', 'crisis'],
      },
      {
        id: 'safe-refuge',
        label: 'Women’s shelters, DV refuges, and safe emergency stays',
        keywords: ['refuge', 'shelter', 'relocation', 'escape', 'safe house', 'women'],
      },
      {
        id: 'legal-protection',
        label: 'Protection orders and free family law help',
        keywords: ['protection', 'legal', 'court', 'order', 'advocate'],
      },
    ],
    shortTermSteps: [
      'High stress, heat, and being stuck indoors during severe weather can make home unsafe. If you are in danger right now, call your local emergency number or a confidential 24/7 helpline.',
      'Ask a family violence service or shelter worker about safe, separate women’s or family refuges instead of a general evacuation hall.',
    ],
    longTermSteps: [
      'Connect with free legal aid or a family violence worker for protection orders, safe housing transfers, and money support.',
      'Ask for ongoing free counselling and safe longer-term housing options for you and your children.',
    ],
  },
  {
    id: 'health-wellbeing',
    title: 'Health & Wellbeing',
    sublabel: 'First aid, free clinics, lost medicine, and disability support',
    subOptions: [
      {
        id: 'emergency-prescriptions',
        label: 'Emergency medicine refills and lost scripts',
        keywords: ['medicine', 'prescription', 'pharmacy', 'insulin', 'inhaler'],
      },
      {
        id: 'first-aid-clinics',
        label: 'Free clinics, nurses, first aid, and urgent care',
        keywords: ['clinic', 'doctor', 'first aid', 'medical', 'injury', 'nurse'],
      },
      {
        id: 'heat-smoke-health',
        label: 'Heatstroke, floodwater cuts, mould, and bushfire smoke help',
        keywords: ['heatwave', 'smoke', 'floodwater', 'mould', 'respiratory', 'health'],
      },
      {
        id: 'disability-medical-power',
        label: 'Wheelchair access, disability support, and power for medical gear',
        keywords: ['disability', 'oxygen', 'power', 'medical equipment', 'accessible', 'wheelchair'],
      },
    ],
    shortTermSteps: [
      'Go to an urgent clinic or Red Cross first-aid post for injuries, heat exhaustion, smoke trouble, or cuts touched by floodwater.',
      'Ask any open chemist or public health line for emergency refills of insulin, inhalers, or daily medicine.',
    ],
    longTermSteps: [
      'See a doctor if coughs, skin rashes, stomach bugs, or mould-related breathing issues show up in the weeks after floods.',
      'Register medical power needs (like oxygen or dialysis machines) with your power company before the next storm or heatwave.',
    ],
  },
  {
    id: 'support-counselling',
    title: 'Support & Counselling',
    sublabel: 'Free 24/7 helplines, mental health care, and neighbours checking in',
    subOptions: [
      {
        id: 'crisis-helpline',
        label: 'Free 24/7 crisis phone and text support',
        keywords: ['crisis', 'helpline', '24/7', 'lifeline', 'distress', 'suicide'],
      },
      {
        id: 'disaster-trauma',
        label: 'Stress, grief, and mental health support after severe weather',
        keywords: ['trauma', 'psychosocial', 'mental health', 'grief', 'anxiety'],
      },
      {
        id: 'youth-family-support',
        label: 'Support for kids, young people, and stressed families',
        keywords: ['children', 'youth', 'family', 'parents', 'school'],
      },
      {
        id: 'community-hubs',
        label: 'Local drop-in centres and neighbour check-ins',
        keywords: ['recovery hub', 'community', 'peer', 'outreach'],
      },
    ],
    shortTermSteps: [
      'Call or text a free 24/7 helpline if stress, panic, or family tension feels too heavy right now.',
      'Check in on older neighbours, friends, and people living alone during heatwaves, power cuts, or evacuations.',
    ],
    longTermSteps: [
      'Reach out to local clinics or free counsellors in the weeks ahead. Exhaustion and stress often hit after the storm passes.',
      'Lean on local community centres and neighbour groups so you are not carrying recovery on your own.',
    ],
  },
  {
    id: 'everyday-needs',
    title: 'Everyday Needs',
    sublabel: 'Clothes, free showers, laundry, phone charging, and lost IDs',
    subOptions: [
      {
        id: 'clothing-bedding',
        label: 'Free clothes, warm blankets, and bedding',
        keywords: ['clothes', 'clothing', 'blanket', 'bedding', 'shoes'],
      },
      {
        id: 'showers-laundry',
        label: 'Free showers, washing machines, and phone charging',
        keywords: ['shower', 'laundry', 'charging', 'power', 'hygiene'],
      },
      {
        id: 'hygiene-packs',
        label: 'Toiletries, period products, nappies, and soap',
        keywords: ['toiletries', 'hygiene', 'sanitary', 'nappies', 'soap'],
      },
      {
        id: 'documents-id',
        label: 'Replacing lost IDs, birth certificates, and key papers',
        keywords: ['id', 'passport', 'documents', 'records', 'birth certificate'],
      },
    ],
    shortTermSteps: [
      'Pick up dry clothes, blankets, nappies, and toiletries from local relief hubs, charities, or Red Cross centres.',
      'Find free local showers, mobile laundry vans, and places to charge phones or medical devices.',
    ],
    longTermSteps: [
      'Ask government offices to replace lost IDs, birth certificates, or school papers for free after a flood or fire.',
      'Save clear photos of your key IDs and insurance papers on your phone or with a trusted friend.',
    ],
  },
  {
    id: 'money-help',
    title: 'Financial Assistance',
    sublabel: 'Emergency payments, bill pauses, rent stress, and free financial advice',
    subOptions: [
      {
        id: 'disaster-grants',
        label: 'Government disaster payments and emergency grants',
        keywords: ['grant', 'payment', 'disaster', 'recovery', 'allowance', 'fema'],
      },
      {
        id: 'emergency-bills',
        label: 'Help with urgent food, rent, power, and water bills',
        keywords: ['cash', 'bills', 'electricity', 'gas', 'hardship', 'voucher'],
      },
      {
        id: 'financial-counselling',
        label: 'Free financial counselling and help pausing debts',
        keywords: ['debt', 'financial', 'counselling', 'mortgage', 'loan'],
      },
      {
        id: 'small-business-farm',
        label: 'Support for farmers, workers, and small businesses hit by weather',
        keywords: ['farm', 'drought', 'business', 'agricultural', 'livelihood'],
      },
    ],
    shortTermSteps: [
      'Check emergency cash payments or local vouchers to cover food, fuel, rent, and basics this week.',
      'Call your power, water, phone, and bank providers right away to ask for a hardship pause on bills.',
    ],
    longTermSteps: [
      'Apply for farm, worker, or small-business recovery grants if drought, heat, or floods cut your income.',
      'Talk to a free financial counsellor to sort out ongoing bills, rent arrears, and debt without judgement.',
    ],
  },
  {
    id: 'advice-advocacy',
    title: 'Legal & Tenant Advice',
    sublabel: 'Free legal help, tenant rights, and insurance disputes',
    subOptions: [
      {
        id: 'insurance-disputes',
        label: 'Help with storm or flood insurance claims and disputes',
        keywords: ['insurance', 'claim', 'dispute', 'flood cover', 'ombudsman'],
      },
      {
        id: 'disaster-legal-aid',
        label: 'Free legal advice and community legal centres',
        keywords: ['legal', 'lawyer', 'legal aid', 'advocacy', 'rights'],
      },
      {
        id: 'tenancy-advocacy',
        label: 'Tenant rights, rent cuts, and unfair eviction help',
        keywords: ['tenancy', 'rent', 'lease', 'housing rights'],
      },
    ],
    shortTermSteps: [
      'Keep receipts, evacuation notices, and dated photos of any damage to back up insurance or rent requests.',
      'Speak with a free legal service before signing away rights or agreeing to rushed repair deals.',
    ],
    longTermSteps: [
      'Challenge unfair insurance refusals, sudden rent hikes, or evictions through free legal aid or tenant unions.',
      'Get free legal help to replace lost property papers, sort out work disputes, or check your rights.',
    ],
  },
  {
    id: 'work-learning',
    title: 'Work & Learning',
    sublabel: 'Lost shifts, school support, and local recovery volunteering',
    subOptions: [
      {
        id: 'employment-loss',
        label: 'Help if severe weather cost you shifts, work, or income',
        keywords: ['work', 'job', 'employment', 'income', 'stand down'],
      },
      {
        id: 'school-learning',
        label: 'School support, study help, and youth services',
        keywords: ['school', 'education', 'learning', 'students', 'study'],
      },
      {
        id: 'volunteer-recovery',
        label: 'Local volunteer groups and neighbours helping neighbours',
        keywords: ['community', 'volunteer', 'resilience', 'recovery', 'neighbourhood'],
      },
    ],
    shortTermSteps: [
      'Let your workplace, school, or uni know as soon as storms, heat, or power outages affect your safety or travel.',
      'Check council and local community hubs for safe clean-up groups and neighbours sharing meals, rides, or tools.',
    ],
    longTermSteps: [
      'Look into income payments or retraining support if drought, heat, or floods hit your job or local industry.',
      'Stay linked in with local neighbour groups so your street is ready to look out for each other next season.',
    ],
  },
];
