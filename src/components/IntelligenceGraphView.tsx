import React, { useState } from 'react';
import {
  WEATHER_EVIDENCE_RECORDS,
  PROPERTY_DIGITAL_TWINS,
  EXAMPLE_CLAIM_SCOPE_VARIANCE,
  EXAMPLE_DEDUCTIBLE_EVIDENCE,
  EXAMPLE_63SQ_MATERIAL_ORDER,
  NIMBUS_10_SKILLS
} from '../data/intelligenceGraphData';
import {
  WeatherEvidenceRecord,
  PropertyRiskTwin,
  SatcalcConfidenceLevel
} from '../types/intelligenceGraph';
import { PropertyIntelligence } from './PropertyIntelligence';
import {
  Network,
  CloudLightning,
  Home,
  FileCheck2,
  PackageCheck,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Layers,
  Info,
  Scale,
  Lock,
  Unlock,
  Send,
  FileText
} from 'lucide-react';

export const IntelligenceGraphView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'master' | 'weather' | 'property' | 'claim' | 'procurement' | 'taxonomy'>('master');
  const [selectedTwin, setSelectedTwin] = useState<PropertyRiskTwin>(PROPERTY_DIGITAL_TWINS[0]);
  const [selectedWeather, setSelectedWeather] = useState<WeatherEvidenceRecord>(WEATHER_EVIDENCE_RECORDS[0]);
  
  // SATCALC interactive simulator state
  const [satcalcFootprint, setSatcalcFootprint] = useState<number>(3500);
  const [satcalcPitch, setSatcalcPitch] = useState<number>(8); // 8/12
  const [satcalcWaste, setSatcalcWaste] = useState<number>(12); // 12%
  const [satcalcConfidence, setSatcalcConfidence] = useState<SatcalcConfidenceLevel>('L3_AERIAL_PHOTOGRAMMETRY');

  // Procurement order state
  const [materialOrder, setMaterialOrder] = useState(EXAMPLE_63SQ_MATERIAL_ORDER);
  const [humanApproved, setHumanApproved] = useState<boolean>(false);
  const [orderTransmitted, setOrderTransmitted] = useState<boolean>(false);

  // Math for SATCALC
  const slopeMultiplier = Math.sqrt(Math.pow(satcalcPitch / 12, 2) + 1);
  const calculatedSurfaceSqFt = Math.round(satcalcFootprint * slopeMultiplier);
  const calculatedSquaresWithWaste = ((calculatedSurfaceSqFt * (1 + satcalcWaste / 100)) / 100).toFixed(1);

  const handleApproveAndSubmitOrder = () => {
    if (!humanApproved) return;
    setOrderTransmitted(true);
    setMaterialOrder(prev => ({
      ...prev,
      approvalStatus: 'SUBMITTED_TO_API',
      humanApprovedBy: 'Dustin Moore (Adjuster #2820344)'
    }));
  };

  return (
    <div className="w-full space-y-6 text-slate-100 font-sans pb-16">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center space-x-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
              <Network className="w-4 h-4 text-cyan-300 animate-pulse" />
              <span>Nimbus Roofing Multi-Domain Intelligence Graph • Architecture v3.0</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Decoupled Trust Domains & Verification Control Plane
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Eliminating monolithic "sovereign swarm" hallucinations. Strictly isolating sensing, geometry, insurance claim scope, and operations behind independent verification gates and human approvals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-slate-300">WeatherNext 3 + HRRR Active</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono flex items-center space-x-1.5">
              <Scale className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-slate-300">TDI Compliance Gated</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 mt-5 overflow-x-auto pb-1 border-t border-slate-800/80 pt-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('master')}
            className={`px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'master' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Master Graph Loop</span>
          </button>

          <button
            onClick={() => setActiveTab('weather')}
            className={`px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'weather' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <CloudLightning className="w-3.5 h-3.5 text-amber-400" />
            <span>01 Weather Sensing (WeatherNext 3)</span>
          </button>

          <button
            onClick={() => setActiveTab('property')}
            className={`px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'property' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Home className="w-3.5 h-3.5 text-emerald-400" />
            <span>02 Property Twins & SATCALC</span>
          </button>

          <button
            onClick={() => setActiveTab('claim')}
            className={`px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'claim' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>03 ClaimCore & Texas Compliance</span>
          </button>

          <button
            onClick={() => setActiveTab('procurement')}
            className={`px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'procurement' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <PackageCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>04 Operations & 63-SQ PO</span>
          </button>

          <button
            onClick={() => setActiveTab('taxonomy')}
            className={`px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'taxonomy' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            <span>10-Skill Taxonomy</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* TAB 1: MASTER GRAPH LOOP & ARCHITECTURE OVERVIEW */}
      {/* ==================================================================== */}
      {activeTab === 'master' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Visual Architecture Flow Diagram */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-blue-400 uppercase tracking-wider">Operational Pipeline</div>
                <h2 className="text-base sm:text-lg font-bold text-white">Nimbus Master Graph Flow: Ingest → Gate → Isolate → Verify → Loop</h2>
              </div>
              <span className="text-[11px] text-slate-400 font-mono bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                Zero Unverified Execution
              </span>
            </div>

            {/* Stage Cards Flow */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              {/* Step 1 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 relative">
                <div className="flex items-center justify-between text-slate-400 text-[10px] font-mono font-bold uppercase">
                  <span>Stage 01 • Ingest</span>
                  <span className="text-emerald-400">Live</span>
                </div>
                <div className="font-bold text-sm text-white flex items-center space-x-2">
                  <CloudLightning className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Multi-Source Ingest</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Raw observations and predictions ingested with immutable provenance:
                </p>
                <div className="space-y-1 font-mono text-[10px] text-slate-300 bg-slate-900/80 p-2 rounded border border-slate-800/80">
                  <div>• WeatherNext 3 (Google AI Satellite)</div>
                  <div>• NOAA HRRR (3-km Convective)</div>
                  <div>• MRMS & NEXRAD Radar</div>
                  <div>• County Tax Parcel GIS</div>
                  <div>• Lead / CRM Records</div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-blue-900/60 space-y-3 relative">
                <div className="flex items-center justify-between text-blue-400 text-[10px] font-mono font-bold uppercase">
                  <span>Stage 02 • Truth Gate</span>
                  <span className="text-cyan-400 font-bold">Enforced</span>
                </div>
                <div className="font-bold text-sm text-white flex items-center space-x-2">
                  <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Truth / Verification Gate</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Normalizes units, timestamps, and coordinates. Enforces strict evidence states:
                </p>
                <div className="space-y-1 font-mono text-[10px] text-slate-300 bg-slate-900/80 p-2 rounded border border-slate-800/80">
                  <div className="text-amber-400">• FORECAST (Confidence &lt; 0.70)</div>
                  <div className="text-blue-400">• RADAR_INDICATED (0.75-0.85)</div>
                  <div className="text-emerald-400">• VERIFIED_REPORT (1.00 Ground)</div>
                  <div className="text-slate-400">↳ Never promote without proof!</div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 relative">
                <div className="flex items-center justify-between text-slate-400 text-[10px] font-mono font-bold uppercase">
                  <span>Stage 03 • Isolated Domains</span>
                  <span className="text-emerald-400">3 Branches</span>
                </div>
                <div className="font-bold text-sm text-white flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Domain Isolation</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Decoupled trust tiers preventing mixed hallucinations:
                </p>
                <div className="space-y-1 font-mono text-[10px] text-slate-300 bg-slate-900/80 p-2 rounded border border-slate-800/80">
                  <div>1. Weather: Swaths & alerts</div>
                  <div>2. Property: Digital Twins & SATCALC</div>
                  <div>3. ClaimCore: Scope & Evidence</div>
                  <div className="text-emerald-400">↳ All feed Operations & Marketing</div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-amber-900/60 space-y-3 relative">
                <div className="flex items-center justify-between text-amber-400 text-[10px] font-mono font-bold uppercase">
                  <span>Stage 04 • Action Gate</span>
                  <span className="text-amber-400 font-bold">Mandatory</span>
                </div>
                <div className="font-bold text-sm text-white flex items-center space-x-2">
                  <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Human Approval Gate</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  No purchase order, SMS broadcast, or insurer submission executes autonomously:
                </p>
                <div className="space-y-1 font-mono text-[10px] text-slate-300 bg-slate-900/80 p-2 rounded border border-slate-800/80">
                  <div>• Human supervisor sign-off</div>
                  <div>• Supplier PO dispatch to ABC Supply</div>
                  <div>• Verification of execution receipt</div>
                  <div className="text-emerald-400">↳ Cryptographic audit & loop</div>
                </div>
              </div>
            </div>

            {/* Crucial Distinctions Callout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/50 space-y-2">
                <div className="font-bold text-blue-300 flex items-center space-x-1.5 text-sm">
                  <Info className="w-4 h-4 text-cyan-400" />
                  <span>Core Principle: Property as Central Entity</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  In the multi-domain graph, the <strong className="text-white">Property Digital Twin</strong> is the central entity, not the fleeting storm. The lifecycle flows: <code className="text-cyan-300 text-[11px]">Storm → Property Digital Twin → Probable Exposure → Inspection → Evidence → Scope → Claim Documentation → Material Takeoff → Supplier PO → Installation → Completion</code>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/50 space-y-2">
                <div className="font-bold text-amber-300 flex items-center space-x-1.5 text-sm">
                  <Scale className="w-4 h-4 text-amber-400" />
                  <span>Texas TDI Regulatory Boundary Gating</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Texas prohibits contractors performing work from acting as public adjusters or negotiating settlements. The ClaimCore engine is strictly bounded to <strong className="text-white">scope documentation, estimate comparison, evidence assembly, and contractor supplement preparation</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Domain Matrix Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              onClick={() => setActiveTab('weather')}
              className="bg-slate-900 hover:bg-slate-850 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer space-y-3 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                  <CloudLightning className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">Domain 01</span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">Weather Intelligence</h3>
                <p className="text-xs text-slate-400 mt-1">
                  WeatherNext 3 satellite AI + HRRR 3-km ensemble. Distinct evidence state tagging preventing false alarms.
                </p>
              </div>
              <div className="text-xs text-blue-400 font-bold flex items-center space-x-1 pt-1">
                <span>Inspect Sensing Models</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div
              onClick={() => setActiveTab('property')}
              className="bg-slate-900 hover:bg-slate-850 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer space-y-3 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                  <Home className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">Domain 02</span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">Property Twins & SATCALC</h3>
                <p className="text-xs text-slate-400 mt-1">
                  PropertyRiskTwin central objects with L0-L4 SATCALC confidence levels. Decoupled geometric calculation.
                </p>
              </div>
              <div className="text-xs text-blue-400 font-bold flex items-center space-x-1 pt-1">
                <span>View Digital Twins</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div
              onClick={() => setActiveTab('claim')}
              className="bg-slate-900 hover:bg-slate-850 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer space-y-3 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">Domain 03</span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">ClaimCore Scope Variance</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Replaces "Entropy Gap" with Scope Variance ($9,400) and Verified Delta ($6,182). Bank-neutral deductible proof.
                </p>
              </div>
              <div className="text-xs text-blue-400 font-bold flex items-center space-x-1 pt-1">
                <span>Audit Line-Item Candidates</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: WEATHER INTELLIGENCE (WEATHERNEXT 3 & HRRR 3-KM) */}
      {/* ==================================================================== */}
      {activeTab === 'weather' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header Explanation */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                  <CloudLightning className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Nimbus Weather Fusion Ensemble</h2>
                  <p className="text-xs text-slate-400">WeatherNext 3 • NOAA HRRR 3-km • MRMS • NEXRAD Level II</p>
                </div>
              </div>
              <div className="text-[11px] font-mono text-emerald-400 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                Hourly Synchronized
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-blue-300 text-sm flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Google WeatherNext 3 (Newest AI Model)</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Directly ingests geostationary satellite imagery and global reanalysis data to output hourly forecasts with 5–10 km surface resolution. Provides forward updraft helicity and precipitation water equivalent forecasts. WeatherNext 2 remains available as a secondary baseline.
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-emerald-300 text-sm flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>NOAA HRRR (3-km Convection-Allowing)</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Updated hourly by NOAA with full 48-hour forecasts on the 00/06/12/18 UTC synoptic cycles. Resolves individual supercell storm structures, rotating updraft cores, and hail growth trajectories across North Texas.
                </p>
              </div>
            </div>

            {/* Crucial Rule Banner */}
            <div className="p-3.5 bg-red-950/30 border border-red-800/40 rounded-xl flex items-start space-x-3 text-xs">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-red-300 uppercase tracking-wide">Strict Invariant:</strong>
                <span className="text-slate-300 ml-1">
                  The system <strong>NEVER turns forecast hail or radar reflectivity into verified hail</strong> simply because radar reflectivity crosses a threshold. High radar MESH reflectivity is tagged as <code className="text-amber-300 bg-black/40 px-1 py-0.5 rounded">RADAR_INDICATED</code> (confidence ~0.78), while only ground spotters and NWS LSR records receive <code className="text-emerald-300 bg-black/40 px-1 py-0.5 rounded">VERIFIED_REPORT</code> (confidence 1.0).
                </span>
              </div>
            </div>
          </div>

          {/* Active Weather Evidence Records Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <span>Active Evidence Records with Provenance Tags</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                    <th className="pb-3 font-semibold">Evidence State</th>
                    <th className="pb-3 font-semibold">Hazard & Size</th>
                    <th className="pb-3 font-semibold">Confidence</th>
                    <th className="pb-3 font-semibold">Sources & Models</th>
                    <th className="pb-3 font-semibold">Geo Center</th>
                    <th className="pb-3 font-semibold">Swath Probability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                  {WEATHER_EVIDENCE_RECORDS.map((rec) => (
                    <tr
                      key={rec.id}
                      onClick={() => setSelectedWeather(rec)}
                      className={`hover:bg-slate-850 cursor-pointer transition-colors ${
                        selectedWeather.id === rec.id ? 'bg-slate-800/50' : ''
                      }`}
                    >
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                            rec.evidence_state === 'VERIFIED_REPORT'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : rec.evidence_state === 'RADAR_INDICATED'
                              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                              : rec.evidence_state === 'OBSERVED'
                              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {rec.evidence_state}
                        </span>
                      </td>
                      <td className="py-3 font-sans font-semibold text-slate-200">
                        {rec.hazard} ({rec.reported_size_in ? `${rec.reported_size_in}" (Reported)` : `${rec.estimated_size_in}" (Est.)`})
                      </td>
                      <td className="py-3 font-bold text-white">
                        {(rec.confidence * 100).toFixed(0)}%
                      </td>
                      <td className="py-3 text-slate-300 font-sans">
                        {rec.sources.join(' • ')}
                      </td>
                      <td className="py-3 text-slate-400">
                        {rec.geoCenter.lat.toFixed(4)}, {rec.geoCenter.lon.toFixed(4)}
                      </td>
                      <td className="py-3 text-emerald-400 font-bold">
                        {(rec.swathProbability * 100).toFixed(0)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Selected Record Detail */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 mt-4 text-xs font-sans">
              <div className="text-slate-400 text-[10px] font-mono uppercase font-bold">Selected Record Forensics</div>
              <p className="text-slate-200 leading-relaxed">{selectedWeather.notes}</p>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: PROPERTY TWINS & SATCALC (L0-L4 CONFIDENCE) */}
      {/* ==================================================================== */}
      {activeTab === 'property' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Central PropertyRiskTwin Implementation with CRM Lead ID Binding */}
          <PropertyIntelligence
            initialProperty={selectedTwin}
            onSelectLead={(leadId) => {
              const matched = PROPERTY_DIGITAL_TWINS.find(p => p.businessState.crmLeadId === leadId);
              if (matched) setSelectedTwin(matched);
            }}
            onNavigateToClaimCore={() => setActiveTab('claim')}
            onNavigateToProcurement={() => setActiveTab('procurement')}
          />

          {/* SATCALC Confidence Levels & Mathematical Isolation */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="space-y-1">
                <div className="text-xs font-bold text-blue-400 uppercase tracking-wider">Geometric Calculation Subsystem</div>
                <h3 className="text-base font-bold text-white">SATCALC Confidence Levels: L0 → L4</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                Decoupled from Claim Valuation
              </span>
            </div>

            {/* Confidence Hierarchy Levels */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSatcalcConfidence('L0_USER_APPROXIMATION')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  satcalcConfidence === 'L0_USER_APPROXIMATION'
                    ? 'bg-slate-900 border-slate-600 ring-1 ring-slate-500'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-slate-500 font-mono font-bold text-[10px]">L0</span>
                <div className="font-bold text-white text-[11px]">User Approximation</div>
                <p className="text-[10px] text-slate-400">Homeowner ballpark input. Confidence &lt; 0.50.</p>
              </button>

              <button
                type="button"
                onClick={() => setSatcalcConfidence('L1_FOOTPRINT_UNIFORM_SLOPE')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  satcalcConfidence === 'L1_FOOTPRINT_UNIFORM_SLOPE'
                    ? 'bg-amber-950/40 border-amber-500 ring-1 ring-amber-500'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-amber-400 font-mono font-bold text-[10px]">L1</span>
                <div className="font-bold text-white text-[11px]">Footprint + Slope</div>
                <p className="text-[10px] text-slate-400">Uniform slope run conversion. Valid for single plane only.</p>
              </button>

              <button
                type="button"
                onClick={() => setSatcalcConfidence('L2_FACET_GEOMETRY_PROVIDED')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  satcalcConfidence === 'L2_FACET_GEOMETRY_PROVIDED'
                    ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-blue-400 font-mono font-bold text-[10px]">L2</span>
                <div className="font-bold text-white text-[11px]">Facet Geometry</div>
                <p className="text-[10px] text-slate-400">Architectural CAD or subdivision blueprint planes.</p>
              </button>

              <button
                type="button"
                onClick={() => setSatcalcConfidence('L3_AERIAL_PHOTOGRAMMETRY')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  satcalcConfidence === 'L3_AERIAL_PHOTOGRAMMETRY'
                    ? 'bg-emerald-950/40 border-emerald-500 ring-1 ring-emerald-500'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-emerald-400 font-mono font-bold text-[10px]">L3</span>
                <div className="font-bold text-white text-[11px]">Aerial / Drone</div>
                <p className="text-[10px] text-slate-400">Photogrammetric stereoscopy (EagleView / Drone).</p>
              </button>

              <button
                type="button"
                onClick={() => setSatcalcConfidence('L4_INDEPENDENTLY_CROSS_VALIDATED')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  satcalcConfidence === 'L4_INDEPENDENTLY_CROSS_VALIDATED'
                    ? 'bg-cyan-950/40 border-cyan-500 ring-1 ring-cyan-500'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-cyan-400 font-mono font-bold text-[10px]">L4</span>
                <div className="font-bold text-white text-[11px]">Cross-Validated</div>
                <p className="text-[10px] text-slate-400">3D aerial cross-checked with physical pitch gauge.</p>
              </button>
            </div>

            {/* Interactive SATCALC Formula Sandbox */}
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-white">Interactive SATCALC Geometry Sandbox</div>
                  <div className="text-[11px] text-slate-400">Formula: <code className="text-cyan-300">Surface = Footprint × √( (pitch/12)² + 1 ) × (1 + waste%)</code></div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Calculated Output:</div>
                  <div className="text-base font-bold font-mono text-emerald-400">{calculatedSquaresWithWaste} SQ ({calculatedSurfaceSqFt.toLocaleString()} sq ft)</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Base Footprint (Run Area)</span>
                    <span className="font-mono font-bold text-white">{satcalcFootprint.toLocaleString()} sq ft</span>
                  </div>
                  <input
                    type="range"
                    min="1200"
                    max="6500"
                    step="50"
                    value={satcalcFootprint}
                    onChange={(e) => setSatcalcFootprint(Number(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Roof Pitch</span>
                    <span className="font-mono font-bold text-cyan-400">{satcalcPitch}/12 (Multiplier: {slopeMultiplier.toFixed(4)})</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="14"
                    step="1"
                    value={satcalcPitch}
                    onChange={(e) => setSatcalcPitch(Number(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Waste Allowance</span>
                    <span className="font-mono font-bold text-amber-400">{satcalcWaste}%</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="22"
                    step="1"
                    value={satcalcWaste}
                    onChange={(e) => setSatcalcWaste(Number(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-900/40 text-slate-300 text-[11px] leading-relaxed">
                <strong className="text-blue-300">Architectural Note:</strong> The mathematical formula <code className="text-cyan-300">Math.sqrt(Math.pow(pitch / 12, 2) + 1)</code> is valid for calculating the hypotenuse area of a single uniform plane from its horizontal run. In production, SATCALC requires multi-plane facet integration (L2–L4) before passing roof area to the Procurement or ClaimCore engines.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 4: CLAIMCORE & TEXAS COMPLIANCE (SCOPE VARIANCE & EVIDENCE) */}
      {/* ==================================================================== */}
      {activeTab === 'claim' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">ClaimCore Engine & Objective Scope Variance</h2>
                  <p className="text-xs text-slate-400">Line-Item Candidate Engine • Municipal Code Evidence • Dynamic Price List Adapter</p>
                </div>
              </div>
              <div className="text-xs font-mono text-emerald-400 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                Price List: TXDA8X_MAY26
              </div>
            </div>

            {/* Scope Variance Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-400 text-[10px] font-mono uppercase">Carrier Original RCV</div>
                <div className="text-lg font-black font-mono text-slate-300">
                  ${EXAMPLE_CLAIM_SCOPE_VARIANCE.carrier_rcv.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-slate-500">Omitted flashing & labor items</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-400 text-[10px] font-mono uppercase">Contractor Scope RCV</div>
                <div className="text-lg font-black font-mono text-blue-400">
                  ${EXAMPLE_CLAIM_SCOPE_VARIANCE.contractor_scope_rcv.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-slate-500">63 SQ + IRC Code Flashing</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-amber-900/40 space-y-1">
                <div className="text-amber-400 text-[10px] font-mono uppercase font-bold">Gross Scope Variance</div>
                <div className="text-lg font-black font-mono text-amber-400">
                  +${EXAMPLE_CLAIM_SCOPE_VARIANCE.gross_scope_variance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-slate-400">Objective itemized difference</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-emerald-900/40 space-y-1">
                <div className="text-emerald-400 text-[10px] font-mono uppercase font-bold">Verified Supported Delta</div>
                <div className="text-lg font-black font-mono text-emerald-400">
                  ${EXAMPLE_CLAIM_SCOPE_VARIANCE.verified_supported_delta.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-emerald-400/80">Backed by photos & municipal code</div>
              </div>
            </div>

            {/* Texas TDI Compliance Notice */}
            <div className="p-4 bg-amber-950/20 border border-amber-800/40 rounded-xl space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-amber-400 font-bold">
                <Scale className="w-4 h-4" />
                <span>Texas TDI Compliance & Legal Boundary Guardrails</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Under Texas Insurance Code Chapter 4102 and Texas Administrative Code §19.713, a contractor who performs roofing repairs cannot act or advertise as a public adjuster for the same property. Nimbus AI strictly enforces this boundary: it performs <strong>AI-assisted scope documentation, estimate comparison, evidence assembly, and contractor supplement preparation</strong>. It does <em>not</em> represent the policyholder on coverage disputes, advise on policy language interpretation, or autonomously demand insurer payments.
              </p>
            </div>
          </div>

          {/* Line Item Candidates Breakdown */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <FileText className="w-4 h-4 text-blue-400" />
                <span>Line-Item Candidates (Why Every Dollar Exists)</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">
                {EXAMPLE_CLAIM_SCOPE_VARIANCE.candidates.length} Supplement Candidates
              </span>
            </div>

            <div className="space-y-3">
              {EXAMPLE_CLAIM_SCOPE_VARIANCE.candidates.map((cand) => (
                <div key={cand.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="font-bold text-sm text-white">{cand.lineItemCandidate}</div>
                      <div className="text-[11px] text-slate-400">{cand.category} • Carrier: {cand.carrierQuantity} {cand.unit} vs Contractor: {cand.contractorQuantity} {cand.unit}</div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        cand.reason === 'CODE_REQUIREMENT'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : cand.reason === 'MANUFACTURER_REQUIREMENT'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                          : cand.reason === 'QUANTITY_VARIANCE'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {cand.reason}
                      </span>

                      <span className="font-mono font-bold text-emerald-400 text-sm">
                        {cand.verifiedSupportedAmount ? `+$${cand.verifiedSupportedAmount.toFixed(2)}` : 'Pending Proof'}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed">{cand.reasonDescription}</p>

                  {/* Attached Evidence Pills */}
                  <div className="pt-2 border-t border-slate-850 flex flex-wrap items-center gap-2 text-[10px] font-mono">
                    <span className="text-slate-400">Attached Evidence:</span>
                    {cand.evidence.map((ev) => (
                      <span key={ev.id} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{ev.title}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bank-Neutral Deductible Evidence (Texas HB 2102) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-blue-400 uppercase tracking-wider">Texas HB 2102 Compliance</div>
                <h3 className="text-base font-bold text-white">Policyholder Deductible Payment Evidence</h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                ✓ VERIFIED COMPLIANT
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Texas Insurance Code §707 mandates that policyholders pay the full deductible required by their policy, and carriers may demand proof prior to releasing depreciation. Nimbus Roofing utilizes a bank-neutral evidence ledger accepting:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono text-[11px]">
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>cleared_check</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>bank_transaction_record</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>payment_receipt</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>card_payment_record</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>financing_record</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>other_verifiable_payment</span>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Deductible Amount Required:</span>
                <span className="font-bold text-white">${EXAMPLE_DEDUCTIBLE_EVIDENCE.requiredAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Verified Remittance:</span>
                <span className="font-bold text-emerald-400">${EXAMPLE_DEDUCTIBLE_EVIDENCE.verifiedAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Proof Record:</span>
                <span className="text-slate-300 font-sans">{EXAMPLE_DEDUCTIBLE_EVIDENCE.documentReference}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 5: OPERATIONS & PROCUREMENT (63-SQ ORDER DESK) */}
      {/* ==================================================================== */}
      {activeTab === 'procurement' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Downstream Procurement & ABC Supply Desk</h2>
                  <p className="text-xs text-slate-400">Connected to SATCALC 63-SQ Geometry • SKU Resolver • Human Gate</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                orderTransmitted
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}>
                {materialOrder.approvalStatus}
              </span>
            </div>

            {/* Order Meta */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-500 text-[10px]">PO Reference:</div>
                <div className="font-bold text-white text-sm">{materialOrder.orderId}</div>
                <div className="text-slate-400 text-[11px] font-sans">Dwelling: 1308 Caney Creek Ln</div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-500 text-[10px]">Distributor & Branch:</div>
                <div className="font-bold text-cyan-400 text-sm">{materialOrder.supplier}</div>
                <div className="text-slate-400 text-[11px] font-sans">{materialOrder.branchLocation}</div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-500 text-[10px]">Roof Scale (SATCALC):</div>
                <div className="font-bold text-emerald-400 text-sm">{materialOrder.roofSquares} Squares</div>
                <div className="text-slate-400 text-[11px] font-sans">Delivery: May 23, 7:30 AM Roof Load</div>
              </div>
            </div>
          </div>

          {/* 63-SQ Material Order Items Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <PackageCheck className="w-4 h-4 text-cyan-400" />
                <span>63-SQ Owens Corning Duration Storm Material Takeoff</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">
                {materialOrder.items.length} Line Items
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                    <th className="pb-3 font-semibold">SKU / Item</th>
                    <th className="pb-3 font-semibold">Category</th>
                    <th className="pb-3 font-semibold">Quantity</th>
                    <th className="pb-3 font-semibold">Specifications / Notes</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                  {materialOrder.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-850 transition-colors">
                      <td className="py-3 pr-2">
                        <div className="font-bold text-white text-xs">{item.name}</div>
                        <div className="text-[10px] text-cyan-400">{item.sku}</div>
                      </td>
                      <td className="py-3 text-slate-300 font-sans">{item.category}</td>
                      <td className="py-3 font-bold text-amber-400 font-sans">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-3 text-slate-400 font-sans text-[11px]">{item.notes}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          SKU Resolved
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Human Approval Gate Action Container */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="space-y-1">
                <div className="font-bold text-sm text-white flex items-center space-x-2">
                  {humanApproved ? (
                    <Unlock className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Lock className="w-4 h-4 text-amber-400" />
                  )}
                  <span>Human Approval Gate (Required for External Dispatch)</span>
                </div>
                <p className="text-xs text-slate-400">
                  Dustin Moore (Licensed Adjuster #2820344) must approve quantities and staging before transmission to the ABC Supply EDI API.
                </p>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <label className="flex items-center space-x-2 text-xs font-bold text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={humanApproved}
                    onChange={(e) => setHumanApproved(e.target.checked)}
                    disabled={orderTransmitted}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-slate-900 border-slate-700"
                  />
                  <span>Supervisor Sign-Off</span>
                </label>

                <button
                  onClick={handleApproveAndSubmitOrder}
                  disabled={!humanApproved || orderTransmitted}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                    orderTransmitted
                      ? 'bg-emerald-600 text-white cursor-default'
                      : humanApproved
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{orderTransmitted ? 'Submitted to ABC Supply' : 'Transmit to Supplier'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 6: 10-SKILL TAXONOMY DIRECTORY */}
      {/* ==================================================================== */}
      {activeTab === 'taxonomy' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Nimbus Roofing 10-Skill Operating Graph Taxonomy</h2>
                  <p className="text-xs text-slate-400">Formal skill families with explicit trust levels and verification gate requirements</p>
                </div>
              </div>
              <span className="text-xs font-mono text-purple-300 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                10 Isolated Families
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NIMBUS_10_SKILLS.map((skill) => (
                <div key={skill.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-900/60">
                        {skill.categoryNumber}
                      </span>
                      <span className="font-bold text-sm text-white">{skill.name}</span>
                    </div>

                    <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                      skill.trustLevel === 'SENSING'
                        ? 'bg-amber-500/20 text-amber-300'
                        : skill.trustLevel === 'GEOMETRY'
                        ? 'bg-blue-500/20 text-blue-300'
                        : skill.trustLevel === 'CLAIMS_EVIDENCE'
                        ? 'bg-indigo-500/20 text-indigo-300'
                        : skill.trustLevel === 'OPERATIONS'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : skill.trustLevel === 'GROWTH'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    }`}>
                      {skill.trustLevel}
                    </span>
                  </div>

                  {/* Sub skills */}
                  <div className="flex flex-wrap gap-1 font-mono text-[10px]">
                    {skill.subSkills.map((sub, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                        {sub}
                      </span>
                    ))}
                  </div>

                  {/* Gate requirement */}
                  <div className="pt-2 border-t border-slate-850 flex items-start space-x-1.5 text-[11px]">
                    <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-slate-400">
                      <strong className="text-slate-300">Gate:</strong> {skill.gateRequirement}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
