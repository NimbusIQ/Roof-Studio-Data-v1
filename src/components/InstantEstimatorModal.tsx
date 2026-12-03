import React, { useState } from 'react';
import { X, Calculator, ShieldCheck, CheckCircle2, Phone, Sparkles, ArrowRight, DollarSign } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingWebsiteData';

interface InstantEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookInspection: () => void;
}

export const InstantEstimatorModal: React.FC<InstantEstimatorModalProps> = ({
  isOpen,
  onClose,
  onBookInspection
}) => {
  const [homeSqFt, setHomeSqFt] = useState<number>(2800);
  const [stories, setStories] = useState<number>(1);
  const [roofPitch, setRoofPitch] = useState<'standard' | 'steep' | 'extreme'>('standard');
  const [materialType, setMaterialType] = useState<'architectural' | 'class4' | 'metal' | 'designer'>('class4');
  const [hasInsuranceClaim, setHasInsuranceClaim] = useState<boolean>(true);
  const [deductible, setDeductible] = useState<number>(2500);

  if (!isOpen) return null;

  // Calculation Logic
  // Convert Home ground footprint to roof surface (add factor for overhangs and pitch)
  const pitchMultiplier = roofPitch === 'standard' ? 1.15 : roofPitch === 'steep' ? 1.30 : 1.45;
  const storyMultiplier = stories === 1 ? 1.15 : stories === 2 ? 0.65 * 2 * 1.15 : 0.45 * 3 * 1.15;
  const calculatedRoofSqFt = Math.round(homeSqFt * storyMultiplier * pitchMultiplier);
  const roofingSquares = (calculatedRoofSqFt / 100).toFixed(1);

  // Price per square based on material
  let pricePerSquareMin = 380;
  let pricePerSquareMax = 440;
  let insuranceDiscountAnnual = 450;

  if (materialType === 'architectural') {
    pricePerSquareMin = 360;
    pricePerSquareMax = 420;
    insuranceDiscountAnnual = 150;
  } else if (materialType === 'class4') {
    pricePerSquareMin = 420;
    pricePerSquareMax = 490;
    insuranceDiscountAnnual = 680;
  } else if (materialType === 'metal') {
    pricePerSquareMin = 850;
    pricePerSquareMax = 1150;
    insuranceDiscountAnnual = 850;
  } else if (materialType === 'designer') {
    pricePerSquareMin = 650;
    pricePerSquareMax = 820;
    insuranceDiscountAnnual = 520;
  }

  const estTotalMin = Math.round((calculatedRoofSqFt / 100) * pricePerSquareMin);
  const estTotalMax = Math.round((calculatedRoofSqFt / 100) * pricePerSquareMax);
  const estimatedHomeownerCost = hasInsuranceClaim ? deductible : estTotalMin;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-900/60 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-blue-600 rounded-xl text-white shadow-lg">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Instant Roof Cost & Estimate Calculator</h3>
              <p className="text-xs text-slate-400">North Texas Pricing Engine & Insurance Adjuster Formula</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Home Square Footage Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center font-semibold">
              <label className="text-slate-200">Home Living Area (Square Footage)</label>
              <span className="text-blue-400 font-mono text-base font-bold">{homeSqFt.toLocaleString()} sq ft</span>
            </div>
            <input
              type="range"
              min="1200"
              max="7000"
              step="50"
              value={homeSqFt}
              onChange={(e) => setHomeSqFt(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1,200 sq ft</span>
              <span>3,500 sq ft</span>
              <span>7,000+ sq ft</span>
            </div>
          </div>

          {/* Stories & Pitch */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">Number of Stories</label>
              <div className="grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setStories(num)}
                    className={`py-2 text-center rounded-lg border font-medium transition-colors ${
                      stories === num
                        ? 'bg-blue-600 border-blue-400 text-white shadow'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {num} {num === 1 ? 'Story' : 'Stories'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">Roof Pitch / Slope</label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'standard', label: 'Standard (4-7/12)' },
                  { id: 'steep', label: 'Steep (8-10/12)' },
                  { id: 'extreme', label: 'Extreme (12/12+)' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRoofPitch(item.id as any)}
                    className={`py-2 px-1 text-center rounded-lg border text-[11px] font-medium transition-colors ${
                      roofPitch === item.id
                        ? 'bg-blue-600 border-blue-400 text-white shadow'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Material Selection */}
          <div className="space-y-1.5">
            <label className="block text-slate-300 font-semibold">Recommended Shingle & Material System</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'class4', name: 'Class 4 Impact', desc: 'Highest hail defense (OC Duration STORM / GAF ArmorShield)', rec: true },
                { id: 'architectural', name: 'Architectural', desc: 'Standard 30-year high-definition composite', rec: false },
                { id: 'designer', name: 'Designer Slate', desc: 'Luxury heavy-weight dimensional shingles', rec: false },
                { id: 'metal', name: 'Standing Seam', desc: 'Commercial 24-gauge matte black lifetime steel', rec: false }
              ].map((m) => (
                <div
                  key={m.id}
                  onClick={() => setMaterialType(m.id as any)}
                  className={`p-2.5 rounded-xl border cursor-pointer relative transition-all ${
                    materialType === m.id
                      ? 'bg-blue-950/80 border-blue-500 shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800/50'
                  }`}
                >
                  {m.rec && (
                    <span className="absolute -top-2 right-2 bg-emerald-500 text-black text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase">
                      Top Choice
                    </span>
                  )}
                  <div className="font-bold text-slate-200 text-xs">{m.name}</div>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Insurance Claim vs Retail */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white text-xs">Is this part of an Insurance Hail/Storm Claim?</span>
                <p className="text-[11px] text-slate-400">Texas HB 2102 requires full deductible payment with insurance covering the balance.</p>
              </div>
              <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700">
                <button
                  type="button"
                  onClick={() => setHasInsuranceClaim(true)}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                    hasInsuranceClaim ? 'bg-blue-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Yes (Claim)
                </button>
                <button
                  type="button"
                  onClick={() => setHasInsuranceClaim(false)}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                    !hasInsuranceClaim ? 'bg-blue-600 text-white' : 'text-slate-400'
                  }`}
                >
                  No (Retail)
                </button>
              </div>
            </div>

            {hasInsuranceClaim && (
              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <label className="text-slate-300">Your Texas Policy Deductible (Typically 1% or $2,500):</label>
                <div className="flex items-center space-x-1">
                  <span className="text-slate-400">$</span>
                  <input
                    type="number"
                    value={deductible}
                    onChange={(e) => setDeductible(Number(e.target.value))}
                    className="w-24 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-right text-white font-mono font-bold"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Instant Estimate Result Summary Card */}
          <div className="bg-gradient-to-br from-blue-950/90 via-slate-900 to-indigo-950/90 border border-blue-500/40 rounded-xl p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-blue-900/50 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                <span>Estimated Roof Scope & Pricing Breakdown</span>
              </span>
              <span className="text-xs font-mono text-emerald-400 font-bold">~{roofingSquares} Roofing Squares</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">Total Replacement Value</div>
                <div className="text-lg font-black text-white font-mono mt-0.5">
                  ${estTotalMin.toLocaleString()} - ${estTotalMax.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-400">Based on Xactimate line items</div>
              </div>

              <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">Estimated Out-of-Pocket</div>
                <div className="text-xl font-black text-emerald-400 font-mono mt-0.5">
                  ${estimatedHomeownerCost.toLocaleString()}
                </div>
                <div className="text-[10px] text-emerald-300 font-medium">
                  {hasInsuranceClaim ? 'Deductible only (Claim pays remainder)' : 'Full retail replacement'}
                </div>
              </div>

              <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">Annual Texas Ins. Savings</div>
                <div className="text-lg font-black text-cyan-400 font-mono mt-0.5">
                  -${insuranceDiscountAnnual} / yr
                </div>
                <div className="text-[10px] text-cyan-300">With Class 4 Impact Certificate</div>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 flex items-center justify-center space-x-2 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>Includes 50-Year Non-Prorated Warranty, Synthetic Underlayment, Ice/Water Barrier & Full Magnetic Sweep</span>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={`tel:${COMPANY_INFO.phoneClean}`}
            className="flex items-center space-x-2 text-xs font-bold text-slate-300 hover:text-white"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Call Dustin Moore: {COMPANY_INFO.phone}</span>
          </a>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookInspection();
              }}
              className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-1.5 transition-all"
            >
              <span>Schedule Free 21-Point Inspection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
