/**
 * North Texas Storm & Hail Intelligence Data
 */

export interface HailStrikeRecord {
  id: string;
  address: string;
  city: string;
  zipCode: string;
  gps: string;
  hailSizeInches: number;
  time: string;
  timestamp: string;
  riskLevel: 'Moderate' | 'High' | 'Severe' | 'Extreme';
  roofExposure: 'Low' | 'Medium' | 'High' | 'Severe';
  radarIntensity: string;
  damageReportsCount: number;
  claimZone: string;
  notes: string;
}

export interface HotspotArea {
  id: string;
  zipCode: string;
  cityName: string;
  reportsCount: number;
  maxHailSize: string;
  roofRisk: 'Moderate' | 'Severe' | 'Extreme';
  confidenceScore: number;
  recentStrikeTime: string;
}

export interface SocialPostFeed {
  id: string;
  author: string;
  handle: string;
  text: string;
  hashtags: string[];
  location: string;
  timestamp: string;
  confidence: number;
  verifiedGeo: boolean;
}

export interface CitySeoPage {
  cityName: string;
  zipCodes: string[];
  county: string;
  h1Title: string;
  h2Subheading: string;
  metaDescription: string;
  frequentStorms: string;
  adjusterTips: string;
}

export const NORTH_TEXAS_CITIES: CitySeoPage[] = [
  {
    cityName: "McKinney",
    zipCodes: ["75071", "75077", "75069", "75070", "75072"],
    county: "Collin County",
    h1Title: "Best Roofers in McKinney, TX | Premium Storm Restoration by Nimbus Roofing",
    h2Subheading: "Tornado, Wind & Hail Damage Roof Replacement in McKinney (75071, 75077)",
    metaDescription: "McKinney's premier licensed roofing contractor & insurance adjuster inspections. Specializing in Class 4 impact-resistant shingles & hail restoration.",
    frequentStorms: "Frequent spring hail corridor with recorded 2.25\"+ ice impacts.",
    adjusterTips: "Dustin Moore (Licensed Adjuster #2820344) handles full scope negotiations directly with insurance carriers."
  },
  {
    cityName: "Frisco",
    zipCodes: ["75033", "75034", "75035", "75036"],
    county: "Collin / Denton County",
    h1Title: "Frisco TX Roof Replacement & Hail Damage Insurance Specialist",
    h2Subheading: "Emergency Leak Repairs & Free Adjuster Inspection in Frisco",
    metaDescription: "Top-rated Frisco TX roofing contractor. Expert hail damage claims, synthetic underlayment, and Class 4 impact shingles.",
    frequentStorms: "High density residential roofs exposed to straight-line wind & large hail swaths.",
    adjusterTips: "Free drone inspection and collateral metal damage documentation provided for fast claim approval."
  },
  {
    cityName: "Plano",
    zipCodes: ["75023", "75024", "75025", "75074", "75075", "75093"],
    county: "Collin County",
    h1Title: "Plano TX Emergency Roofing & Hail Damage Repair - Nimbus Roofing",
    h2Subheading: "Licensed Insurance Adjuster Roof Inspections in Plano, TX",
    metaDescription: "Trusted Plano TX roof repairs & full replacements. Serving legacy homes and new constructions with GAF & Owens Corning materials.",
    frequentStorms: "Recurrent microburst and hail impact zones along Coit Rd and Hwy 121 corridor.",
    adjusterTips: "Includes soft-metal AC coil and gutter inspections to maximize insurance settlement value."
  },
  {
    cityName: "Allen",
    zipCodes: ["75002", "75013"],
    county: "Collin County",
    h1Title: "Allen TX Storm Damage Roof Replacement - Nimbus Roofing",
    h2Subheading: "Hail Strike Verification & Roof Restoration in Allen, TX",
    metaDescription: "Emergency roofers in Allen TX. Comprehensive hail swath tracking, instant leak repair, and 50-year warranty installations.",
    frequentStorms: "Subject to severe supercell hail tracks moving East from Prosper and Frisco.",
    adjusterTips: "Detailed Xactimate estimating provided to ensure line-item match with carrier scope."
  },
  {
    cityName: "Prosper",
    zipCodes: ["75078"],
    county: "Collin / Denton County",
    h1Title: "Prosper TX Luxury Roof Replacement & Hail Damage Specialists",
    h2Subheading: "Custom Slate, Tile & Class 4 Shingle Installation in Prosper",
    metaDescription: "Prosper's premier roofing contractor. Specializing in high-pitch luxury roofs, copper flashing, and severe hail mitigation.",
    frequentStorms: "Open terrain north of US-380 subjects roofs to extreme wind velocity and severe hail.",
    adjusterTips: "High-end luxury roofing materials require specialized adjuster representation to ensure full replacement value."
  },
  {
    cityName: "Celina",
    zipCodes: ["75009"],
    county: "Collin / Denton County",
    h1Title: "Celina TX Roof Repair & Emergency Storm Damage Inspections",
    h2Subheading: "Trusted Local Roofers Serving Celina & Light Farms",
    metaDescription: "Celina TX roofing contractor for new construction and storm repair. Expert hail assessments and insurance claim support.",
    frequentStorms: "Rapid growth corridor frequently impacted by North Texas spring severe weather outbreaks.",
    adjusterTips: "Ensure builder warranties and insurance claims are coordinated for seamless roof restoration."
  },
  {
    cityName: "Little Elm",
    zipCodes: ["75068"],
    county: "Denton County",
    h1Title: "Little Elm TX Roof Replacement & Leak Repair Experts",
    h2Subheading: "Lakefront Wind & Hail Damage Roof Inspection in Little Elm",
    metaDescription: "Reliable Little Elm roofers providing free inspections, emergency tarping, and premium impact-resistant roofing.",
    frequentStorms: "Lake Lewisville wind sheer accelerates wind-driven hail damage to shingle edges.",
    adjusterTips: "Wind uplift damage combined with hail bruising requires detailed tab testing by a licensed adjuster."
  },
  {
    cityName: "Anna",
    zipCodes: ["75409"],
    county: "Collin County",
    h1Title: "Anna TX Storm Restoration & Quality Roof Replacement",
    h2Subheading: "Free Adjuster Inspections & Hail Repair in Anna, TX",
    metaDescription: "Anna TX roofing services by Nimbus Roofing. Fast emergency service, gutter installation, and insurance claim navigation.",
    frequentStorms: "Direct path for US-75 storm cells causing widespread shingle loss and roof leaks.",
    adjusterTips: "Immediate post-storm inspection prevents interior water damage claims from being disputed."
  },
  {
    cityName: "Melissa",
    zipCodes: ["75454"],
    county: "Collin County",
    h1Title: "Melissa TX Roofers | Hail Damage Repair & Shingle Replacement",
    h2Subheading: "Class 4 Impact Resistant Roof Installations in Melissa, TX",
    metaDescription: "Local Melissa TX roofers offering free hail damage checks, insurance claim support, and 24/7 emergency leak tarping.",
    frequentStorms: "Severe hail swath corridor along Highway 121 with frequent 1.75\" to 2.5\" hail events.",
    adjusterTips: "Upgrading to Class 4 shingles saves homeowners up to 28% annually on Texas home insurance premiums."
  }
];

export const INITIAL_HAIL_STRIKES: HailStrikeRecord[] = [
  {
    id: 'hs-101',
    address: '1308 Caney Creek Ln',
    city: 'McKinney',
    zipCode: '75071',
    gps: '33.2144° N, 96.6521° W',
    hailSizeInches: 2.25,
    time: '06:43:12 PM',
    timestamp: '2026-08-10 18:43',
    riskLevel: 'Severe',
    roofExposure: 'Severe',
    radarIntensity: '68 dBZ (Extreme Ice Core)',
    damageReportsCount: 47,
    claimZone: 'Zone A - Priority Insurance Coverage',
    notes: 'Golf ball to hen egg sized hail reported. Widespread shingle bruising and soft metal damage on ridge vents.'
  },
  {
    id: 'hs-102',
    address: '4500 Preston Rd',
    city: 'Frisco',
    zipCode: '75034',
    gps: '33.1507° N, 96.8236° W',
    hailSizeInches: 2.00,
    time: '06:38:40 PM',
    timestamp: '2026-08-10 18:38',
    riskLevel: 'Severe',
    roofExposure: 'High',
    radarIntensity: '64 dBZ (Severe Cell)',
    damageReportsCount: 32,
    claimZone: 'Zone A - High Density Residential',
    notes: 'Wind-driven hail causing edge seal ruptures and gutter denting.'
  },
  {
    id: 'hs-103',
    address: '2801 W Planation Dr',
    city: 'Plano',
    zipCode: '75075',
    gps: '33.0198° N, 96.6989° W',
    hailSizeInches: 1.75,
    time: '06:28:15 PM',
    timestamp: '2026-08-10 18:28',
    riskLevel: 'High',
    roofExposure: 'High',
    radarIntensity: '58 dBZ (Hail Core)',
    damageReportsCount: 28,
    claimZone: 'Zone B - Active Claims Area',
    notes: 'Golf ball size hail strikes on architectural shingles. Granule loss observed.'
  },
  {
    id: 'hs-104',
    address: '1100 Exchange Pkwy',
    city: 'Allen',
    zipCode: '75013',
    gps: '33.1032° N, 96.6705° W',
    hailSizeInches: 1.50,
    time: '06:22:00 PM',
    timestamp: '2026-08-10 18:22',
    riskLevel: 'High',
    roofExposure: 'Medium',
    radarIntensity: '54 dBZ',
    damageReportsCount: 19,
    claimZone: 'Zone B - Residential Corridor',
    notes: 'Ping pong ball hail with high wind gusts up to 62 mph.'
  },
  {
    id: 'hs-105',
    address: '820 Prosper Trail',
    city: 'Prosper',
    zipCode: '75078',
    gps: '33.2361° N, 96.8012° W',
    hailSizeInches: 2.75,
    time: '06:51:05 PM',
    timestamp: '2026-08-10 18:51',
    riskLevel: 'Extreme',
    roofExposure: 'Severe',
    radarIntensity: '72 dBZ (Supercell Tornado Warning)',
    damageReportsCount: 61,
    claimZone: 'Zone A - Critical Impact Area',
    notes: 'Baseball size hail puncture reports on skylights and tile decking cracks.'
  },
  {
    id: 'hs-106',
    address: '302 N Oklahoma Dr',
    city: 'Celina',
    zipCode: '75009',
    gps: '33.3248° N, 96.7844° W',
    hailSizeInches: 1.25,
    time: '07:02:18 PM',
    timestamp: '2026-08-10 19:02',
    riskLevel: 'Moderate',
    roofExposure: 'Medium',
    radarIntensity: '50 dBZ',
    damageReportsCount: 14,
    claimZone: 'Zone C - Moderate Impact',
    notes: 'Half dollar hail strikes with heavy rainfall.'
  }
];

export const INITIAL_HOTSPOTS: HotspotArea[] = [
  {
    id: 'hs-zip-75070',
    zipCode: '75070',
    cityName: 'McKinney',
    reportsCount: 47,
    maxHailSize: '2.5"',
    roofRisk: 'Severe',
    confidenceScore: 94,
    recentStrikeTime: '6:43 PM'
  },
  {
    id: 'hs-zip-75078',
    zipCode: '75078',
    cityName: 'Prosper',
    reportsCount: 61,
    maxHailSize: '2.75"',
    roofRisk: 'Extreme',
    confidenceScore: 98,
    recentStrikeTime: '6:51 PM'
  },
  {
    id: 'hs-zip-75034',
    zipCode: '75034',
    cityName: 'Frisco',
    reportsCount: 32,
    maxHailSize: '2.0"',
    roofRisk: 'Severe',
    confidenceScore: 91,
    recentStrikeTime: '6:38 PM'
  },
  {
    id: 'hs-zip-75075',
    zipCode: '75075',
    cityName: 'Plano',
    reportsCount: 28,
    maxHailSize: '1.75"',
    roofRisk: 'Severe',
    confidenceScore: 88,
    recentStrikeTime: '6:28 PM'
  }
];

export const INITIAL_SOCIAL_POSTS: SocialPostFeed[] = [
  {
    id: 'post-1',
    author: 'Dallas Storm Tracker',
    handle: '@DFWStormWatch',
    text: 'JUST IN: Huge hail smashing North McKinney right now near Custer & Eldorado! Sounds like bricks hitting the roof! #hailstorm #roofdamage #mckinney',
    hashtags: ['#hailstorm', '#roofdamage', '#mckinney'],
    location: 'McKinney, TX (75070)',
    timestamp: '2 mins ago',
    confidence: 96,
    verifiedGeo: true
  },
  {
    id: 'post-2',
    author: 'Texas Weather Network',
    handle: '@TXWeatherLive',
    text: 'Severe Thunderstorm Warning including Frisco and Prosper until 7:30 PM. Radar confirms 2.5 inch hail core moving East. Check your roofs! #needroofinspection',
    hashtags: ['#needroofinspection', '#hailstorm', '#frisco'],
    location: 'Prosper / Frisco, TX',
    timestamp: '5 mins ago',
    confidence: 98,
    verifiedGeo: true
  },
  {
    id: 'post-3',
    author: 'Collin County Resident',
    handle: '@McKinneyMom',
    text: 'Shattered skylight and shingle pieces in our driveway after that hail storm! Need a reliable local roofer ASAP in McKinney! #roofingcontractornearme',
    hashtags: ['#roofingcontractornearme', '#damagedshingles'],
    location: 'McKinney, TX (75071)',
    timestamp: '8 mins ago',
    confidence: 92,
    verifiedGeo: true
  }
];
