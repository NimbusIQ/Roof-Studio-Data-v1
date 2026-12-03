/**
 * Nimbus Roofing Multi-Domain Intelligence Graph
 * Type definitions for isolated verification domains, evidence provenance,
 * property digital twins, SATCALC geometry, and ClaimCore scope engines.
 */

// ============================================================================
// 1. Weather Intelligence Domain
// ============================================================================

export type WeatherEvidenceState =
  | 'FORECAST'
  | 'RADAR_INDICATED'
  | 'OBSERVED'
  | 'VERIFIED_REPORT';

export type WeatherProvider =
  | 'WeatherNext_3'
  | 'WeatherNext_2'
  | 'HRRR_3km'
  | 'NEXRAD_Level_II'
  | 'MRMS_MESH'
  | 'NWS_LSR'
  | 'NOAA_STORM_EVENTS'
  | 'SURFACE_WEATHER_STATION';

export interface WeatherEvidenceRecord {
  id: string;
  timestamp: string;
  hazard: 'HAIL' | 'WIND' | 'TORNADO' | 'LIGHTNING';
  evidence_state: WeatherEvidenceState;
  reported_size_in?: number;
  estimated_size_in?: number;
  wind_gust_mph?: number;
  confidence: number; // 0.0 to 1.0
  sources: WeatherProvider[];
  geoCenter: { lat: number; lon: number };
  boundingPolygon?: [number, number][];
  swathProbability: number;
  notes: string;
}

// ============================================================================
// 2. Property Intelligence & Digital Twin
// ============================================================================

export type SatcalcConfidenceLevel =
  | 'L0_USER_APPROXIMATION'
  | 'L1_FOOTPRINT_UNIFORM_SLOPE'
  | 'L2_FACET_GEOMETRY_PROVIDED'
  | 'L3_AERIAL_PHOTOGRAMMETRY'
  | 'L4_INDEPENDENTLY_CROSS_VALIDATED';

export type RoofGeometryMethod =
  | 'USER_INPUT'
  | 'FOOTPRINT_SLOPE'
  | 'FACET_MODEL'
  | 'AERIAL_REPORT'
  | 'FIELD_MEASUREMENT';

export interface RoofGeometryEvidence {
  method: RoofGeometryMethod;
  confidenceLevel: SatcalcConfidenceLevel;
  surfaceAreaSqFt: number;
  roofSquares: number;
  predominantPitch: string;
  pitchMultiplier: number;
  wastePercentage: number;
  confidence: number; // 0.0 to 1.0
  evidenceRefs: string[];
  facetsCount?: number;
  ridgeLinearFt?: number;
  valleyLinearFt?: number;
  rakeLinearFt?: number;
  eaveLinearFt?: number;
}

export interface PropertyRiskTwin {
  propertyId: string;
  address: string;
  city: string;
  zipCode: string;
  geo: {
    lat: number;
    lon: number;
    parcelId?: string;
  };
  structure: {
    roofAreaSqFt: number;
    roofSquares: number;
    predominantPitch: string;
    material: string;
    roofAgeEstimateYears: number;
    geometryEvidence: RoofGeometryEvidence;
  };
  weatherHistory: {
    date: string;
    event: string;
    maxHailSizeIn: number;
    evidenceState: WeatherEvidenceState;
    verifiedProvider: string;
  }[];
  currentStorm?: {
    stormEventId: string;
    distanceFromCoreMeters: number;
    observedHailIn?: number;
    radarEstimatedHailIn?: number;
    maxWindMph?: number;
    confidence: number;
    evidenceState: WeatherEvidenceState;
  };
  damageProbability: {
    roof: number;
    gutters: number;
    vents: number;
    screens: number;
    fence: number;
  };
  businessState: {
    crmLeadId?: string;
    customerId?: string;
    homeownerName?: string;
    phone?: string;
    email?: string;
    leadSource?: string;
    assignedRep?: string;
    notes?: string[];
    dateCaptured?: string;
    inspectionStatus: 'PENDING' | 'SCHEDULED' | 'COMPLETED' | 'NONE';
    claimStatus: 'NOT_FILED' | 'IN_ADJUSTMENT' | 'SCOPE_REVIEW' | 'APPROVED' | 'SUPPLEMENT_PENDING';
    projectStatus: 'PROSPECT' | 'ESTIMATING' | 'CONTRACTED' | 'MATERIALS_STAGED' | 'IN_PROGRESS' | 'COMPLETED';
  };
}

// ============================================================================
// 3. Claim Intelligence & Texas Compliance
// ============================================================================

export type SupplementReasonCode =
  | 'OMITTED_SCOPE'
  | 'QUANTITY_VARIANCE'
  | 'CODE_REQUIREMENT'
  | 'MANUFACTURER_REQUIREMENT'
  | 'DOCUMENTED_CONDITION';

export type SupplementRecommendation =
  | 'REVIEW'
  | 'SUPPORTED'
  | 'INSUFFICIENT_EVIDENCE';

export interface EvidenceReference {
  id: string;
  type: 'PHOTO' | 'CODE_MUNICIPAL' | 'MANUFACTURER_SPEC' | 'INVOICE' | 'FIELD_MEASUREMENT';
  title: string;
  sourceUrlOrRef: string;
  verified: boolean;
}

export interface SupplementCandidate {
  id: string;
  lineItemCandidate: string;
  category: string;
  carrierQuantity: number;
  contractorQuantity: number;
  unit: string;
  reason: SupplementReasonCode;
  reasonDescription: string;
  evidence: EvidenceReference[];
  pricingSource?: {
    provider: string;
    priceList: string;
    effectiveDate: string;
    estimatedUnitCost?: number;
  };
  recommendation: SupplementRecommendation;
  verifiedSupportedAmount?: number;
  complianceNotes: string; // Texas TDI boundary reminder
}

export interface ClaimScopeVariance {
  claimId: string;
  carrierName: string;
  claimNumber: string;
  policyholderName: string;
  carrier_rcv: number;
  contractor_scope_rcv: number;
  gross_scope_variance: number;
  verified_supported_delta: number;
  pending_evidence_delta: number;
  status: 'PENDING_HUMAN_AUDIT' | 'SUPPLEMENT_PREPARED' | 'CARRIER_SUBMITTED' | 'RECONCILED';
  candidates: SupplementCandidate[];
}

export type DeductibleEvidenceType =
  | 'cleared_check'
  | 'bank_transaction_record'
  | 'payment_receipt'
  | 'card_payment_record'
  | 'financing_record'
  | 'other_verifiable_payment';

export interface PolicyholderDeductibleEvidence {
  id: string;
  propertyId: string;
  requiredAmount: number;
  verifiedAmount: number;
  evidenceType: DeductibleEvidenceType;
  status: 'VERIFIED' | 'PENDING_DOCUMENTATION' | 'AUDIT_REQUIRED';
  documentReference: string;
  verificationTimestamp: string;
  texasHB2102Compliant: boolean;
}

// ============================================================================
// 4. Procurement Domain
// ============================================================================

export interface MaterialItemOrder {
  sku: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  notes?: string;
  supplierVerifiedSku: boolean;
}

export interface MaterialTakeoffOrder {
  orderId: string;
  propertyId: string;
  roofSquares: number;
  supplier: 'ABC_SUPPLY' | 'BEACON' | 'SRS_DISTRIBUTION';
  branchLocation: string;
  items: MaterialItemOrder[];
  humanApprovalRequired: boolean;
  humanApprovedBy?: string;
  approvalStatus: 'DRAFT' | 'PENDING_HUMAN_GATE' | 'APPROVED' | 'SUBMITTED_TO_API' | 'DELIVERED';
  deliveryDateTarget: string;
  deliveryAddress: string;
}

// ============================================================================
// 5. 10-Skill Taxonomy Nodes & Master Graph State
// ============================================================================

export interface SkillNodeInfo {
  id: string;
  categoryNumber: string;
  name: string;
  subSkills: string[];
  trustLevel: 'SENSING' | 'GEOMETRY' | 'CLAIMS_EVIDENCE' | 'OPERATIONS' | 'GROWTH' | 'INTEGRITY_GATE';
  currentStatus: 'IDLE' | 'ACTIVE_EVALUATING' | 'VERIFIED' | 'GATE_BLOCKED';
  gateRequirement: string;
  activeCount?: number;
}
