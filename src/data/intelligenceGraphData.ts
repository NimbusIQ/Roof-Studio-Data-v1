import {
  WeatherEvidenceRecord,
  PropertyRiskTwin,
  ClaimScopeVariance,
  PolicyholderDeductibleEvidence,
  MaterialTakeoffOrder,
  SkillNodeInfo
} from '../types/intelligenceGraph';

// ============================================================================
// 1. Weather Evidence Ingestion (Ensemble: WeatherNext 3 + HRRR 3-km + Radar + NWS)
// ============================================================================

export const WEATHER_EVIDENCE_RECORDS: WeatherEvidenceRecord[] = [
  {
    id: 'weath-001',
    timestamp: '2026-05-19T18:42:00Z',
    hazard: 'HAIL',
    evidence_state: 'VERIFIED_REPORT',
    reported_size_in: 2.25,
    estimated_size_in: 2.50,
    wind_gust_mph: 62,
    confidence: 1.0, // NWS Storm Spotter verified ground impact
    sources: ['NWS_LSR', 'NOAA_STORM_EVENTS', 'SURFACE_WEATHER_STATION'],
    geoCenter: { lat: 33.2201, lon: -96.6542 }, // McKinney West / Craig Ranch
    swathProbability: 0.98,
    notes: 'Ground spotter verified 2.25" Hen Egg size hail stones collected on Caney Creek Ln / Virginia Pkwy corridor. Shingle granule scouring and ridge cap splits verified.'
  },
  {
    id: 'weath-002',
    timestamp: '2026-05-19T18:31:00Z',
    hazard: 'HAIL',
    evidence_state: 'RADAR_INDICATED',
    estimated_size_in: 1.75,
    wind_gust_mph: 55,
    confidence: 0.78, // High radar reflectivity, waiting on ground verification
    sources: ['MRMS_MESH', 'NEXRAD_Level_II'],
    geoCenter: { lat: 33.1507, lon: -96.8236 }, // Frisco Starwood / Preston
    swathProbability: 0.82,
    notes: 'Dual-pol differential reflectivity (ZDR) depression with 66 dBZ core. Algorithmic MESH indicates 1.75" golf ball hail aloft; ground impact awaiting photo triage.'
  },
  {
    id: 'weath-003',
    timestamp: '2026-05-19T21:00:00Z',
    hazard: 'HAIL',
    evidence_state: 'FORECAST',
    estimated_size_in: 1.50,
    wind_gust_mph: 48,
    confidence: 0.65, // Forward convective forecast
    sources: ['WeatherNext_3', 'HRRR_3km'],
    geoCenter: { lat: 33.3242, lon: -96.6834 }, // Celina / Prosper North
    swathProbability: 0.71,
    notes: 'HRRR 3-km 18 UTC cycle simulated reflectivity paired with WeatherNext 3 satellite deep-learning output forecast 45-knot updraft helicity track crossing US-380.'
  },
  {
    id: 'weath-004',
    timestamp: '2026-05-19T18:50:00Z',
    hazard: 'WIND',
    evidence_state: 'OBSERVED',
    wind_gust_mph: 68,
    confidence: 0.92,
    sources: ['SURFACE_WEATHER_STATION', 'NEXRAD_Level_II'],
    geoCenter: { lat: 33.0198, lon: -96.6989 }, // Plano Legacy West
    swathProbability: 0.88,
    notes: 'Airport ASOS anemometer logged 68 mph straight-line rear-flank downdraft burst. Lifted shingle tabs and tree limb shear confirmed on radar velocity tilt.'
  }
];

// ============================================================================
// 2. Property Digital Twins (PropertyRiskTwin as Central Entity)
// ============================================================================

export const PROPERTY_DIGITAL_TWINS: PropertyRiskTwin[] = [
  {
    propertyId: 'prop-mckinney-01',
    address: '1308 Caney Creek Ln',
    city: 'McKinney',
    zipCode: '75071',
    geo: {
      lat: 33.2201,
      lon: -96.6542,
      parcelId: 'R-10928-00B-0140-1'
    },
    structure: {
      roofAreaSqFt: 6300,
      roofSquares: 63.0,
      predominantPitch: '8/12',
      material: 'Architectural Laminate (GAF Timberline HDZ)',
      roofAgeEstimateYears: 7,
      geometryEvidence: {
        method: 'AERIAL_REPORT',
        confidenceLevel: 'L3_AERIAL_PHOTOGRAMMETRY',
        surfaceAreaSqFt: 6300,
        roofSquares: 63.0,
        predominantPitch: '8/12',
        pitchMultiplier: 1.2018, // Math.sqrt((8/12)^2 + 1)
        wastePercentage: 12,
        confidence: 0.96,
        evidenceRefs: ['EagleView_Report_#EV-882194', 'TDI_Drone_Scan_#UAS-401'],
        facetsCount: 18,
        ridgeLinearFt: 60,
        valleyLinearFt: 78,
        rakeLinearFt: 110,
        eaveLinearFt: 180
      }
    },
    weatherHistory: [
      {
        date: '2026-05-19',
        event: 'Severe Hail Core (2.25")',
        maxHailSizeIn: 2.25,
        evidenceState: 'VERIFIED_REPORT',
        verifiedProvider: 'NWS_LSR'
      },
      {
        date: '2024-03-14',
        event: 'Golf Ball Hail Swath (1.75")',
        maxHailSizeIn: 1.75,
        evidenceState: 'VERIFIED_REPORT',
        verifiedProvider: 'NOAA_STORM_EVENTS'
      }
    ],
    currentStorm: {
      stormEventId: 'weath-001',
      distanceFromCoreMeters: 140,
      observedHailIn: 2.25,
      radarEstimatedHailIn: 2.50,
      maxWindMph: 62,
      confidence: 1.0,
      evidenceState: 'VERIFIED_REPORT'
    },
    damageProbability: {
      roof: 0.94,
      gutters: 0.89,
      vents: 0.92,
      screens: 0.76,
      fence: 0.65
    },
    businessState: {
      crmLeadId: 'CRM-7741',
      customerId: 'CUST-DUSTIN-01',
      homeownerName: 'Mark & Jennifer Davis',
      phone: '(214) 555-0192',
      email: 'jdavis.mckinney@gmail.com',
      leadSource: 'Storm Radar Convective Alert (Caney Creek)',
      assignedRep: 'Caleb Sterling (Field Specialist)',
      notes: [
        'Hail strike verified at 2.25" on 2026-05-19. Homeowner reported dented gutters and torn window screens.',
        'Initial drone scan uploaded (UAS-401). EagleView report #EV-882194 ordered and processed.',
        'Scope review meeting scheduled with Licensed Adjuster Dustin Moore (Lic #2820344).'
      ],
      dateCaptured: '2026-05-19',
      inspectionStatus: 'COMPLETED',
      claimStatus: 'SCOPE_REVIEW',
      projectStatus: 'ESTIMATING'
    }
  },
  {
    propertyId: 'prop-frisco-02',
    address: '4208 Craig Ranch Pkwy',
    city: 'McKinney / Frisco Border',
    zipCode: '75070',
    geo: {
      lat: 33.1654,
      lon: -96.7112,
      parcelId: 'R-22940-00A-0030-1'
    },
    structure: {
      roofAreaSqFt: 4850,
      roofSquares: 48.5,
      predominantPitch: '9/12',
      material: 'Owens Corning Oakridge',
      roofAgeEstimateYears: 11,
      geometryEvidence: {
        method: 'FACET_MODEL',
        confidenceLevel: 'L2_FACET_GEOMETRY_PROVIDED',
        surfaceAreaSqFt: 4850,
        roofSquares: 48.5,
        predominantPitch: '9/12',
        pitchMultiplier: 1.25, // Math.sqrt((9/12)^2 + 1)
        wastePercentage: 15,
        confidence: 0.88,
        evidenceRefs: ['HOA_Architectural_CAD_Plans_2015'],
        facetsCount: 14,
        ridgeLinearFt: 52,
        valleyLinearFt: 64,
        rakeLinearFt: 96,
        eaveLinearFt: 154
      }
    },
    weatherHistory: [
      {
        date: '2026-05-19',
        event: 'Radar-Indicated Hail Core (1.75")',
        maxHailSizeIn: 1.75,
        evidenceState: 'RADAR_INDICATED',
        verifiedProvider: 'MRMS_MESH'
      }
    ],
    currentStorm: {
      stormEventId: 'weath-002',
      distanceFromCoreMeters: 620,
      radarEstimatedHailIn: 1.75,
      maxWindMph: 55,
      confidence: 0.78,
      evidenceState: 'RADAR_INDICATED'
    },
    damageProbability: {
      roof: 0.78,
      gutters: 0.72,
      vents: 0.81,
      screens: 0.58,
      fence: 0.44
    },
    businessState: {
      crmLeadId: 'CRM-7782',
      customerId: 'CUST-CRAIG-02',
      homeownerName: 'Dr. Gregory Vance',
      phone: '(972) 555-0834',
      email: 'gvance@craigranch.net',
      leadSource: 'Website Instant Estimator & Satellite Scan',
      assignedRep: 'Sarah Jenkins (Senior Estimator)',
      notes: [
        'Radar MESH indicated 1.75" hail swath 620m from core. Downspouts and turtle vents exhibit spatter marks.',
        'Policyholder requested full drone facet analysis before carrier adjuster walk.',
        'Texas HB 2102 bank-neutral deductible ledger initialized for homeowner.'
      ],
      dateCaptured: '2026-05-20',
      inspectionStatus: 'SCHEDULED',
      claimStatus: 'IN_ADJUSTMENT',
      projectStatus: 'PROSPECT'
    }
  },
  {
    propertyId: 'prop-prosper-03',
    address: '1904 Windsong Trail',
    city: 'Prosper',
    zipCode: '75078',
    geo: {
      lat: 33.2389,
      lon: -96.7995,
      parcelId: 'R-40112-00C-0082-1'
    },
    structure: {
      roofAreaSqFt: 5400,
      roofSquares: 54.0,
      predominantPitch: '10/12',
      material: 'CertainTeed Landmark IR (Class 4)',
      roofAgeEstimateYears: 3,
      geometryEvidence: {
        method: 'FIELD_MEASUREMENT',
        confidenceLevel: 'L4_INDEPENDENTLY_CROSS_VALIDATED',
        surfaceAreaSqFt: 5400,
        roofSquares: 54.0,
        predominantPitch: '10/12',
        pitchMultiplier: 1.3017,
        wastePercentage: 14,
        confidence: 0.99,
        evidenceRefs: ['Hover_3D_BIM_Export', 'TDI_Adjuster_Pitch_Gauge_Audit'],
        facetsCount: 22,
        ridgeLinearFt: 68,
        valleyLinearFt: 92,
        rakeLinearFt: 130,
        eaveLinearFt: 195
      }
    },
    weatherHistory: [
      {
        date: '2026-05-19',
        event: 'Forecast Storm Path',
        maxHailSizeIn: 1.50,
        evidenceState: 'FORECAST',
        verifiedProvider: 'WeatherNext_3'
      }
    ],
    currentStorm: {
      stormEventId: 'weath-003',
      distanceFromCoreMeters: 1800,
      radarEstimatedHailIn: 1.50,
      maxWindMph: 48,
      confidence: 0.65,
      evidenceState: 'FORECAST'
    },
    damageProbability: {
      roof: 0.42, // Class 4 impact resistance lowers roof rupture probability
      gutters: 0.68,
      vents: 0.70,
      screens: 0.50,
      fence: 0.38
    },
    businessState: {
      crmLeadId: 'CRM-7801',
      customerId: 'CUST-PROSPER-03',
      homeownerName: 'Elena & Marcus Torres',
      phone: '(469) 555-9122',
      email: 'torres.prosper@outlook.com',
      leadSource: 'Roof Inspection Online Booking',
      assignedRep: 'Tyler Reed (Field Tech)',
      notes: [
        'Newer Class 4 roof (3 years old). Checked for granule displacement without shingle mat fractures.',
        'Ground-truth weather forecast shows storm path 1.8km west; pre-loss baseline scan recorded.'
      ],
      dateCaptured: '2026-05-21',
      inspectionStatus: 'PENDING',
      claimStatus: 'NOT_FILED',
      projectStatus: 'PROSPECT'
    }
  },
  {
    propertyId: 'prop-plano-04',
    address: '2412 Legacy Pines Dr',
    city: 'Plano',
    zipCode: '75024',
    geo: {
      lat: 33.0721,
      lon: -96.8214,
      parcelId: 'R-38192-00D-0044-1'
    },
    structure: {
      roofAreaSqFt: 5800,
      roofSquares: 58.0,
      predominantPitch: '8/12',
      material: 'GAF Timberline HDZ (Pewter Gray)',
      roofAgeEstimateYears: 9,
      geometryEvidence: {
        method: 'AERIAL_REPORT',
        confidenceLevel: 'L3_AERIAL_PHOTOGRAMMETRY',
        surfaceAreaSqFt: 5800,
        roofSquares: 58.0,
        predominantPitch: '8/12',
        pitchMultiplier: 1.2018,
        wastePercentage: 13,
        confidence: 0.95,
        evidenceRefs: ['EagleView_Report_#EV-901412', 'Plano_GIS_Tax_Map_Layer'],
        facetsCount: 16,
        ridgeLinearFt: 58,
        valleyLinearFt: 72,
        rakeLinearFt: 104,
        eaveLinearFt: 168
      }
    },
    weatherHistory: [
      {
        date: '2026-05-19',
        event: 'Severe Straight-Line Wind & Hail (1.75")',
        maxHailSizeIn: 1.75,
        evidenceState: 'OBSERVED',
        verifiedProvider: 'SURFACE_WEATHER_STATION'
      },
      {
        date: '2023-04-28',
        event: 'Quarter Hail Swath (1.00")',
        maxHailSizeIn: 1.00,
        evidenceState: 'VERIFIED_REPORT',
        verifiedProvider: 'NOAA_STORM_EVENTS'
      }
    ],
    currentStorm: {
      stormEventId: 'weath-004',
      distanceFromCoreMeters: 420,
      observedHailIn: 1.75,
      radarEstimatedHailIn: 2.00,
      maxWindMph: 68,
      confidence: 0.92,
      evidenceState: 'OBSERVED'
    },
    damageProbability: {
      roof: 0.88,
      gutters: 0.84,
      vents: 0.90,
      screens: 0.72,
      fence: 0.79
    },
    businessState: {
      crmLeadId: 'CRM-7815',
      customerId: 'CUST-PLANO-04',
      homeownerName: 'David K. Henderson',
      phone: '(214) 555-3419',
      email: 'david.henderson@plano-tech.com',
      leadSource: 'Severe Wind Gust Sensor Alert (68 mph ASOS)',
      assignedRep: 'Caleb Sterling (Field Specialist)',
      notes: [
        '68 mph gust lifted 12+ shingles on west exposure. Dented AC condenser fins and metal valley flashing.',
        'Physical test square completed: 14 bruises counted on north slope, 11 on west slope.',
        'Carrier scope received: $16,200. Prepared ClaimCore scope variance documenting omitted drip edge and starter course.'
      ],
      dateCaptured: '2026-05-22',
      inspectionStatus: 'COMPLETED',
      claimStatus: 'APPROVED',
      projectStatus: 'CONTRACTED'
    }
  },
  {
    propertyId: 'prop-allen-05',
    address: '815 Watters Creek Blvd',
    city: 'Allen',
    zipCode: '75013',
    geo: {
      lat: 33.1025,
      lon: -96.6718,
      parcelId: 'R-51004-00A-0112-1'
    },
    structure: {
      roofAreaSqFt: 4200,
      roofSquares: 42.0,
      predominantPitch: '7/12',
      material: 'Owens Corning Duration Storm (Class 4)',
      roofAgeEstimateYears: 5,
      geometryEvidence: {
        method: 'AERIAL_REPORT',
        confidenceLevel: 'L3_AERIAL_PHOTOGRAMMETRY',
        surfaceAreaSqFt: 4200,
        roofSquares: 42.0,
        predominantPitch: '7/12',
        pitchMultiplier: 1.1577,
        wastePercentage: 11,
        confidence: 0.94,
        evidenceRefs: ['EagleView_Report_#EV-918231'],
        facetsCount: 12,
        ridgeLinearFt: 44,
        valleyLinearFt: 48,
        rakeLinearFt: 82,
        eaveLinearFt: 140
      }
    },
    weatherHistory: [
      {
        date: '2026-05-19',
        event: 'Severe Hail Core (2.00")',
        maxHailSizeIn: 2.00,
        evidenceState: 'VERIFIED_REPORT',
        verifiedProvider: 'NWS_LSR'
      }
    ],
    currentStorm: {
      stormEventId: 'weath-001',
      distanceFromCoreMeters: 850,
      observedHailIn: 2.00,
      radarEstimatedHailIn: 2.25,
      maxWindMph: 58,
      confidence: 0.95,
      evidenceState: 'VERIFIED_REPORT'
    },
    damageProbability: {
      roof: 0.72,
      gutters: 0.82,
      vents: 0.88,
      screens: 0.69,
      fence: 0.54
    },
    businessState: {
      crmLeadId: 'CRM-7830',
      customerId: 'CUST-ALLEN-05',
      homeownerName: 'Chloe & Anthony Miller',
      phone: '(972) 555-7721',
      email: 'miller.allen.tx@gmail.com',
      leadSource: 'Google 5-Star Review Referral',
      assignedRep: 'Sarah Jenkins (Senior Estimator)',
      notes: [
        'Hail strikes verified by Allen spotters. Metal box vents punctured.',
        'Material takeoff generated for Owens Corning Duration Storm Class 4.',
        'Supervisor approval granted for ABC Supply distributor transmission.'
      ],
      dateCaptured: '2026-05-23',
      inspectionStatus: 'COMPLETED',
      claimStatus: 'APPROVED',
      projectStatus: 'MATERIALS_STAGED'
    }
  }
];

// ============================================================================
// 3. Claim Intelligence (Scope Variance, Candidate Engine, Bank-Neutral Evidence)
// ============================================================================

export const EXAMPLE_CLAIM_SCOPE_VARIANCE: ClaimScopeVariance = {
  claimId: 'CLM-TX-2026-9912',
  carrierName: 'State Farm Texas',
  claimNumber: 'TX-SF-00812938-01',
  policyholderName: 'Caney Creek Property Trust',
  carrier_rcv: 18450.00,
  contractor_scope_rcv: 27850.00,
  gross_scope_variance: 9400.00,
  verified_supported_delta: 6182.00,
  pending_evidence_delta: 3218.00,
  status: 'SUPPLEMENT_PREPARED',
  candidates: [
    {
      id: 'supp-01',
      lineItemCandidate: 'RFG DRIP - Drip Edge Perimeter Flashing',
      category: 'Roofing / Code Compliance',
      carrierQuantity: 0,
      contractorQuantity: 290,
      unit: 'LF',
      reason: 'CODE_REQUIREMENT',
      reasonDescription: 'IRC R905.2.8.5 mandate in City of McKinney code: Drip edge must be installed at eaves and gables. Carrier scope omitted entire perimeter flashing.',
      evidence: [
        {
          id: 'ev-01',
          type: 'CODE_MUNICIPAL',
          title: 'City of McKinney 2021 IRC Amendment Sec. R905.2.8.5',
          sourceUrlOrRef: 'https://mckinneytexas.org/building-codes/drip-edge-amendment',
          verified: true
        },
        {
          id: 'ev-02',
          type: 'PHOTO',
          title: 'Eave edge photo showing existing rotten rake board without flashing',
          sourceUrlOrRef: 'IMG_20260519_RAKE_EAVE.JPG',
          verified: true
        }
      ],
      pricingSource: {
        provider: 'Xactimate DFW Price List',
        priceList: 'TXDA8X_MAY26',
        effectiveDate: '2026-05-01',
        estimatedUnitCost: 4.82
      },
      recommendation: 'SUPPORTED',
      verifiedSupportedAmount: 1397.80,
      complianceNotes: 'Scope documentation only; contractor submits municipal code requirement and photo evidence to adjuster as contractor supplement.'
    },
    {
      id: 'supp-02',
      lineItemCandidate: 'RFG IWS - Ice & Water Shield at Eaves & Valleys',
      category: 'Roofing / Underlayment',
      carrierQuantity: 0,
      contractorQuantity: 78,
      unit: 'LF',
      reason: 'MANUFACTURER_REQUIREMENT',
      reasonDescription: 'Owens Corning & GAF manufacturer installation specifications require self-adhering modified bitumen leak barrier in all closed valley valleys and low-slope eaves.',
      evidence: [
        {
          id: 'ev-03',
          type: 'MANUFACTURER_SPEC',
          title: 'Owens Corning Duration Storm Technical Specification Manual Rev 4',
          sourceUrlOrRef: 'OC-DOC-VALLEY-SPEC-2026',
          verified: true
        }
      ],
      pricingSource: {
        provider: 'Xactimate DFW Price List',
        priceList: 'TXDA8X_MAY26',
        effectiveDate: '2026-05-01',
        estimatedUnitCost: 2.15
      },
      recommendation: 'SUPPORTED',
      verifiedSupportedAmount: 838.50,
      complianceNotes: 'Item submitted per manufacturer warranty guidelines to preserve homeowner non-prorated system coverage.'
    },
    {
      id: 'supp-03',
      lineItemCandidate: 'RFG STEEP - Steep Slope Labor Surcharge (>7/12 to 9/12)',
      category: 'Roofing / Labor',
      carrierQuantity: 0,
      contractorQuantity: 63,
      unit: 'SQ',
      reason: 'QUANTITY_VARIANCE',
      reasonDescription: 'Carrier estimate applied flat pitch labor. Photogrammetric 3D model verifies 8/12 slope across 100% of dwelling facets.',
      evidence: [
        {
          id: 'ev-04',
          type: 'FIELD_MEASUREMENT',
          title: 'TDI Adjuster Digital Pitch Gauge Audit & EagleView Facet Slope Schedule',
          sourceUrlOrRef: 'EV-882194-SLOPE-AUDIT.PDF',
          verified: true
        }
      ],
      pricingSource: {
        provider: 'Xactimate DFW Price List',
        priceList: 'TXDA8X_MAY26',
        effectiveDate: '2026-05-01',
        estimatedUnitCost: 39.40
      },
      recommendation: 'SUPPORTED',
      verifiedSupportedAmount: 2482.20,
      complianceNotes: 'Verified via pitch gauge photos and 3D slope report.'
    },
    {
      id: 'supp-04',
      lineItemCandidate: 'RFG RIDGV - High Profile Ridge Cap (Class 4 Impact)',
      category: 'Roofing / Shingles',
      carrierQuantity: 0,
      contractorQuantity: 60,
      unit: 'LF',
      reason: 'OMITTED_SCOPE',
      reasonDescription: 'Carrier scope allowed standard 3-tab shingle cap; existing roof and manufacturer Class 4 system requires SBS modified impact-rated ridge cap.',
      evidence: [
        {
          id: 'ev-05',
          type: 'PHOTO',
          title: 'Macro photos of fractured existing impact ridge caps',
          sourceUrlOrRef: 'IMG_RIDGE_SBS_FRACTURE.JPG',
          verified: true
        }
      ],
      pricingSource: {
        provider: 'Xactimate DFW Price List',
        priceList: 'TXDA8X_MAY26',
        effectiveDate: '2026-05-01',
        estimatedUnitCost: 24.39
      },
      recommendation: 'SUPPORTED',
      verifiedSupportedAmount: 1463.50,
      complianceNotes: 'Documentation submitted to carrier claims desk with manufacturer matching certification.'
    },
    {
      id: 'supp-05',
      lineItemCandidate: 'GUTTER - 6" Seamless Aluminum Gutter Replacement',
      category: 'Gutters / Metal',
      carrierQuantity: 0,
      contractorQuantity: 180,
      unit: 'LF',
      reason: 'DOCUMENTED_CONDITION',
      reasonDescription: 'Collateral impact damage: 42 distinct hail dings >1.5" diameter causing water ponding along western eave gutter run.',
      evidence: [
        {
          id: 'ev-06',
          type: 'PHOTO',
          title: 'Chalked gutter impact photo series with scale gauge',
          sourceUrlOrRef: 'IMG_GUTTER_DENT_CHALK.JPG',
          verified: false // Waiting on 2 additional photos from crew
        }
      ],
      pricingSource: {
        provider: 'Xactimate DFW Price List',
        priceList: 'TXDA8X_MAY26',
        effectiveDate: '2026-05-01',
        estimatedUnitCost: 17.88
      },
      recommendation: 'REVIEW',
      verifiedSupportedAmount: 0,
      complianceNotes: 'Pending evidence: 2 additional elevation photos required before contractor supplement submission.'
    }
  ]
};

// ============================================================================
// 4. Bank-Neutral Deductible Payment Evidence (Texas HB 2102 Compliance)
// ============================================================================

export const EXAMPLE_DEDUCTIBLE_EVIDENCE: PolicyholderDeductibleEvidence = {
  id: 'ded-ev-4412',
  propertyId: 'prop-mckinney-01',
  requiredAmount: 2500.00,
  verifiedAmount: 2500.00,
  evidenceType: 'bank_transaction_record',
  status: 'VERIFIED',
  documentReference: 'ACH Electronic Remittance Ref #TX-DEP-994812 to Escrow Operating Account',
  verificationTimestamp: '2026-05-20T14:15:00Z',
  texasHB2102Compliant: true
};

// ============================================================================
// 5. Procurement Takeoff (63-SQ Owens Corning Duration Storm Fixture)
// ============================================================================

export const EXAMPLE_63SQ_MATERIAL_ORDER: MaterialTakeoffOrder = {
  orderId: 'PO-ABC-2026-63SQ',
  propertyId: 'prop-mckinney-01',
  roofSquares: 63.0,
  supplier: 'ABC_SUPPLY',
  branchLocation: 'Branch #142 - McKinney / Frisco Central (Hwy 380)',
  deliveryDateTarget: '2026-05-23T07:30:00Z',
  deliveryAddress: '1308 Caney Creek Ln, McKinney, TX 75071',
  humanApprovalRequired: true,
  approvalStatus: 'PENDING_HUMAN_GATE',
  items: [
    {
      sku: 'OC-DUR-STORM-BLK',
      name: 'Owens Corning Duration Storm Class 4 Shingles - Onyx Black',
      category: 'Shingles',
      quantity: 187,
      unit: 'Bundles (3 bundles/SQ + 10% waste)',
      notes: 'UL 2218 Class 4 Impact SBS Modified',
      supplierVerifiedSku: true
    },
    {
      sku: 'OC-PRO-ARMOR-SYN',
      name: 'ProArmor High-Performance Synthetic Roof Underlayment',
      category: 'Underlayment',
      quantity: 7,
      unit: 'Rolls (10 SQ/roll)',
      notes: 'Exceeds ASTM D226 & ASTM D4869',
      supplierVerifiedSku: true
    },
    {
      sku: 'OC-WEATHER-LOCK-G',
      name: 'WeatherLock G Granulated Self-Sealing Ice & Water Barrier',
      category: 'Leak Barrier',
      quantity: 2,
      unit: 'Rolls (2 SQ/roll)',
      notes: 'Applied in valleys and around flashing collars',
      supplierVerifiedSku: true
    },
    {
      sku: 'OC-STARTER-STRIP',
      name: 'Starter Shingle Roll / Bundles (Universal Eave & Rake)',
      category: 'Starter',
      quantity: 4,
      unit: 'Bundles',
      notes: 'Pre-cut sealant bead for 130 MPH wind uplift',
      supplierVerifiedSku: true
    },
    {
      sku: 'DRIP-EDGE-RETAINED',
      name: 'Existing 2"x2" Painted Aluminum Drip Edge Flashing',
      category: 'Flashing',
      quantity: 0,
      unit: 'LF (Existing verified code compliant and intact per physical inspection)',
      notes: 'Zero replacement needed per field adjuster report',
      supplierVerifiedSku: true
    },
    {
      sku: 'FAST-PLASTIC-CAPS',
      name: '1" Electro-Galvanized Round Plastic Ring-Shank Cap Nails',
      category: 'Fasteners',
      quantity: 4,
      unit: 'Boxes (2,000 count/box)',
      notes: 'Code-mandated underlayment mechanical fastening',
      supplierVerifiedSku: true
    },
    {
      sku: 'FAST-COIL-NAILS-125',
      name: '1-1/4" Hot-Dipped Galvanized Smooth-Shank Roofing Coil Nails',
      category: 'Fasteners',
      quantity: 3,
      unit: 'Boxes (7,200 count/box)',
      notes: 'Meets ASTM F1667 6-nail high-wind zone requirement',
      supplierVerifiedSku: true
    },
    {
      sku: 'CHEM-SILICONE-BLK',
      name: 'Solar Seal 900 / High-Performance Terpolymer Elastomeric Sealant',
      category: 'Sealants',
      quantity: 6,
      unit: 'Tubes (10.3 oz)',
      notes: 'Black finish for flashing and pipe collar seals',
      supplierVerifiedSku: true
    },
    {
      sku: 'PAINT-ROOF-SPRAY-BLK',
      name: 'Rust-Oleum High-Heat Industrial Roof Accessory Spray Paint',
      category: 'Aesthetic / Finishing',
      quantity: 5,
      unit: 'Cans (12 oz) Satin Black',
      notes: 'Vent stack and B-vent pipe collar coating',
      supplierVerifiedSku: true
    },
    {
      sku: 'VENT-VENTURE-RIDGE',
      name: 'Shingle-Over 4-Foot Sectional Rigid Baffled Ridge Vent',
      category: 'Ventilation',
      quantity: 15,
      unit: 'Strips (60 Linear Feet total)',
      notes: 'Internal weather filter, 18 sq in NFA/LF',
      supplierVerifiedSku: true
    },
    {
      sku: 'VENT-GOOSENECK-BRN',
      name: 'Heavy-Gauge Galvanized Gooseneck Roof Dryer Vent Cap with Damper',
      category: 'Penetrations',
      quantity: 3,
      unit: 'Units (Color: Brown)',
      notes: 'Integrated backdraft flapper and pest screen',
      supplierVerifiedSku: true
    }
  ]
};

// ============================================================================
// 6. Complete 10-Skill Taxonomy Nodes
// ============================================================================

export const NIMBUS_10_SKILLS: SkillNodeInfo[] = [
  {
    id: 'skill-01',
    categoryNumber: '01',
    name: 'Weather Intelligence',
    subSkills: ['forecast.weather', 'detect.hail', 'detect.wind', 'verify.storm', 'build.swath'],
    trustLevel: 'SENSING',
    currentStatus: 'VERIFIED',
    gateRequirement: 'Evidence State Tagging (FORECAST vs RADAR vs VERIFIED_REPORT)',
    activeCount: 4
  },
  {
    id: 'skill-02',
    categoryNumber: '02',
    name: 'Property Intelligence',
    subSkills: ['resolve.property', 'enrich.parcel', 'calculate.exposure', 'maintain.digital-twin'],
    trustLevel: 'GEOMETRY',
    currentStatus: 'VERIFIED',
    gateRequirement: 'PropertyRiskTwin Parcel & Aerial Resolution',
    activeCount: 3
  },
  {
    id: 'skill-03',
    categoryNumber: '03',
    name: 'Inspection Intelligence',
    subSkills: ['intake.inspection', 'analyze.photos', 'classify.visible-damage', 'build.evidence-manifest'],
    trustLevel: 'CLAIMS_EVIDENCE',
    currentStatus: 'ACTIVE_EVALUATING',
    gateRequirement: 'FAA Part 107 Drone Photo Metadata & Micro-Damage Hash',
    activeCount: 6
  },
  {
    id: 'skill-04',
    categoryNumber: '04',
    name: 'SATCALC',
    subSkills: ['calculate.pitch', 'calculate.facets', 'calculate.surface-area', 'calculate.waste', 'reconcile.measurements'],
    trustLevel: 'GEOMETRY',
    currentStatus: 'VERIFIED',
    gateRequirement: 'L0-L4 Confidence Hierarchy & Single-Plane vs Multi-Plane Isolation',
    activeCount: 2
  },
  {
    id: 'skill-05',
    categoryNumber: '05',
    name: 'ClaimCore',
    subSkills: ['extract.carrier-estimate', 'normalize.line-items', 'compare.scope', 'identify.omissions', 'attach.code-evidence', 'draft.supplement'],
    trustLevel: 'CLAIMS_EVIDENCE',
    currentStatus: 'VERIFIED',
    gateRequirement: 'Dynamic Xactimate Price List Adapter + Scope Variance Audit',
    activeCount: 5
  },
  {
    id: 'skill-06',
    categoryNumber: '06',
    name: 'Compliance',
    subSkills: ['texas.contractor-claims-boundary', 'deductible-compliance', 'representation-language', 'approval-policy'],
    trustLevel: 'INTEGRITY_GATE',
    currentStatus: 'VERIFIED',
    gateRequirement: 'Texas TDI Adjuster Boundary (No Claim Representation) + Bank-Neutral HB 2102 Proof',
    activeCount: 4
  },
  {
    id: 'skill-07',
    categoryNumber: '07',
    name: 'Procurement',
    subSkills: ['create.material-takeoff', 'normalize.sku', 'validate.quantity', 'create.purchase-order', 'verify.delivery'],
    trustLevel: 'OPERATIONS',
    currentStatus: 'ACTIVE_EVALUATING',
    gateRequirement: 'Human Approval Gate Before ABC Supply / Beacon API Submission',
    activeCount: 1
  },
  {
    id: 'skill-08',
    categoryNumber: '08',
    name: 'Operations',
    subSkills: ['schedule.job', 'schedule.crew', 'monitor.delivery', 'completion.certificate', 'invoice.reconciliation'],
    trustLevel: 'OPERATIONS',
    currentStatus: 'IDLE',
    gateRequirement: 'Site Staging & Pre-Installation Safety Sign-Off',
    activeCount: 2
  },
  {
    id: 'skill-09',
    categoryNumber: '09',
    name: 'Growth',
    subSkills: ['rank.storm-properties', 'generate.local-content', 'launch.geo-campaign', 'route.leads'],
    trustLevel: 'GROWTH',
    currentStatus: 'IDLE',
    gateRequirement: 'Verified Hail Swath Intersection Gate (No Unverified Canvassing)',
    activeCount: 3
  },
  {
    id: 'skill-10',
    categoryNumber: '10',
    name: 'TruthLayer',
    subSkills: ['verify.claim', 'verify.measurement', 'verify.weather', 'verify.financial', 'verify.external-action', 'preserve.audit-trail'],
    trustLevel: 'INTEGRITY_GATE',
    currentStatus: 'VERIFIED',
    gateRequirement: 'Cryptographic Audit Hash & Full Provenance Record Preservation',
    activeCount: 12
  }
];
