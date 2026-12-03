import React, { useState } from 'react';
import {
  PropertyRiskTwin,
  WeatherEvidenceState
} from '../types/intelligenceGraph';
import { PROPERTY_DIGITAL_TWINS } from '../data/intelligenceGraphData';
import {
  Home,
  MapPin,
  Ruler,
  CloudLightning,
  ShieldCheck,
  CheckCircle2,
  Layers,
  FileText,
  Phone,
  Mail,
  User,
  Copy,
  ExternalLink,
  Calendar,
  Wind,
  Check,
  Plus,
  Search,
  FileCheck,
  Tag,
  Clock,
  Send,
  Building
} from 'lucide-react';

export interface PropertyIntelligenceProps {
  initialProperty?: PropertyRiskTwin;
  leadId?: string;
  onSelectLead?: (leadId: string) => void;
  onNavigateToClaimCore?: (property: PropertyRiskTwin) => void;
  onNavigateToProcurement?: (property: PropertyRiskTwin) => void;
  className?: string;
}

export const PropertyIntelligence: React.FC<PropertyIntelligenceProps> = ({
  initialProperty,
  leadId,
  onSelectLead,
  onNavigateToClaimCore,
  onNavigateToProcurement,
  className = ''
}) => {
  // Master Property List
  const [properties, setProperties] = useState<PropertyRiskTwin[]>(PROPERTY_DIGITAL_TWINS);

  // Active Selected Property (resolved by initialProperty, leadId, or first available)
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(() => {
    if (leadId) {
      const match = PROPERTY_DIGITAL_TWINS.find(p => p.businessState.crmLeadId === leadId);
      if (match) return match.propertyId;
    }
    return initialProperty ? initialProperty.propertyId : PROPERTY_DIGITAL_TWINS[0].propertyId;
  });

  // Search & Filter
  const [leadSearchQuery, setLeadSearchQuery] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [newNoteText, setNewNoteText] = useState<string>('');
  const [noteSuccess, setNoteSuccess] = useState<boolean>(false);

  // New Weather Observation modal/form state
  const [showAddWeatherModal, setShowAddWeatherModal] = useState<boolean>(false);
  const [newWeatherDate, setNewWeatherDate] = useState<string>('2026-05-19');
  const [newWeatherEvent, setNewWeatherEvent] = useState<string>('Severe Hail Core (Ground Strike)');
  const [newWeatherHailSize, setNewWeatherHailSize] = useState<number>(2.0);
  const [newWeatherState, setNewWeatherState] = useState<WeatherEvidenceState>('VERIFIED_REPORT');
  const [newWeatherProvider, setNewWeatherProvider] = useState<string>('NWS_LSR');

  // Custom Lead Binding Form
  const [showBindLeadModal, setShowBindLeadModal] = useState<boolean>(false);
  const [customCrmLeadId, setCustomCrmLeadId] = useState<string>('');

  // Active property object
  const activeProperty = properties.find(p => p.propertyId === selectedPropertyId) || properties[0];

  // Helper to copy text to clipboard
  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  // Helper to update active property
  const updateActiveProperty = (updater: (prev: PropertyRiskTwin) => PropertyRiskTwin) => {
    setProperties(prevList =>
      prevList.map(p => (p.propertyId === activeProperty.propertyId ? updater(p) : p))
    );
  };

  // Switch active property
  const handleSelectProperty = (prop: PropertyRiskTwin) => {
    setSelectedPropertyId(prop.propertyId);
    if (onSelectLead && prop.businessState.crmLeadId) {
      onSelectLead(prop.businessState.crmLeadId);
    }
  };

  // Handle adding a CRM note
  const handleAddCrmNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    updateActiveProperty(prev => ({
      ...prev,
      businessState: {
        ...prev.businessState,
        notes: [
          `[${new Date().toISOString().split('T')[0]} - Field Note]: ${newNoteText.trim()}`,
          ...(prev.businessState.notes || [])
        ]
      }
    }));

    setNewNoteText('');
    setNoteSuccess(true);
    setTimeout(() => setNoteSuccess(false), 3000);
  };

  // Handle adding new weather observation
  const handleAddWeatherObservation = (e: React.FormEvent) => {
    e.preventDefault();
    updateActiveProperty(prev => ({
      ...prev,
      weatherHistory: [
        {
          date: newWeatherDate,
          event: newWeatherEvent,
          maxHailSizeIn: newWeatherHailSize,
          evidenceState: newWeatherState,
          verifiedProvider: newWeatherProvider
        },
        ...prev.weatherHistory
      ]
    }));
    setShowAddWeatherModal(false);
  };

  // Handle binding a custom CRM Lead ID
  const handleBindCustomLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCrmLeadId.trim()) return;

    updateActiveProperty(prev => ({
      ...prev,
      businessState: {
        ...prev.businessState,
        crmLeadId: customCrmLeadId.trim().toUpperCase()
      }
    }));
    setShowBindLeadModal(false);
    setCustomCrmLeadId('');
  };

  // Filtered property list for quick switcher
  const filteredProperties = properties.filter(p => {
    const q = leadSearchQuery.toLowerCase();
    return (
      p.address.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.zipCode.includes(q) ||
      (p.businessState.crmLeadId && p.businessState.crmLeadId.toLowerCase().includes(q)) ||
      (p.businessState.homeownerName && p.businessState.homeownerName.toLowerCase().includes(q))
    );
  });

  // Hail Size Descriptor Helper
  const getHailDescriptor = (sizeInches: number) => {
    if (sizeInches >= 2.5) return 'Tennis Ball / Baseball';
    if (sizeInches >= 2.25) return 'Hen Egg';
    if (sizeInches >= 1.75) return 'Golf Ball';
    if (sizeInches >= 1.5) return 'Ping Pong Ball';
    if (sizeInches >= 1.25) return 'Half Dollar';
    if (sizeInches >= 1.0) return 'Quarter';
    return 'Dime / Nickel';
  };

  return (
    <div className={`space-y-6 text-slate-100 ${className}`}>
      {/* ==================================================================== */}
      {/* 1. MASTER CRM LEAD LINKING HEADER */}
      {/* ==================================================================== */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        {/* Top Metadata Row: Lead ID & Cross-Domain Navigation */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider bg-blue-500/10 text-blue-400 px-2.5 py-0.5 rounded-full border border-blue-500/20 font-bold">
                Property Risk Twin • Domain 02
              </span>

              {/* CRM Lead ID Badge */}
              <div className="flex items-center space-x-1.5 bg-emerald-950/80 border border-emerald-500/40 px-3 py-0.5 rounded-full text-xs font-mono text-emerald-300 font-bold">
                <Tag className="w-3.5 h-3.5 text-emerald-400" />
                <span>CRM Lead: {activeProperty.businessState.crmLeadId || 'UNLINKED'}</span>
              </div>

              {/* Customer ID */}
              {activeProperty.businessState.customerId && (
                <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {activeProperty.businessState.customerId}
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2 pt-1">
              <Home className="w-6 h-6 text-blue-400 shrink-0" />
              <span>{activeProperty.address}</span>
            </h1>
            <p className="text-xs text-slate-400">
              {activeProperty.city}, TX {activeProperty.zipCode} • Parcel ID: <span className="font-mono text-slate-300">{activeProperty.geo.parcelId || 'Not Assigned'}</span>
            </p>
          </div>

          {/* Quick Action Handlers */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setShowBindLeadModal(true)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors border border-slate-700"
            >
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              <span>Bind CRM Lead</span>
            </button>

            {onNavigateToClaimCore && (
              <button
                onClick={() => onNavigateToClaimCore(activeProperty)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors shadow"
              >
                <FileCheck className="w-3.5 h-3.5" />
                <span>Claim Scope Engine</span>
              </button>
            )}

            {onNavigateToProcurement && (
              <button
                onClick={() => onNavigateToProcurement(activeProperty)}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors shadow"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Material Takeoff</span>
              </button>
            )}
          </div>
        </div>

        {/* Lead Switcher Bar & Homeowner Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          {/* Col 1: Homeowner / Customer Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-slate-400 text-[10px] font-mono uppercase font-bold">
              <span className="flex items-center space-x-1">
                <User className="w-3 h-3 text-blue-400" />
                <span>Homeowner Profile</span>
              </span>
              <span className="text-emerald-400">{activeProperty.businessState.leadSource || 'Direct Inbound'}</span>
            </div>

            <div className="font-bold text-sm text-white">
              {activeProperty.businessState.homeownerName || 'Property Owner On Record'}
            </div>

            <div className="space-y-1.5 text-slate-300">
              {activeProperty.businessState.phone && (
                <div className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono">{activeProperty.businessState.phone}</span>
                </div>
              )}
              {activeProperty.businessState.email && (
                <div className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{activeProperty.businessState.email}</span>
                </div>
              )}
              {activeProperty.businessState.assignedRep && (
                <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-850">
                  Assigned Specialist: <span className="text-blue-300 font-semibold">{activeProperty.businessState.assignedRep}</span>
                </div>
              )}
            </div>
          </div>

          {/* Col 2: CRM Lifecycle Stages (Interactive) */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
            <div className="text-slate-400 text-[10px] font-mono uppercase font-bold flex items-center space-x-1">
              <Clock className="w-3 h-3 text-indigo-400" />
              <span>CRM Lifecycle Stages</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {/* Inspection Status */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400">Inspection</span>
                <select
                  value={activeProperty.businessState.inspectionStatus}
                  onChange={e =>
                    updateActiveProperty(prev => ({
                      ...prev,
                      businessState: {
                        ...prev.businessState,
                        inspectionStatus: e.target.value as PropertyRiskTwin['businessState']['inspectionStatus']
                      }
                    }))
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white focus:ring-1 focus:ring-blue-500 font-bold"
                >
                  <option value="NONE">NONE</option>
                  <option value="PENDING">PENDING</option>
                  <option value="SCHEDULED">SCHEDULED</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>

              {/* Claim Status */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400">Claim</span>
                <select
                  value={activeProperty.businessState.claimStatus}
                  onChange={e =>
                    updateActiveProperty(prev => ({
                      ...prev,
                      businessState: {
                        ...prev.businessState,
                        claimStatus: e.target.value as PropertyRiskTwin['businessState']['claimStatus']
                      }
                    }))
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white focus:ring-1 focus:ring-blue-500 font-bold"
                >
                  <option value="NOT_FILED">NOT_FILED</option>
                  <option value="IN_ADJUSTMENT">IN_ADJUST</option>
                  <option value="SCOPE_REVIEW">SCOPE_REV</option>
                  <option value="APPROVED">APPROVED</option>
                  <option value="SUPPLEMENT_PENDING">SUPP_PEND</option>
                </select>
              </div>

              {/* Project Status */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400">Project</span>
                <select
                  value={activeProperty.businessState.projectStatus}
                  onChange={e =>
                    updateActiveProperty(prev => ({
                      ...prev,
                      businessState: {
                        ...prev.businessState,
                        projectStatus: e.target.value as PropertyRiskTwin['businessState']['projectStatus']
                      }
                    }))
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white focus:ring-1 focus:ring-blue-500 font-bold"
                >
                  <option value="PROSPECT">PROSPECT</option>
                  <option value="ESTIMATING">ESTIMATE</option>
                  <option value="CONTRACTED">CONTRACT</option>
                  <option value="MATERIALS_STAGED">STAGED</option>
                  <option value="IN_PROGRESS">IN_PROG</option>
                  <option value="COMPLETED">DONE</option>
                </select>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1">
              <span>Date Logged:</span>
              <span className="font-mono text-slate-200">{activeProperty.businessState.dateCaptured || '2026-05-19'}</span>
            </div>
          </div>

          {/* Col 3: Quick Lead Switcher */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-slate-400 text-[10px] font-mono uppercase font-bold">
              <span>Switch Active CRM Lead</span>
              <span className="text-blue-400">{properties.length} Leads</span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
              <input
                type="text"
                value={leadSearchQuery}
                onChange={e => setLeadSearchQuery(e.target.value)}
                placeholder="Search by Lead ID or address..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-3 py-1 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="max-h-24 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {filteredProperties.map(p => (
                <button
                  key={p.propertyId}
                  onClick={() => handleSelectProperty(p)}
                  className={`w-full text-left p-1.5 rounded-lg text-[11px] flex items-center justify-between transition-colors ${
                    p.propertyId === activeProperty.propertyId
                      ? 'bg-blue-600 text-white font-bold shadow'
                      : 'bg-slate-900 hover:bg-slate-850 text-slate-300'
                  }`}
                >
                  <div className="truncate pr-2">
                    <span className="font-mono text-[10px] mr-1 opacity-80">{p.businessState.crmLeadId || 'UNLINKED'}:</span>
                    <span>{p.address}</span>
                  </div>
                  <span className="shrink-0 text-[10px] opacity-75 font-mono">{p.city}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. CORE FIELDS: GEO-LOCATION & STRUCTURE MEASUREMENTS */}
      {/* ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Field 1: Geo-Location & Parcel Intelligence */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Geo-Location & Parcel GIS</h2>
                <p className="text-xs text-slate-400">High-precision parcel boundaries & North Texas coordinates</p>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${activeProperty.geo.lat},${activeProperty.geo.lon}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center space-x-1 font-mono font-bold"
            >
              <span>Satellite GIS</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-mono uppercase font-bold">Latitude / Longitude</span>
              <div className="font-mono font-bold text-white text-sm flex items-center justify-between">
                <span>{activeProperty.geo.lat.toFixed(4)}° N, {activeProperty.geo.lon.toFixed(4)}° W</span>
                <button
                  onClick={() => copyToClipboard(`${activeProperty.geo.lat}, ${activeProperty.geo.lon}`, 'coords')}
                  title="Copy Coordinates"
                  className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                >
                  {copiedField === 'coords' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">WGS 84 Ellipsoid Precision</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-mono uppercase font-bold">Tax Parcel ID</span>
              <div className="font-mono font-bold text-cyan-300 text-sm flex items-center justify-between">
                <span>{activeProperty.geo.parcelId || 'UNASSIGNED'}</span>
                {activeProperty.geo.parcelId && (
                  <button
                    onClick={() => copyToClipboard(activeProperty.geo.parcelId!, 'parcel')}
                    title="Copy Parcel ID"
                    className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                  >
                    {copiedField === 'parcel' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
              <span className="text-[10px] text-slate-500">Collin / Denton County Appraisal District</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-mono uppercase font-bold">Wind Exposure Zone</span>
              <div className="font-bold text-white text-sm flex items-center space-x-1.5">
                <Wind className="w-4 h-4 text-cyan-400" />
                <span>IRC 115 MPH Exposure B/C</span>
              </div>
              <span className="text-[10px] text-slate-500">6-Nail Fastener Pattern Mandated</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-mono uppercase font-bold">Building Code Jurisdiction</span>
              <div className="font-bold text-white text-sm flex items-center space-x-1.5">
                <Building className="w-4 h-4 text-indigo-400" />
                <span>{activeProperty.city} Building Dept</span>
              </div>
              <span className="text-[10px] text-emerald-400">IRC 2021 Drip Edge Required</span>
            </div>
          </div>
        </div>

        {/* Field 2: Structure & SATCALC Measurements */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                <Ruler className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Structure & Geometry Measurements</h2>
                <p className="text-xs text-slate-400">Decoupled SATCALC photogrammetric roof dimensions</p>
              </div>
            </div>

            {/* Confidence Level Badge */}
            <span
              className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg border ${
                activeProperty.structure.geometryEvidence.confidenceLevel === 'L4_INDEPENDENTLY_CROSS_VALIDATED'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : activeProperty.structure.geometryEvidence.confidenceLevel === 'L3_AERIAL_PHOTOGRAMMETRY'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
              }`}
            >
              {activeProperty.structure.geometryEvidence.confidenceLevel}
            </span>
          </div>

          {/* Primary Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 text-[10px] font-mono">Roof Squares</span>
              <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
                {activeProperty.structure.roofSquares.toFixed(1)} SQ
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                {activeProperty.structure.roofAreaSqFt.toLocaleString()} sq ft
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 text-[10px] font-mono">Predominant Pitch</span>
              <div className="text-lg font-bold text-blue-400 font-mono mt-0.5">
                {activeProperty.structure.predominantPitch}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                Multiplier: {activeProperty.structure.geometryEvidence.pitchMultiplier.toFixed(3)}
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 text-[10px] font-mono">Waste Allowance</span>
              <div className="text-lg font-bold text-amber-400 font-mono mt-0.5">
                {activeProperty.structure.geometryEvidence.wastePercentage}%
              </div>
              <span className="text-[10px] text-slate-500">Hips & Valleys</span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 text-[10px] font-mono">Roof Age</span>
              <div className="text-lg font-bold text-purple-400 font-mono mt-0.5">
                {activeProperty.structure.roofAgeEstimateYears} Yrs
              </div>
              <span className="text-[10px] text-slate-500">Estimate</span>
            </div>
          </div>

          {/* Linear Breakdown & Material */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-850 pb-2">
              <span className="text-slate-400">Current Material:</span>
              <span className="font-bold text-white">{activeProperty.structure.material}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-[11px] font-mono">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Planes</span>
                <span className="font-bold text-white">{activeProperty.structure.geometryEvidence.facetsCount || 16} Facets</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Ridge</span>
                <span className="font-bold text-blue-300">{activeProperty.structure.geometryEvidence.ridgeLinearFt || 60} LF</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Valley</span>
                <span className="font-bold text-amber-300">{activeProperty.structure.geometryEvidence.valleyLinearFt || 78} LF</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Rake</span>
                <span className="font-bold text-indigo-300">{activeProperty.structure.geometryEvidence.rakeLinearFt || 110} LF</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Eave</span>
                <span className="font-bold text-emerald-300">{activeProperty.structure.geometryEvidence.eaveLinearFt || 180} LF</span>
              </div>
            </div>

            {/* Evidence Artifacts */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10px] font-mono text-slate-400">
              <span>Evidence Artifacts:</span>
              {activeProperty.structure.geometryEvidence.evidenceRefs.map((ref, idx) => (
                <span key={idx} className="bg-slate-900 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                  {ref}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. WEATHER HISTORY & CURRENT STORM EXPOSURE */}
      {/* ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Field 3: Weather History */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Historical Weather Impacts</h2>
                <p className="text-xs text-slate-400">Verified severe storm encounters at this parcel</p>
              </div>
            </div>

            <button
              onClick={() => setShowAddWeatherModal(true)}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold flex items-center space-x-1 border border-slate-700 transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" />
              <span>Log Observation</span>
            </button>
          </div>

          <div className="space-y-3">
            {activeProperty.weatherHistory.map((w, idx) => (
              <div
                key={idx}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs transition-all hover:border-slate-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-white text-sm">{w.date}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        w.evidenceState === 'VERIFIED_REPORT'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : w.evidenceState === 'OBSERVED'
                          ? 'bg-blue-500/20 text-blue-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {w.evidenceState}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-amber-400 font-mono text-sm">{w.maxHailSizeIn.toFixed(2)}" Hail</span>
                    <span className="text-[10px] text-slate-500 block">({getHailDescriptor(w.maxHailSizeIn)})</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-850 pt-2">
                  <span>{w.event}</span>
                  <span className="font-mono text-slate-300">Provider: {w.verifiedProvider}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Field 4: Current Storm Exposure & Damage Probabilities */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20">
                <CloudLightning className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Current Storm Exposure</h2>
                <p className="text-xs text-slate-400">WeatherNext 3 & HRRR 3-km Convective Core Proximity</p>
              </div>
            </div>

            {activeProperty.currentStorm && (
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                  activeProperty.currentStorm.evidenceState === 'VERIFIED_REPORT'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                }`}
              >
                {activeProperty.currentStorm.evidenceState}
              </span>
            )}
          </div>

          {activeProperty.currentStorm ? (
            <div className="space-y-4 text-xs">
              {/* Proximity & Convective Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] font-mono">Core Distance</span>
                  <div className="text-sm font-bold text-white font-mono mt-0.5">
                    {activeProperty.currentStorm.distanceFromCoreMeters} m
                  </div>
                  <span className="text-[10px] text-slate-500">Meso Track</span>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] font-mono">Observed Hail</span>
                  <div className="text-sm font-bold text-amber-400 font-mono mt-0.5">
                    {activeProperty.currentStorm.observedHailIn ? `${activeProperty.currentStorm.observedHailIn}"` : 'Pending'}
                  </div>
                  <span className="text-[10px] text-slate-500">Ground Truth</span>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] font-mono">Radar MESH</span>
                  <div className="text-sm font-bold text-cyan-400 font-mono mt-0.5">
                    {activeProperty.currentStorm.radarEstimatedHailIn ? `${activeProperty.currentStorm.radarEstimatedHailIn}"` : 'N/A'}
                  </div>
                  <span className="text-[10px] text-slate-500">Reflectivity Aloft</span>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] font-mono">Max Wind</span>
                  <div className="text-sm font-bold text-indigo-400 font-mono mt-0.5">
                    {activeProperty.currentStorm.maxWindMph || 55} mph
                  </div>
                  <span className="text-[10px] text-slate-500">Peak Gust</span>
                </div>
              </div>

              {/* Component Vulnerability Breakdown */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <div className="text-slate-400 text-[10px] font-mono uppercase font-bold flex items-center justify-between">
                  <span>Component Damage Vulnerability Matrix</span>
                  <span className="text-emerald-400">Physically Modelled</span>
                </div>

                <div className="space-y-2">
                  {/* Roof */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">Shingle Field Rupture (Granule Displacement)</span>
                      <span className="font-mono font-bold text-emerald-400">
                        {(activeProperty.damageProbability.roof * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${activeProperty.damageProbability.roof * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Gutters */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">Seamless Gutters & Downspouts</span>
                      <span className="font-mono font-bold text-amber-400">
                        {(activeProperty.damageProbability.gutters * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full"
                        style={{ width: `${activeProperty.damageProbability.gutters * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Vents */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">Ridge & Turtle Vent Indentations</span>
                      <span className="font-mono font-bold text-indigo-400">
                        {(activeProperty.damageProbability.vents * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${activeProperty.damageProbability.vents * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Screens */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">Window Screens & Soft Metals</span>
                      <span className="font-mono font-bold text-cyan-400">
                        {(activeProperty.damageProbability.screens * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-500 rounded-full"
                        style={{ width: `${activeProperty.damageProbability.screens * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 text-center space-y-2">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
              <div className="font-bold text-white text-sm">No Active Convective Hazard</div>
              <p className="text-xs text-slate-400">
                WeatherNext 3 satellite radar indicates no severe storm core within 15 km of this parcel.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 4. CRM ACTIVITY FEED & ADJUSTER FIELD NOTES */}
      {/* ==================================================================== */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">CRM Field Notes & Adjuster Audit Log</h2>
              <p className="text-xs text-slate-400">
                Synchronized with Lead <span className="font-mono text-emerald-300">{activeProperty.businessState.crmLeadId || 'UNLINKED'}</span>
              </p>
            </div>
          </div>

          {noteSuccess && (
            <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4" />
              <span>Note Logged to Lead Record!</span>
            </span>
          )}
        </div>

        {/* Add Note Input */}
        <form onSubmit={handleAddCrmNote} className="flex gap-2">
          <input
            type="text"
            value={newNoteText}
            onChange={e => setNewNoteText(e.target.value)}
            placeholder="Type field inspection finding or adjuster note to record on this CRM lead..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors shadow"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Post Note</span>
          </button>
        </form>

        {/* Existing Notes List */}
        <div className="space-y-2 text-xs">
          {activeProperty.businessState.notes && activeProperty.businessState.notes.length > 0 ? (
            activeProperty.businessState.notes.map((note, i) => (
              <div
                key={i}
                className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-slate-300 flex items-start space-x-2.5"
              >
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                <div className="flex-1 leading-relaxed">{note}</div>
              </div>
            ))
          ) : (
            <div className="text-xs text-slate-500 italic py-2">No notes logged for this CRM lead yet.</div>
          )}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* MODAL: BIND CUSTOM CRM LEAD */}
      {/* ==================================================================== */}
      {showBindLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Tag className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Bind Property to CRM Lead</h3>
              </div>
              <button
                onClick={() => setShowBindLeadModal(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ×
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Link <span className="text-white font-bold">{activeProperty.address}</span> to an existing CRM lead number (e.g. <code className="text-emerald-300">CRM-7741</code>, <code className="text-emerald-300">CRM-8890</code>).
            </p>

            <form onSubmit={handleBindCustomLead} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold">CRM Lead Identifier</label>
                <input
                  type="text"
                  required
                  value={customCrmLeadId}
                  onChange={e => setCustomCrmLeadId(e.target.value)}
                  placeholder="e.g. CRM-7799"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBindLeadModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold"
                >
                  Confirm Lead Binding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: LOG FIELD WEATHER OBSERVATION */}
      {/* ==================================================================== */}
      {showAddWeatherModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <CloudLightning className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Log Physical Ground Weather Strike</h3>
              </div>
              <button
                onClick={() => setShowAddWeatherModal(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddWeatherObservation} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold">Event Date</label>
                <input
                  type="date"
                  required
                  value={newWeatherDate}
                  onChange={e => setNewWeatherDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold">Event Classification</label>
                <input
                  type="text"
                  required
                  value={newWeatherEvent}
                  onChange={e => setNewWeatherEvent(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-300 font-bold">Max Hail Size (Inches)</label>
                  <input
                    type="number"
                    step="0.25"
                    min="0.5"
                    max="5.0"
                    required
                    value={newWeatherHailSize}
                    onChange={e => setNewWeatherHailSize(parseFloat(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-bold">Evidence State</label>
                  <select
                    value={newWeatherState}
                    onChange={e => setNewWeatherState(e.target.value as WeatherEvidenceState)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                  >
                    <option value="VERIFIED_REPORT">VERIFIED_REPORT</option>
                    <option value="OBSERVED">OBSERVED</option>
                    <option value="RADAR_INDICATED">RADAR_INDICATED</option>
                    <option value="FORECAST">FORECAST</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold">Verified Provider / Source</label>
                <input
                  type="text"
                  required
                  value={newWeatherProvider}
                  onChange={e => setNewWeatherProvider(e.target.value)}
                  placeholder="e.g. NWS_LSR, Physical_Inspection_Audit"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddWeatherModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold shadow"
                >
                  Append Weather Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
