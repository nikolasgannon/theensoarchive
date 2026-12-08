import type { EnsoTopic, RegionalRiskProfile } from '../types';
import noaaOniData from './sources/noaa_oni.json';

export interface NoaaOniReading {
  season: string;
  year: number;
  totalSST: number;
  anomaly: number;
  phase: string;
}

export interface NoaaOniSummary {
  source: string;
  sourceUrl: string;
  latest: NoaaOniReading | null;
  recent24: NoaaOniReading[];
  historyCount: number;
}

export const NOAA_ONI_SUMMARY = noaaOniData as NoaaOniSummary;

export const ENSO_TOPICS: EnsoTopic[] = [
  {
    id: 'el-nino',
    title: 'El Niño',
    summary: 'Extreme warming of the tropical Pacific driving the 2026–27 El Niño and severe global floods, drought, heat, and storm stress.',
    sections: [
      {
        heading: 'Why the 2026–27 El Niño is hitting communities hard',
        paragraphs: [
          'Official NOAA Oceanic Niño Index tracking places the current El Niño among the strongest events on record. Major El Niño peaks do not end when ocean temperatures crest. Because heat stored in the Pacific cascades through river basins, soil moisture, hydroelectric reservoirs, crops, and regional weather systems for months afterwards, the heaviest human and economic disruption often rolls straight into the following year.',
          'Preparing both for immediate emergencies today and for longer-term recovery over the coming months gives households and local communities a far stronger chance to stay safe and rebuild.',
        ],
      },
      {
        heading: 'How El Niño develops in the Pacific',
        paragraphs: [
          'El Niño occurs when the easterly trade winds across the equatorial Pacific Ocean weaken or reverse. Under normal conditions, these winds push warm surface water westward towards Indonesia and northern Australia while drawing cool, nutrient-rich water up along the South American coast.',
          'When trade winds relax, warm water flows back eastward across the central and eastern tropical Pacific. This shift deepens the thermocline near Peru and Ecuador, raises sea surface temperatures by 0.5°C or more above average for sustained periods, and weakens the atmospheric Walker Circulation.',
        ],
      },
      {
        heading: 'Why severe weather hits differently in every locality',
        paragraphs: [
          'Because tropical thunderstorms follow the warmest ocean water, deep atmospheric convection shifts from the western Pacific into the central and eastern Pacific. This rearranges jet streams across both hemispheres, redirecting storm tracks thousands of kilometres away.',
          'Local geography decides how El Niño actually feels on the ground. In a country like Ecuador, warm coastal water can drive torrential rain, river flooding, and landslides along the Pacific coast at the exact same time Andean highlands and eastern basins suffer drought, falling hydroelectric reservoirs, and power cuts.',
          'Even in drought-affected regions and major cities across Australia, Southern Africa, and Asia, dry seasons do not remove flood risk. When heavy downpours hit sun-baked, compacted soil or urban concrete after months of dry weather, water cannot soak in and rapidly turns into flash flooding.',
        ],
      },
      {
        heading: 'Climate change amplification',
        paragraphs: [
          'Global ocean warming raises the baseline temperature on which every El Niño event forms. Warmer air holds roughly 7% more water vapour for every 1°C of warming, turning El Niño rainfall bands into heavier downpours while driving faster soil moisture evaporation and harsher flash droughts in drying regions.',
        ],
      },
    ],
  },
  {
    id: 'la-nina',
    title: 'La Niña',
    summary: 'Cooling of the eastern tropical Pacific that fuels heavier monsoons and tropical cyclones.',
    sections: [
      {
        heading: 'How La Niña strengthens Pacific circulation',
        paragraphs: [
          'La Niña is the cool phase of the El Niño–Southern Oscillation. Stronger-than-normal easterly trade winds accelerate across the equatorial Pacific, piling unusually warm water around northern Australia, Papua New Guinea, Indonesia, and the Philippines while intensifying cold upwelling off Peru and Chile.',
          'The strengthened Walker Circulation drives vigorous rising air over the Maritime Continent and western Pacific, creating persistent low atmospheric pressure and abundant atmospheric moisture over eastern Asia, Australasia, and northern South America.',
        ],
      },
      {
        heading: 'Floods, cyclones, and drought patterns',
        paragraphs: [
          'During La Niña, western Pacific nations and eastern Australia face heightened risk of multi-day rainfall events, saturated river catchments, widespread flooding, and increased tropical cyclone activity. In the Atlantic basin, reduced vertical wind shear also allows more hurricanes to develop and intensify.',
          'At the same time, regions along the Horn of Africa, southern South America, and the southern United States frequently experience below-average rainfall, agricultural stress, and extended dry spells.',
        ],
      },
      {
        heading: 'Compound hazards in a warmer climate',
        paragraphs: [
          'Multi-year La Niña events can leave catchments waterlogged across successive seasons, meaning even moderate storm fronts trigger major riverine floods. Rising sea levels also increase the coastal reach of storm surge during La Niña-fuelled tropical cyclones and east coast lows.',
        ],
      },
    ],
  },
  {
    id: 'enso-neutral',
    title: 'ENSO-Neutral',
    summary: 'Near-average Pacific temperatures where local weather and other climate drivers dominate.',
    sections: [
      {
        heading: 'What ENSO-Neutral means for global weather',
        paragraphs: [
          'ENSO-Neutral occurs when sea surface temperatures in the central and eastern tropical Pacific remain close to their long-term average (typically within ±0.5°C of baseline in the Niño 3.4 region) and trade winds blow near typical strength.',
          'Neutral does not mean calm or risk-free weather. Without a strong Pacific push in either direction, seasonal rainfall and temperature patterns become harder to predict months ahead, and severe weather is driven more strongly by regional climate modes.',
        ],
      },
      {
        heading: 'Other ocean and atmospheric drivers',
        paragraphs: [
          'During neutral periods, phenomena such as the Indian Ocean Dipole (IOD), the Southern Annular Mode (SAM), the Madden–Julian Oscillation (MJO), and local sea surface temperature anomalies play a larger role in shaping rainfall, heatwaves, and storm behaviour.',
          'Quiet periods between big events are the best time to get ready, check on neighbours, clear drains and gutters, check insurance, and note down accessible local shelters before the next severe season arrives.',
        ],
      },
    ],
  },
  {
    id: 'climate-intensification',
    title: 'Climate Intensification',
    summary: 'How rising greenhouse gases supercharge El Niño and La Niña weather extremes.',
    sections: [
      {
        heading: 'A warmer ocean changes ENSO behaviour',
        paragraphs: [
          'The oceans have absorbed more than 90% of excess heat trapped by human greenhouse gas emissions. Climate observations and peer-reviewed modelling indicate that background ocean warming increases the likelihood of stronger swings between extreme El Niño and extreme La Niña events.',
          'Higher sea surface temperatures supply greater latent heat energy to passing weather systems, allowing tropical cyclones to undergo rapid intensification closer to populated coastlines and lengthening heatwave seasons across every continent.',
        ],
      },
      {
        heading: 'Heavier rain and faster-developing droughts',
        paragraphs: [
          'Under the Clausius–Clapeyron relationship, a warmer atmosphere holds more moisture before saturating. When ENSO steers moisture-laden air onto land, hourly rainfall rates can overwhelm stormwater infrastructure built for twentieth-century averages, producing sudden flash flooding.',
          'Conversely, when ENSO shifts rain away from a region, higher air temperatures pull moisture from soils and vegetation much more rapidly. This accelerates drought onset, dries bushland fuels earlier in the season, and stretches emergency relief capacity.',
        ],
      },
      {
        heading: 'How severe weather folds into everyday life',
        paragraphs: [
          'Extreme weather does not stay in a separate box from daily life. When floods, heatwaves, or drought hit, they fold straight into rent stress, lost work, higher food prices, power outages, and crowded temporary housing, and those everyday pressures make every storm harder to survive.',
          'Community experience and research consistently show that domestic and family violence, housing loss and homelessness, food pressure, and health strain rise during and after major weather events. At the same time, families, friends, and neighbours end up pulling together to look after one another. Having wheelchair-accessible shelters, women’s and domestic violence refuges, homelessness services, and local food relief easy to find is part of weather relief itself.',
        ],
      },
    ],
  },
];

export const REGIONAL_RISK_PROFILES: RegionalRiskProfile[] = [
  {
    regionName: 'Australia',
    countries: ['Australia'],
    elNino:
      'In Australia, El Niño often brings hotter, drier winter and spring seasons, severe heatwaves, and elevated bushfire risk across eastern and northern states. Local impacts still vary sharply, and when sudden intense storms hit baked-dry soil or urban concrete in cities and regional towns, flash flooding can still happen rapidly.',
    laNina:
      'In Australia, La Niña brings above-average rainfall across eastern, central, and northern regions, heightened risk of major river flooding in New South Wales, Queensland, and Victoria, more frequent East Coast Lows, and elevated tropical cyclone activity along northern coastlines.',
    ensoNeutral:
      'During ENSO-Neutral periods, Australian seasonal weather is heavily influenced by the Indian Ocean Dipole, the Southern Annular Mode, and local Tasman and Coral Sea warmth. Flash flooding, severe thunderstorms, and summer heatwaves can still occur rapidly.',
    climateIntensification:
      'Across Australia, long-term warming of roughly 1.5°C since 1910 means El Niño heatwaves reach higher peaks, soils dry out faster, and sudden downpours deliver heavier short-duration rain onto both dry ground and saturated catchments.',
  },
  {
    regionName: 'Ecuador',
    countries: ['Ecuador'],
    elNino:
      'Because Ecuador sits directly across the eastern equatorial Pacific and the Andes, El Niño hits different regions in opposite ways at the same time. Coastal provinces (Guayas, Manabí, Esmeraldas, El Oro, and Los Ríos) face intense rain, overflowing rivers, and landslides, while Andean highlands and eastern watersheds can suffer severe drought, crop stress, low hydroelectric reservoirs, and rolling power cuts.',
    laNina:
      'During La Niña, cooler coastal waters often bring drier spells along parts of coastal Ecuador while shifting heavy rainfall into Andean valleys and Amazon foothills, where steep terrain still carries high landslide and flash-flood risk.',
    ensoNeutral:
      'In ENSO-Neutral phases, localised eastern Pacific warmth (sometimes called a coastal El Niño) and Andean convective storms can still trigger sudden coastal floods, mudslides, or dry-season water shortages across Ecuador.',
    climateIntensification:
      'Rising ocean and mountain temperatures intensify coastal downpours during warm Pacific phases while accelerating Andean glacier loss and drying upland catchments during dry spells.',
  },
  {
    regionName: 'New Zealand & Southwest Pacific',
    countries: [
      'New Zealand',
      'Fiji',
      'Papua New Guinea',
      'Samoa',
      'Tonga',
      'Vanuatu',
      'Solomon Islands',
      'Kiribati',
      'Tuvalu',
      'New Caledonia',
      'Cook Islands',
      'Niue',
      'Nauru',
      'Marshall Islands',
      'Micronesia',
      'Palau',
      'American Samoa',
      'French Polynesia',
      'Tokelau',
      'Wallis and Futuna',
    ],
    elNino:
      'Across New Zealand and the Southwest Pacific, El Niño strengthens westerly winds over New Zealand (bringing drier conditions in the east and wetter conditions in the west) while increasing drought risk in Papua New Guinea, Fiji, and Vanuatu, and shifting tropical cyclone tracks eastward towards Samoa, Tonga, and the Cook Islands.',
    laNina:
      'La Niña brings warmer northeasterly airflow and heavy rain risk to northern and eastern New Zealand, higher sea levels and coastal inundation across western Pacific island nations, and increased tropical cyclone risk near Fiji, Vanuatu, and the Solomon Islands.',
    ensoNeutral:
      'During ENSO-Neutral periods, South Pacific Convergence Zone shifts and ex-tropical cyclones remain key drivers of intense rain, coastal swells, and agricultural dry spells across New Zealand and Pacific Island states.',
    climateIntensification:
      'Rising sea levels compound king tides and storm surge across low-lying Pacific atolls, while warmer seas surrounding New Zealand intensify atmospheric rivers capable of delivering severe regional flooding.',
  },
  {
    regionName: 'Southeast & East Asia',
    countries: [
      'Philippines',
      'Indonesia',
      'Malaysia',
      'Singapore',
      'Thailand',
      'Viet Nam',
      'Cambodia',
      'Laos',
      'Myanmar',
      'Brunei Darussalam',
      'Timor-Leste',
      'Japan',
      'Korea (South)',
      'Korea (North)',
      'China',
      'Taiwan',
      'Hong Kong',
      'Macao',
    ],
    elNino:
      'Across Southeast Asia, El Niño frequently delays monsoon onset, drives prolonged drought and peatland fire haze in Indonesia and Malaysia, strains rice and water supplies in the Philippines and Viet Nam, and shifts Western Pacific typhoon genesis further east so storms have longer ocean tracks to intensify.',
    laNina:
      'La Niña strengthens monsoon rains across Indonesia, Malaysia, Viet Nam, and the Philippines, elevating landslide and urban flood hazards while steering more frequent tropical cyclones across the Philippine Sea and South China Sea.',
    ensoNeutral:
      'In ENSO-Neutral seasons, the East Asian and Southeast Asian monsoons, regional ocean warmth, and Madden–Julian Oscillation pulses still generate severe typhoons, riverine flooding, and urban heat stress.',
    climateIntensification:
      'Warmer western Pacific waters increase peak typhoon wind speeds and coastal rainfall totals, while rising urban temperatures heighten heat-health risks during El Niño dry spells.',
  },
  {
    regionName: 'South Asia',
    countries: ['India', 'Bangladesh', 'Pakistan', 'Sri Lanka', 'Nepal', 'Bhutan', 'Maldives', 'Afghanistan'],
    elNino:
      'In South Asia, El Niño is historically associated with weaker southwest monsoon rainfall across parts of India and Pakistan, elevated pre-monsoon heatwave severity, and agricultural drought stress, though Indian Ocean Dipole behaviour can modify local rainfall.',
    laNina:
      'La Niña often enhances southwest monsoon rainfall across India, Bangladesh, Nepal, and Pakistan, increasing river basin flood risk along the Ganges, Brahmaputra, and Indus systems as well as cyclone rainfall in the Bay of Bengal.',
    ensoNeutral:
      'During ENSO-Neutral conditions, monsoon depressions, Himalayan snowmelt, and Bay of Bengal or Arabian Sea cyclones remain primary causes of severe flooding and extreme heat.',
    climateIntensification:
      'Background warming increases the frequency of dangerous wet-bulb heatwaves across South Asia and intensifies short bursts of extreme monsoon rain that cause flash flooding and landslides.',
  },
  {
    regionName: 'Western & Northern South America',
    countries: ['Peru', 'Chile', 'Colombia', 'Bolivia', 'Venezuela', 'Brazil', 'Argentina', 'Uruguay', 'Paraguay', 'Guyana', 'Suriname', 'French Guiana'],
    elNino:
      'Across South America, El Niño creates sharp local contrasts. Coastal Peru, southern Brazil, Uruguay, and northern Argentina often face heavy rainfall, river flooding, and landslides, while Colombia, parts of the Amazon, and the Bolivian and Peruvian Altiplano can experience severe drought, water rationing, wildfires, and sudden flash floods when rain hits baked-dry ground.',
    laNina:
      'La Niña typically brings drier conditions to coastal Peru, central Chile, southern Brazil, and Argentina, while driving heavy rainfall and flood risk across Colombia, Venezuela, and northern Amazonia.',
    ensoNeutral:
      'During ENSO-Neutral periods, Atlantic sea surface temperatures, Andean weather fronts, and coastal El Niño pulses (localized warming off Peru) can still generate high-impact floods and drought.',
    climateIntensification:
      'Warming across the Andes accelerates glacier retreat, reduces dry-season water buffers, and amplifies both Amazon drought severity and extreme coastal downpours.',
  },
  {
    regionName: 'North & Central America and the Caribbean',
    countries: [
      'United States',
      'Canada',
      'Mexico',
      'Guatemala',
      'Honduras',
      'El Salvador',
      'Nicaragua',
      'Costa Rica',
      'Panama',
      'Belize',
      'Cuba',
      'Jamaica',
      'Haiti',
      'Dominican Republic',
      'Puerto Rico',
      'Bahamas',
      'Barbados',
      'Trinidad and Tobago',
    ],
    elNino:
      'Across North America, El Niño often steers a wetter southern storm track across California and the Gulf Coast while bringing milder, drier winters to western Canada and the northern United States, drought stress to Central America, and generally lower Atlantic hurricane numbers (though eastern Pacific hurricanes can strengthen).',
    laNina:
      'La Niña favours reduced wind shear in the Atlantic, increasing hurricane activity across the Caribbean and Gulf Coast, wetter conditions across the Pacific Northwest and western Canada, and persistent drought across the southwestern United States and northern Mexico.',
    ensoNeutral:
      'In ENSO-Neutral years, atmospheric rivers, Gulf of Mexico warmth, wildfire seasons, and mid-latitude severe thunderstorms remain major hazards across North and Central America.',
    climateIntensification:
      'Warming oceans fuel rapid hurricane intensification and heavier atmospheric river rainfall, while hotter summers lengthen wildfire seasons across western North America.',
  },
  {
    regionName: 'East, Southern & Horn of Africa',
    countries: [
      'Kenya',
      'Ethiopia',
      'Somalia',
      'Tanzania',
      'Uganda',
      'South Sudan',
      'Rwanda',
      'Burundi',
      'Djibouti',
      'Eritrea',
      'South Africa',
      'Mozambique',
      'Zimbabwe',
      'Zambia',
      'Malawi',
      'Madagascar',
      'Botswana',
      'Namibia',
      'Lesotho',
      'Eswatini',
      'Angola',
    ],
    elNino:
      'In Africa, El Niño frequently drives severe drought, crop failure, and water shortages across Southern Africa (including Zimbabwe, Zambia, Malawi, and South Africa), while triggering intense October–December short-rain flooding across Kenya, Somalia, Ethiopia, and Tanzania.',
    laNina:
      'La Niña raises the risk of prolonged multi-season drought across the Horn of Africa (Somalia, eastern Ethiopia, northern Kenya), while bringing heavier summer rainfall, river flooding, and heightened Southwest Indian Ocean cyclone impacts across Mozambique, Madagascar, and eastern South Africa.',
    ensoNeutral:
      'During ENSO-Neutral periods, the Indian Ocean Dipole and regional tropical cyclones remain critical triggers of flooding and dry spells across East and Southern Africa.',
    climateIntensification:
      'Higher background temperatures intensify evaporation during droughts across East and Southern Africa and boost rainfall intensity when tropical cyclones make landfall along the Indian Ocean coast.',
  },
  {
    regionName: 'Europe & North Atlantic',
    countries: [
      'United Kingdom',
      'Ireland',
      'France',
      'Germany',
      'Spain',
      'Portugal',
      'Italy',
      'Greece',
      'Netherlands',
      'Belgium',
      'Switzerland',
      'Austria',
      'Poland',
      'Sweden',
      'Norway',
      'Denmark',
      'Finland',
      'Czechia',
      'Romania',
      'Hungary',
      'Croatia',
      'Ukraine',
    ],
    elNino:
      'ENSO teleconnections to Europe are subtler than in the Pacific, but strong El Niño winters can nudge the North Atlantic jet stream southward, occasionally bringing wetter conditions to southern Europe and colder, drier spells to northern Europe.',
    laNina:
      'During La Niña, shifts in Atlantic storm tracks can interact with the North Atlantic Oscillation, influencing winter windstorms across northwestern Europe and dry conditions across parts of the Mediterranean.',
    ensoNeutral:
      'In Europe, local North Atlantic Ocean temperatures, blocking high-pressure systems, and Mediterranean sea warmth dominate seasonal flood, heatwave, and wildfire risks regardless of ENSO phase.',
    climateIntensification:
      'Europe is warming faster than the global average, driving record summer heatwaves, Mediterranean wildfire seasons, and slow-moving low-pressure systems that cause severe river and flash flooding.',
  },
];

export function getRegionalRisk(country: string): {
  regionLabel: string;
  elNino: string;
  laNina: string;
  ensoNeutral: string;
  climateIntensification: string;
} {
  if (!country || country === 'Global') {
    return {
      regionLabel: 'Global overview',
      elNino:
        'Globally, El Niño shifts rainfall away from Australia, Southeast Asia, Southern Africa, and northern South America, raising drought and wildfire risk while driving heavier rainfall and coastal flooding along western South America, East Africa, and the southern United States.',
      laNina:
        'Globally, La Niña brings heavier monsoon rains, flooding, and cyclone risk to Australasia, Southeast Asia, and Southern Africa, increases Atlantic hurricane activity, and elevates drought risk across the Horn of Africa and parts of the Americas.',
      ensoNeutral:
        'Globally, ENSO-Neutral periods allow regional climate drivers, such as the Indian Ocean Dipole, North Atlantic Oscillation, and local ocean heatwaves, to govern seasonal severe weather.',
      climateIntensification:
        'Worldwide, anthropogenic warming amplifies both ends of the ENSO cycle: warmer oceans energise tropical storms and downpours while hotter air accelerates droughts and heatwaves.',
    };
  }

  const profile = REGIONAL_RISK_PROFILES.find((p) => p.countries.includes(country));
  if (profile) {
    const regionLabel =
      profile.regionName === country ? country : `${country} (${profile.regionName})`;
    return {
      regionLabel,
      elNino: profile.elNino,
      laNina: profile.laNina,
      ensoNeutral: profile.ensoNeutral,
      climateIntensification: profile.climateIntensification,
    };
  }

  return {
    regionLabel: country,
    elNino: `In ${country}, El Niño alters large-scale atmospheric jet streams and tropical moisture transport. Monitor your national meteorological authority for seasonal rainfall deficits, heat advisories, or storm-track shifts associated with Pacific warming.`,
    laNina: `In ${country}, La Niña strengthens Pacific trade winds and redistributes global atmospheric moisture. Check national disaster management and meteorological bulletins for seasonal flood, cyclone, or drought advisories.`,
    ensoNeutral: `During ENSO-Neutral phases in ${country}, regional ocean temperatures and local weather systems drive most seasonal hazards. Maintain an updated household emergency plan and verify local relief centres ahead of peak weather seasons.`,
    climateIntensification: `Across ${country}, rising global temperatures intensify severe rainfall rates, lengthen heatwaves, and accelerate soil drying during dry spells, increasing the value of early warning and local community preparedness.`,
  };
}
