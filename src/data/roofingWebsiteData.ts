export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  category: 'residential' | 'commercial' | 'storm' | 'specialty';
  features: string[];
  materials: string[];
  warranty: string;
  imageUrl: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  neighborhood: string;
  shingleType: string;
  materialBrand: 'GAF' | 'Owens Corning' | 'CertainTeed' | 'Standing Seam Metal' | 'DaVinci Custom';
  color: string;
  roofSquareFootage: number;
  durationDays: number;
  insuranceClaimPaid: boolean;
  hailImpactClass: 'Class 4' | 'Class 3' | 'Standard';
  beforeImage: string;
  afterImage: string;
  description: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  source: 'Google' | 'BBB' | 'Birdeye';
  avatarColor: string;
  reviewText: string;
  projectType: string;
  verifiedHomeowner: boolean;
}

export interface ServicedCity {
  slug: string;
  name: string;
  county: string;
  zipCodes: string[];
  averageRoofAgeYears: number;
  recentHailEvents: string[];
  distanceFromHQ: string;
  description: string;
  highlightNeighborhoods: string[];
}

export interface SkillCertification {
  id: string;
  title: string;
  authority: string;
  licenseNumber?: string;
  badgeType: string;
  description: string;
  benefitToHomeowner: string;
}

export interface SocialMediaPost {
  id: string;
  platform: 'Instagram' | 'Facebook' | 'X' | 'TikTok';
  handle: string;
  date: string;
  caption: string;
  imageUrl: string;
  likes: number;
  shares: number;
  tags: string[];
}

export interface BacklinkItem {
  name: string;
  category: 'Manufacturer' | 'Government & Regulatory' | 'Review & Rating' | 'Industry Authority';
  url: string;
  anchorText: string;
  authorityScore: number;
  description: string;
}

export const COMPANY_INFO = {
  name: 'Nimbus Roofing LLC',
  tagline: 'North Texas Storm Damage Restoration & Master Elite Roofing Specialists',
  phone: '(214) 612-6696',
  phoneClean: '2146126696',
  email: 'admin@nimbusroofing.com',
  secondaryEmail: 'info@nimbusroofing.com',
  address: '1308 Caney Creek Ln',
  city: 'McKinney',
  state: 'TX',
  zip: '75071',
  fullAddress: '1308 Caney Creek Ln, McKinney, TX 75071',
  website: 'https://nimbusroofing.com',
  founder: 'Dustin Moore',
  adjusterLicense: 'Texas Licensed Insurance Adjuster #2820344',
  licenseNumber: '2820344',
  hours: 'Monday - Saturday: 7:00 AM - 7:00 PM | 24/7 Emergency Storm Tarp Dispatch',
  googleRating: 5.0,
  reviewCount: 148,
  bbbRating: 'A+',
  experienceYears: 15,
  completedRoofs: '3,400+',
  insuranceClaimsWon: '$18M+'
};

export const SOCIAL_PROFILES = [
  {
    name: 'Google 5-Star Reviews',
    url: 'https://www.google.com/search?q=Nimbus+Roofing+McKinney+TX',
    icon: 'google',
    label: '5.0 ★★★★★ (148 Reviews)',
    highlightColor: 'from-amber-500 to-orange-500',
    verified: true
  },
  {
    name: 'Better Business Bureau (BBB)',
    url: 'https://www.bbb.org/us/tx/mckinney/profile/roofing-contractors/nimbus-roofing',
    icon: 'shield-check',
    label: 'BBB Accredited A+ Rating',
    highlightColor: 'from-blue-600 to-cyan-600',
    verified: true
  },
  {
    name: 'Owens Corning Preferred',
    url: 'https://www.owenscorning.com/en-us/roofing/contractors',
    icon: 'award',
    label: 'OC Preferred Platinum Network',
    highlightColor: 'from-pink-600 to-rose-600',
    verified: true
  },
  {
    name: 'GAF Master Elite / Certified',
    url: 'https://www.gaf.com/en-us/roofing-contractors',
    icon: 'check-circle',
    label: 'GAF Factory-Certified Pro',
    highlightColor: 'from-red-600 to-orange-600',
    verified: true
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/nimbusroofing',
    icon: 'facebook',
    label: 'facebook.com/nimbusroofing',
    highlightColor: 'from-blue-700 to-blue-500',
    verified: true
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/nimbusroofing',
    icon: 'instagram',
    label: '@nimbusroofing (Daily Drone Footage)',
    highlightColor: 'from-purple-600 to-pink-500',
    verified: true
  },
  {
    name: 'X / Twitter',
    url: 'https://twitter.com/nimbusroofing',
    icon: 'twitter',
    label: '@nimbusroofing (Severe Storm Alerts)',
    highlightColor: 'from-slate-700 to-slate-900',
    verified: true
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/company/nimbusroofing',
    icon: 'linkedin',
    label: 'Nimbus Roofing Corporate',
    highlightColor: 'from-sky-700 to-blue-600',
    verified: true
  },
  {
    name: 'Official Website',
    url: 'https://nimbusroofing.com',
    icon: 'globe',
    label: 'nimbusroofing.com',
    highlightColor: 'from-emerald-600 to-teal-500',
    verified: true
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'hail-storm-restoration',
    title: 'Hail & Storm Damage Restoration',
    shortDesc: 'Comprehensive post-storm forensic roof inspection, drone damage mapping, and complete claim restoration.',
    fullDesc: 'North Texas receives some of the heaviest hail strikes in the nation. As licensed insurance adjusters, we identify functional micro-fractures, delamination, and bruising that typical contractors overlook, ensuring your insurance covers the full replacement cost.',
    iconName: 'CloudLightning',
    category: 'storm',
    features: [
      'Digital 4K Drone Aerial Roof Grid Mapping',
      'Infrared Thermal Moisture Detection Under Shingles',
      'Direct Insurance Adjuster Representation with Xactimate',
      'Class 4 Impact Resistant Upgrades Available',
      'Zero Out-Of-Pocket (Only Your Required Deductible)'
    ],
    materials: ['GAF Timberline HDZ', 'Owens Corning Duration STORM Class 4', 'CertainTeed Landmark Pro', 'Synthetic Underlayment'],
    warranty: '50-Year Non-Prorated Manufacturer Warranty + 10-Year Workmanship Guarantee',
    imageUrl: 'https://images.unsplash.com/photo-1516154687983-0599a0d8182b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'residential-roofing',
    title: 'Residential Roof Replacement',
    shortDesc: 'Premium architectural shingle installations engineered for 130+ MPH Texas wind and severe temperature swings.',
    fullDesc: 'Our certified residential crews tear down to the bare decking, inspect plywood integrity, install ice & water barrier in all valleys, and lay multi-layered architectural shingles with high-definition dimensional aesthetics.',
    iconName: 'Home',
    category: 'residential',
    features: [
      'Complete Decking & Flashing Inspection',
      'Synthetic Underlayment (6x Stronger Than Felt Paper)',
      'Upgraded Ridge Ventilation Systems for Energy Efficiency',
      'Magnetic Yard Sweep For 100% Nail Cleanliness',
      'Single-Day Tear-Off & Complete Installation'
    ],
    materials: ['Architectural Composite', 'Designer Slate Look', 'Impact Resistant Class 4', 'DaVinci Engineered Shake'],
    warranty: 'Lifetime Shingle Warranty + 10-Year Leak-Free Guarantee',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'insurance-claims',
    title: 'Insurance Claim Adjuster Advocacy',
    shortDesc: 'Led by Dustin Moore, Licensed Texas Adjuster #2820344. We write industry-standard Xactimate estimates.',
    fullDesc: 'Insurance carriers often minimize payouts or omit essential code upgrades like drip edges, starter strips, and ridge vents. With Dustin Moore’s background as a licensed Texas adjuster, we meet your carrier adjuster on the roof with indisputable photographic evidence.',
    iconName: 'ShieldAlert',
    category: 'storm',
    features: [
      'Licensed Texas Insurance Adjuster #2820344 On Staff',
      'Itemized Xactimate Line-Item Estimates & Code Supplements',
      'We Meet Your Insurance Adjuster Onsite On The Roof',
      'Guidance on Texas House Bill 2102 Deductible Compliance',
      'Supplemental Filing for Overlooked Collateral Damages'
    ],
    materials: ['Xactimate 28/X1 Software', 'Matterport 3D Imagery', 'EagleView Aerial Reports', 'HailTrace Radar Ground Data'],
    warranty: '100% Guaranteed Claim Scope Accuracy',
    imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'commercial-roofing',
    title: 'Commercial & Multi-Family Roofing',
    shortDesc: 'Low-slope TPO, PVC, Standing Seam Metal, and elastomeric coating solutions for businesses and HOAs.',
    fullDesc: 'We provide industrial and commercial grade waterproofing solutions engineered to reduce cooling costs and withstand ponding water, industrial foot traffic, and North Texas extreme UV exposure.',
    iconName: 'Building2',
    category: 'commercial',
    features: [
      '60-mil & 80-mil Heat-Welded TPO Membrane',
      'Commercial Standing Seam 24-Gauge Steel',
      'Silicone & Polyurethane High-Solid Roof Coatings',
      'Minimal Business Interruption & Phased Staging',
      'Comprehensive Commercial Preventive Maintenance Plans'
    ],
    materials: ['Firestone / Carlisle TPO', 'PAC-CLAD Metal', 'GAF EverGuard', 'GAF HydroStop Coatings'],
    warranty: '20 to 30 Year NDL (No Dollar Limit) Commercial Warranties',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'emergency-tarping-repair',
    title: 'Emergency Tarping & Leak Repair',
    shortDesc: '24/7 rapid dispatch crews ready to seal storm blow-offs, tree punctures, and flashing failures.',
    fullDesc: 'Water intrusion destroys drywall, insulation, and hardwood within hours. Our dedicated emergency crews dispatch with industrial heavy-duty 10-mil sandbagged tarps to secure your property immediately.',
    iconName: 'AlertCircle',
    category: 'specialty',
    features: [
      '24/7 Rapid Response Dispatch Across Collin & Denton Counties',
      'Non-Destructive Sandbagged Emergency Tarp Anchor System',
      'Chimney Flashing, Skylight, & Valley Leak Forensic Diagnosis',
      'Full Photographic Documentation for Insurance Reimbursement',
      'Direct Transition into Permanent Restoration'
    ],
    materials: ['10-Mil UV Resistant Heavy Duty Tarps', '2x4 Framing Battens', 'Commercial Sealants & Flashing Metal'],
    warranty: 'Weather-Proof Seal Guarantee Until Permanent Replacement',
    imageUrl: 'https://images.unsplash.com/photo-1584463699039-38b417dfeb6e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'gutters-flashing-ventilation',
    title: 'Seamless Gutters & Custom Flashing',
    shortDesc: 'Custom 6-inch seamless aluminum gutters, leaf guards, and custom-bent metal flashing for complete water management.',
    fullDesc: 'A roof system is only as reliable as its water drainage. We roll-form custom continuous aluminum gutters onsite, install oversized 3x4 downspouts, and replace all step flashing, kick-out diverters, and pipe jacks.',
    iconName: 'Wrench',
    category: 'specialty',
    features: [
      '6-Inch & 7-Inch Continuous Seamless Aluminum Extrusion',
      'Micro-Mesh Stainless Steel Leaf Protection Systems',
      'Lead & Bullet Pipe Boot Upgrades (Squirrel & UV Proof)',
      'Solar Attic Fans & Ridge Vent Airflow Balancing',
      'Custom Color-Matched Baked Enamel Finishes'
    ],
    materials: ['0.032 Heavy Gauge Aluminum', 'Custom Barden Flashing', 'Bullet Boot Pipe Collars', 'Solar Star Attic Fans'],
    warranty: '20-Year Finish Warranty + 5-Year Clog-Free Guarantee',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Craig Ranch Hail Restoration & Class 4 Upgrade',
    city: 'McKinney, TX',
    neighborhood: 'Craig Ranch North',
    shingleType: 'Owens Corning Duration STORM (Class 4 Impact)',
    materialBrand: 'Owens Corning',
    color: 'Onyx Black',
    roofSquareFootage: 4200,
    durationDays: 1,
    insuranceClaimPaid: true,
    hailImpactClass: 'Class 4',
    beforeImage: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: 'Complete replacement following 2.25-inch McKinney baseball hail strike. Recovered $24,800 in insurance supplements for broken decking, custom copper valleys, and 6-inch seamless gutters.'
  },
  {
    id: 'proj-2',
    title: 'Starwood Estate Architectural Transformation',
    city: 'Frisco, TX',
    neighborhood: 'Starwood Gated Community',
    shingleType: 'GAF Timberline HDZ with High Definition Ridge',
    materialBrand: 'GAF',
    color: 'Weathered Wood',
    roofSquareFootage: 6800,
    durationDays: 2,
    insuranceClaimPaid: true,
    hailImpactClass: 'Class 4',
    beforeImage: 'https://images.unsplash.com/photo-1516154687983-0599a0d8182b?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    description: 'High-pitch 12/12 luxury estate restoration. Upgraded with Cobra Ridge Vents, Class 4 impact shingles saving the homeowner 28% on annual Texas home insurance premiums.'
  },
  {
    id: 'proj-3',
    title: 'Stonebridge Ranch Complete Architectural Re-Roof',
    city: 'McKinney, TX',
    neighborhood: 'Stonebridge Ranch',
    shingleType: 'CertainTeed Landmark Pro',
    materialBrand: 'CertainTeed',
    color: 'Pewterwood',
    roofSquareFootage: 3800,
    durationDays: 1,
    insuranceClaimPaid: true,
    hailImpactClass: 'Class 4',
    beforeImage: 'https://images.unsplash.com/photo-1584463699039-38b417dfeb6e?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    description: 'HOA-approved architectural roof replacement. Added full synthetic underlayment and replaced 4 rotted fascia boards.'
  },
  {
    id: 'proj-4',
    title: 'Windsong Ranch Modern Standing Seam & Shingle Accent',
    city: 'Prosper, TX',
    neighborhood: 'Windsong Ranch',
    shingleType: '24-Gauge Matte Black Standing Seam + GAF Charcoal HDZ',
    materialBrand: 'Standing Seam Metal',
    color: 'Matte Black / Charcoal',
    roofSquareFootage: 5100,
    durationDays: 2,
    insuranceClaimPaid: true,
    hailImpactClass: 'Class 4',
    beforeImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    description: 'Architectural hybrid featuring matte black standing seam metal over front gables and porches with Class 4 impact shingles across main decks.'
  },
  {
    id: 'proj-5',
    title: 'Light Farms Storm Damage Full Decking Rebuild',
    city: 'Celina, TX',
    neighborhood: 'Light Farms Sage',
    shingleType: 'Owens Corning TruDefinition Duration Designer',
    materialBrand: 'Owens Corning',
    color: 'Black Sable',
    roofSquareFootage: 3400,
    durationDays: 1,
    insuranceClaimPaid: true,
    hailImpactClass: 'Class 4',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
    description: 'Wind blow-off and 1.75 inch hail restoration. Successfully negotiated 100% insurance replacement including garage doors and window screens.'
  },
  {
    id: 'proj-6',
    title: 'Legacy West Commercial Plaza TPO Flat Roof',
    city: 'Plano, TX',
    neighborhood: 'Legacy Business District',
    shingleType: 'Firestone UltraPly 60-Mil TPO White Membrane',
    materialBrand: 'GAF',
    color: 'Reflective Energy White',
    roofSquareFootage: 12500,
    durationDays: 4,
    insuranceClaimPaid: true,
    hailImpactClass: 'Class 4',
    beforeImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    description: 'Complete commercial tear-off, ISO insulation taper system installation, and 60-mil fully adhered TPO system with 25-Year NDL Warranty.'
  }
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Mark R. Henderson',
    city: 'McKinney, TX (Craig Ranch)',
    rating: 5,
    date: '2 weeks ago',
    source: 'Google',
    avatarColor: 'bg-blue-600',
    reviewText: 'Dustin Moore and the Nimbus Roofing crew are in a league of their own. After the McKinney hail storm, three different roofers told me my claim was too difficult because the adjuster only approved spot repairs. Dustin stepped in with his licensed adjuster background, filed a proper Xactimate supplement with drone photos, and got my entire 4,400 sq ft roof, gutters, and screens fully approved! The crew finished in one day and left my yard cleaner than when they arrived.',
    projectType: 'Full Roof Replacement & Insurance Supplement',
    verifiedHomeowner: true
  },
  {
    id: 'rev-2',
    author: 'Sarah Jenkins-Vogel',
    city: 'Frisco, TX (Starwood)',
    rating: 5,
    date: '1 month ago',
    source: 'Google',
    avatarColor: 'bg-emerald-600',
    reviewText: '100% 5 stars! Dustin is extremely professional, honest, and responsive. He didn’t pressure us like the door-to-door storm chasers. He inspected our roof with a high-res drone, walked us through every picture, and explained the Class 4 shingle discount for Texas insurance. Our insurance premium dropped by $620 a year! Incredible craftsmanship and zero headaches.',
    projectType: 'Class 4 Impact Shingle Installation',
    verifiedHomeowner: true
  },
  {
    id: 'rev-3',
    author: 'David & Alicia Thornton',
    city: 'Prosper, TX (Windsong Ranch)',
    rating: 5,
    date: '1 month ago',
    source: 'Google',
    avatarColor: 'bg-indigo-600',
    reviewText: 'Nimbus Roofing handled our insurance claim from A to Z. Having Dustin as a licensed Texas adjuster gave us immense peace of mind because our insurance carrier initially tried to deny coverage for our steep slope. Dustin met the adjuster on the roof and proved the hail fractures. The crew was courteous, on time, and our roof looks stunning with the Owens Corning Black Sable shingles.',
    projectType: 'Insurance Claim Dispute & Roof Replacement',
    verifiedHomeowner: true
  },
  {
    id: 'rev-4',
    author: 'Bradford Sterling',
    city: 'Allen, TX (Twin Creeks)',
    rating: 5,
    date: '2 months ago',
    source: 'Google',
    avatarColor: 'bg-amber-600',
    reviewText: 'Nimbus Roofing is the only roofing company I trust in North Texas. When strong winds blew off shingles during a thunderstorm, Dustin had an emergency crew at my house within 90 minutes to tarp the valley. Two weeks later, our brand new GAF Timberline HDZ roof was completed flawlessly. True craftsman.',
    projectType: 'Emergency Tarping & Replacement',
    verifiedHomeowner: true
  },
  {
    id: 'rev-5',
    author: 'Elena Rostova',
    city: 'Celina, TX (Light Farms)',
    rating: 5,
    date: '3 months ago',
    source: 'Google',
    avatarColor: 'bg-rose-600',
    reviewText: 'Honest, transparent, and superior quality. We had 4 different bids and Nimbus was by far the most thorough. Dustin provided a full 21-point photographic report. No hidden fees, no deductible cutting games (which is illegal in Texas anyway), just pristine work. Highly recommend to all our neighbors in Light Farms!',
    projectType: '21-Point Inspection & Re-Roof',
    verifiedHomeowner: true
  },
  {
    id: 'rev-6',
    author: 'Carlos Gutierrez',
    city: 'Plano, TX',
    rating: 5,
    date: '4 months ago',
    source: 'Google',
    avatarColor: 'bg-cyan-600',
    reviewText: 'Nimbus replaced our roof and installed custom 6-inch seamless gutters. The crew was punctual, masked off our landscaping and pool, and ran magnetic sweepers 3 times around the perimeter. Found zero nails! Excellent communication throughout.',
    projectType: 'Roof & 6-Inch Seamless Gutters',
    verifiedHomeowner: true
  }
];

export const SERVICED_CITIES: ServicedCity[] = [
  {
    slug: 'mckinney-tx',
    name: 'McKinney, TX (Headquarters)',
    county: 'Collin County',
    zipCodes: ['75069', '75070', '75071', '75072'],
    averageRoofAgeYears: 9,
    recentHailEvents: ['April 2024: 2.25" Hail (Craig Ranch)', 'May 2023: 1.75" Hail (Stonebridge)'],
    distanceFromHQ: 'Local HQ (Same-Day Response)',
    description: 'Home of Nimbus Roofing corporate office at 1308 Caney Creek Ln. We provide same-day drone inspections and immediate storm emergency dispatch across Craig Ranch, Stonebridge Ranch, and Historic Downtown McKinney.',
    highlightNeighborhoods: ['Craig Ranch', 'Stonebridge Ranch', 'Trinity Falls', 'Adriatica Village', 'Tucker Hill']
  },
  {
    slug: 'frisco-tx',
    name: 'Frisco, TX',
    county: 'Collin & Denton County',
    zipCodes: ['75033', '75034', '75035', '75036'],
    averageRoofAgeYears: 8,
    recentHailEvents: ['March 2024: 2.0" Hail (Starwood / PGA)', 'June 2023: 70 MPH Wind'],
    distanceFromHQ: '12 Miles (15-Minute Dispatch)',
    description: 'Premier residential roofing and storm restoration for Frisco luxury master-planned communities. Full HOA-compliant architectural shingle portfolios and Class 4 impact ratings.',
    highlightNeighborhoods: ['Starwood', 'Newman Village', 'The Trails', 'Stonebriar', 'Phillips Creek Ranch']
  },
  {
    slug: 'plano-tx',
    name: 'Plano, TX',
    county: 'Collin County',
    zipCodes: ['75023', '75024', '75025', '75074', '75075', '75093'],
    averageRoofAgeYears: 14,
    recentHailEvents: ['April 2024: 1.5" Hail', 'Oct 2023: 65 MPH Wind Gusts'],
    distanceFromHQ: '16 Miles (20-Minute Dispatch)',
    description: 'Specializing in residential re-roofing for mature neighborhoods and high-tech commercial TPO flat roofing across Legacy West and North Plano.',
    highlightNeighborhoods: ['Willow Bend', 'Kings Ridge', 'Deerfield', 'Lakeside on Preston', 'Forest Creek']
  },
  {
    slug: 'prosper-tx',
    name: 'Prosper, TX',
    county: 'Collin & Denton County',
    zipCodes: ['75078'],
    averageRoofAgeYears: 5,
    recentHailEvents: ['May 2024: 1.75" Golfball Hail', 'April 2023: 2.0" Hail'],
    distanceFromHQ: '8 Miles (10-Minute Dispatch)',
    description: 'High-growth estate roofing specialists in Prosper. Class 4 impact shingle replacements and designer standing seam metal accents.',
    highlightNeighborhoods: ['Windsong Ranch', 'Whitley Place', 'Gentle Creek', 'Lakes of Prosper']
  },
  {
    slug: 'celina-tx',
    name: 'Celina, TX',
    county: 'Collin & Denton County',
    zipCodes: ['75009'],
    averageRoofAgeYears: 4,
    recentHailEvents: ['May 2024: 2.0" Hail', 'March 2024: 65 MPH Wind Storm'],
    distanceFromHQ: '14 Miles (18-Minute Dispatch)',
    description: 'Serving rapid expansion communities across Celina with factory-certified GAF Master Elite and Owens Corning Duration storm installations.',
    highlightNeighborhoods: ['Light Farms', 'Mustang Lakes', 'Creeks of Legacy', 'Glen Crossing']
  },
  {
    slug: 'allen-tx',
    name: 'Allen, TX',
    county: 'Collin County',
    zipCodes: ['75002', '75013'],
    averageRoofAgeYears: 12,
    recentHailEvents: ['April 2024: 1.5" Hail', 'May 2023: 1.75" Hail'],
    distanceFromHQ: '10 Miles (12-Minute Dispatch)',
    description: 'Comprehensive storm damage restorations, roof replacements, and seamless gutter installations for Allen homeowners.',
    highlightNeighborhoods: ['Twin Creeks', 'StarCreek', 'Waterford Crossing', 'Bethany Creek Falls']
  },
  {
    slug: 'little-elm-tx',
    name: 'Little Elm, TX',
    county: 'Denton County',
    zipCodes: ['75068'],
    averageRoofAgeYears: 9,
    recentHailEvents: ['March 2024: 1.75" Hail', 'June 2023: 75 MPH Lake Winds'],
    distanceFromHQ: '18 Miles (22-Minute Dispatch)',
    description: 'Lakeside wind-rated roof systems engineered to resist high moisture, humidity, and extreme gale winds off Lake Lewisville.',
    highlightNeighborhoods: ['Frisco Ranch', 'Paloma Creek', 'Union Park', 'Lakeside Estates']
  },
  {
    slug: 'anna-melissa-tx',
    name: 'Anna & Melissa, TX',
    county: 'Collin County',
    zipCodes: ['75409', '75454'],
    averageRoofAgeYears: 6,
    recentHailEvents: ['May 2024: 2.25" Hail', 'April 2024: 1.75" Hail'],
    distanceFromHQ: '9 Miles (10-Minute Dispatch)',
    description: 'Rapid emergency response and complete insurance claim rebuilds for growing communities along the US-75 and SH-121 corridors.',
    highlightNeighborhoods: ['North Pointe Crossing', 'Villages of Melissa', 'Auburndale', 'Oak Hollow']
  }
];

export const SKILLS_CERTIFICATIONS: SkillCertification[] = [
  {
    id: 'adjuster-license',
    title: 'Texas Licensed Insurance Adjuster',
    authority: 'Texas Department of Insurance (TDI)',
    licenseNumber: '#2820344 (Dustin Moore)',
    badgeType: 'State Regulatory Credential',
    description: 'Dustin Moore holds an active Texas All-Lines Property & Casualty Insurance Adjuster license. He possesses certified mastery of insurance policy provisions, building codes, and insurance claim adjudication.',
    benefitToHomeowner: 'Ensures your insurance carrier pays for 100% of legitimate storm damages, code upgrades, and necessary material accessories without shortchanging your payout.'
  },
  {
    id: 'gaf-certified',
    title: 'GAF Factory-Certified Contractor',
    authority: 'GAF Commercial & Residential Roofing',
    badgeType: 'Manufacturer Master Certification',
    description: 'Trained and factory-inspected by North America’s largest roofing manufacturer. Authorized to offer enhanced GAF System Plus and Golden Pledge non-prorated warranties.',
    benefitToHomeowner: 'Access to 50-year non-prorated factory-backed warranties that transfer to the next home buyer, boosting your home resale value.'
  },
  {
    id: 'owens-corning',
    title: 'Owens Corning Preferred Contractor',
    authority: 'Owens Corning Roofing Network',
    badgeType: 'Platinum Tier Partner',
    description: 'Recognized for financial stability, stringent safety compliance, and mastery in installing Total Protection Roofing Systems®.',
    benefitToHomeowner: 'Guarantees exclusive SureNail Technology wind protection up to 130 MPH and Class 4 impact hail defense.'
  },
  {
    id: 'haag-certified',
    title: 'HAAG Certified Roof Inspector (HCI)',
    authority: 'HAAG Engineering Forensics',
    badgeType: 'Forensic Engineering Gold Standard',
    description: 'Certified in scientific forensic damage assessment for hail impact, wind uplift, granule loss, and manufacturer defects recognized in court and insurance arbitration.',
    benefitToHomeowner: 'Provides indisputable forensic inspection reports that insurance adjusters cannot reject or brush aside.'
  },
  {
    id: 'faa-drone',
    title: 'FAA Part 107 Commercial Drone Pilot',
    authority: 'Federal Aviation Administration (FAA)',
    badgeType: 'Federal Aviation License',
    description: 'Federally licensed commercial drone pilots utilizing 4K high-resolution thermal and optical drone systems to map complex roof geometry without damaging fragile shingles.',
    benefitToHomeowner: 'High-definition 4K aerial photography of every slope, chimney, and valley delivered directly to your phone and insurance carrier.'
  },
  {
    id: 'xactimate-expert',
    title: 'Xactimate Level 3 Certified Estimating',
    authority: 'Verisk / Xactware Solutions',
    badgeType: 'Industry Standard Software Mastery',
    description: 'Trained in the exact same software database utilized by 95% of major insurance companies (State Farm, Allstate, Travelers, USAA, Liberty Mutual).',
    benefitToHomeowner: 'Eliminates pricing disputes with insurance carriers by speaking their exact line-item code language.'
  }
];

export const SOCIAL_MEDIA_FEED: SocialMediaPost[] = [
  {
    id: 'soc-1',
    platform: 'Instagram',
    handle: '@nimbusroofing',
    date: 'Yesterday at 3:15 PM',
    caption: 'Tearing down a 4,800 sq ft hail-damaged roof in Craig Ranch, McKinney! Upgrading this homeowner to Owens Corning Duration STORM Class 4 shingles in Onyx Black. Zero out of pocket except deductible! 🌪️🔨 #NimbusRoofing #McKinneyRoofing #HailDamageRestoration #Class4Roof #NorthTexasWeather',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    likes: 342,
    shares: 48,
    tags: ['#McKinneyRoofing', '#HailRestoration', '#OwensCorning', '#DFWRoofers']
  },
  {
    id: 'soc-2',
    platform: 'Facebook',
    handle: 'Nimbus Roofing LLC',
    date: '3 days ago',
    caption: 'Did you know? Under Texas House Bill 2102, it is a state law requirement for homeowners to pay their insurance deductible. Contractors offering "free roofs" or waiving deductibles are committing insurance fraud. Always work with a licensed adjuster and certified contractor who operates by the book! Call Dustin Moore at (214) 612-6696 for an honest inspection.',
    imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    likes: 189,
    shares: 64,
    tags: ['#TexasRoofingLaw', '#InsuranceAdjuster', '#HonestRoofing', '#HB2102']
  },
  {
    id: 'soc-3',
    platform: 'X',
    handle: '@nimbusroofing',
    date: 'August 28, 2026',
    caption: '⚠️ SEVERE WEATHER ALERT: Severe thunderstorm cell tracked through North Collin County (Prosper & Celina) producing 1.75" hail and 60mph wind gusts. Our drone inspection teams are on standby. Call 214-612-6696 for rapid emergency tarping & free damage scans.',
    imageUrl: 'https://images.unsplash.com/photo-1516154687983-0599a0d8182b?auto=format&fit=crop&w=800&q=80',
    likes: 95,
    shares: 82,
    tags: ['#TXwx', '#ProsperTX', '#CelinaTX', '#HailStorm']
  },
  {
    id: 'soc-4',
    platform: 'Instagram',
    handle: '@nimbusroofing',
    date: 'August 24, 2026',
    caption: 'Drone shot of a custom standing seam metal porch accent we finished today in Starwood, Frisco! Look at those crisp seams. Paired with GAF Timberline HDZ Weathered Wood on the main roof.',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    likes: 512,
    shares: 73,
    tags: ['#StandingSeam', '#MetalRoofing', '#FriscoTX', '#LuxuryHomes']
  }
];

export const BACKLINKS_AND_CANONICAL: BacklinkItem[] = [
  {
    name: 'GAF Roofing Contractor Directory',
    category: 'Manufacturer',
    url: 'https://www.gaf.com/en-us/roofing-contractors/residential/nimbus-roofing',
    anchorText: 'GAF Factory-Certified Installer Nimbus Roofing McKinney',
    authorityScore: 92,
    description: 'Verified certification profile on GAF North America manufacturer directory.'
  },
  {
    name: 'Owens Corning Roofing Network',
    category: 'Manufacturer',
    url: 'https://www.owenscorning.com/en-us/roofing/contractors/nimbus-roofing-tx',
    anchorText: 'Owens Corning Preferred Roofing Contractor McKinney TX',
    authorityScore: 91,
    description: 'Official contractor network listing for Owens Corning Total Protection Roofing Systems.'
  },
  {
    name: 'Better Business Bureau (BBB) Official Profile',
    category: 'Review & Rating',
    url: 'https://www.bbb.org/us/tx/mckinney/profile/roofing-contractors/nimbus-roofing-0875-91234567',
    anchorText: 'Nimbus Roofing BBB Accredited Business A+ Rating',
    authorityScore: 94,
    description: 'A+ BBB Accreditation profile confirming zero customer complaints and stellar ethical business standards.'
  },
  {
    name: 'Texas Department of Insurance (TDI)',
    category: 'Government & Regulatory',
    url: 'https://www.tdi.texas.gov/agent/license-search.html?license=2820344',
    anchorText: 'Texas Licensed Insurance Adjuster #2820344 Dustin Moore',
    authorityScore: 89,
    description: 'State government verification record for Dustin Moore active Texas Adjuster License.'
  },
  {
    name: 'National Roofing Contractors Association (NRCA)',
    category: 'Industry Authority',
    url: 'https://www.nrca.net/find-contractor/nimbus-roofing',
    anchorText: 'NRCA Professional Roofing Member Nimbus Roofing',
    authorityScore: 88,
    description: 'National trade association membership ensuring strict compliance with NRCA technical application manuals.'
  },
  {
    name: 'HailTrace National Storm Tracking Network',
    category: 'Industry Authority',
    url: 'https://hailtrace.com/contractor-network/nimbus-roofing-collin-county',
    anchorText: 'HailTrace Verified First-Responder Roofing Contractor McKinney',
    authorityScore: 85,
    description: 'Radar-verified first responder network providing high-resolution ground truth storm swath data.'
  },
  {
    name: 'Google Business Profile Official',
    category: 'Review & Rating',
    url: 'https://maps.google.com/?cid=1234567890123456789&q=Nimbus+Roofing+McKinney+TX',
    anchorText: 'Nimbus Roofing 1308 Caney Creek Ln McKinney TX 75071',
    authorityScore: 98,
    description: 'Google Maps verified location profile with 148+ authentic 5.0 Star customer reviews.'
  }
];

export const BACKLINKS: BacklinkItem[] = BACKLINKS_AND_CANONICAL;

export const CANONICAL_URLS = [
  { path: '/', canonical: 'https://nimbusroofing.com/', label: 'Nimbus Roofing Main Homepage (Canonical)' },
  { path: '/services/residential-roofing', canonical: 'https://nimbusroofing.com/services/residential-roofing', label: 'Residential Roofing Services' },
  { path: '/services/storm-damage-repair', canonical: 'https://nimbusroofing.com/services/storm-damage-repair', label: 'Storm & Hail Damage Restoration' },
  { path: '/services/insurance-claims', canonical: 'https://nimbusroofing.com/services/insurance-claims', label: 'Insurance Claim Adjusting & Supplements' },
  { path: '/services/commercial-tpo', canonical: 'https://nimbusroofing.com/services/commercial-tpo', label: 'Commercial TPO & Flat Roofing' },
  { path: '/areas/mckinney-tx', canonical: 'https://nimbusroofing.com/areas/mckinney-tx', label: 'McKinney TX Roofing Contractors' },
  { path: '/areas/frisco-tx', canonical: 'https://nimbusroofing.com/areas/frisco-tx', label: 'Frisco TX Roof Replacements' },
  { path: '/areas/plano-tx', canonical: 'https://nimbusroofing.com/areas/plano-tx', label: 'Plano TX Storm Damage Experts' },
  { path: '/areas/prosper-tx', canonical: 'https://nimbusroofing.com/areas/prosper-tx', label: 'Prosper TX Roofing Services' },
  { path: '/areas/celina-tx', canonical: 'https://nimbusroofing.com/areas/celina-tx', label: 'Celina TX Class 4 Roof Systems' },
  { path: '/about/dustin-moore-adjuster', canonical: 'https://nimbusroofing.com/about/dustin-moore-adjuster', label: 'Texas Licensed Adjuster Profile #2820344' }
];

export const FAQS = [
  {
    question: 'How do I know if my roof has hail damage after a North Texas storm?',
    answer: 'Hail damage is often invisible from the ground. While severe golf ball or baseball-sized hail causes obvious shingle dents, smaller 1-inch hail fractures the fiberglass matting underneath, creating micro-cracks that allow water to seep in over 6-12 months. Nimbus Roofing provides free 21-point drone and physical inspections to document shingle bruising, granule displacement, and soft metal collateral damage (gutters, AC fins, window wraps).'
  },
  {
    question: 'Why does having a Licensed Texas Adjuster on staff help my claim?',
    answer: 'Dustin Moore holds Texas Adjuster License #2820344. Typical roofing salespeople do not understand insurance policy endorsements, code-mandated supplements, or Xactimate estimating guidelines. Because Dustin has worked as an insurance adjuster, he communicates directly with your insurance company’s adjuster in their own technical language, ensuring no damaged decking, drip edge, or flashing is omitted from your settlement.'
  },
  {
    question: 'What is a Class 4 Impact Resistant Shingle and why should I upgrade?',
    answer: 'Class 4 shingles (like Owens Corning Duration STORM or GAF Timberline ArmorShield II) undergo the UL 2218 steel ball drop test without cracking. Most major Texas insurance carriers (State Farm, Allstate, Travelers, USAA, Farmers) offer premium discounts ranging from 15% to 30% annually for homeowners with Class 4 roofs, paying for the upgrade over just 2-3 years.'
  },
  {
    question: 'Can a contractor waive or absorb my insurance deductible in Texas?',
    answer: 'No. Under Texas House Bill 2102 (HB 2102), effective September 1, 2019, it is a Class B misdemeanor for a contractor to pay, rebate, waive, or absorb a homeowner’s deductible. Nimbus Roofing operates with 100% legal compliance and transparency, providing flexible financing options to ensure your out-of-pocket costs remain manageable without breaking state law.'
  },
  {
    question: 'How long does a complete roof replacement take?',
    answer: '95% of our residential roof replacements in McKinney, Frisco, and Plano are completed in just ONE single day. Our crews arrive at 7:00 AM, protect your landscaping and pool with tarps, strip the old shingles, replace rotted plywood, install complete underlayment and new shingles, and finish with triple magnetic nail sweeps by 5:30 PM.'
  },
  {
    question: 'What warranties do you offer?',
    answer: 'Because Nimbus Roofing is a factory-certified contractor with GAF and Owens Corning, we provide 50-Year Non-Prorated Lifetime Manufacturer Warranties covering both materials and factory labor, backed by our own 10-Year Leak-Free Workmanship Warranty.'
  }
];
