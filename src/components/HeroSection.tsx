import React from 'react';
import { Shield, Award, Star, Phone, Calendar, Calculator, Sparkles, MapPin, CheckCircle2, ArrowRight, Activity, CloudLightning, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingWebsiteData';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
  onOpenAiAdvisor: () => void;
  onNavigateToMap: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onOpenEstimator,
  onOpenAiAdvisor,
  onNavigateToMap
}) => {
  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-transparent blur-3xl rounded-full"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-10 left-10 w-80 h-80 bg-blue-700/10 blur-3xl rounded-full"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/40 text-blue-300 text-xs font-bold shadow-lg shadow-blue-900/20 backdrop-blur-sm">
            <Shield className="w-3.5 h-3.5 text-blue-400" />
            <span>Texas Licensed Insurance Adjuster #2820344</span>
          </div>

          <div className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-300 text-xs font-bold shadow-lg backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>5.0 Google Rating ({COMPANY_INFO.reviewCount}+ Verified Reviews)</span>
          </div>

          <div className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-300 text-xs font-bold backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>GAF Master Certified • Owens Corning Preferred</span>
          </div>
        </div>

        {/* Hero Main Headline & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
            North Texas Roofing Built on{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              Adjuster-Level Forensic Precision.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Led by Dustin Moore (Texas Licensed Adjuster #2820344), Nimbus Roofing provides honest, factory-certified roof replacements, 4K drone hail scans, and relentless insurance claim advocacy across McKinney, Frisco, Plano, and the DFW Metroplex.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center space-x-2 text-sm sm:text-base transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Free 21-Point Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenEstimator}
              className="w-full sm:w-auto px-6 py-3.5 bg-slate-900/90 hover:bg-slate-800 text-slate-100 border border-slate-700 font-bold rounded-2xl shadow-lg flex items-center justify-center space-x-2 text-sm sm:text-base transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-blue-400" />
              <span>Instant Roof Cost Calculator</span>
            </button>

            <button
              onClick={onNavigateToMap}
              className="w-full sm:w-auto px-5 py-3.5 bg-indigo-950/80 hover:bg-indigo-900/90 text-indigo-200 border border-indigo-700/60 font-bold rounded-2xl shadow-lg flex items-center justify-center space-x-2 text-sm transition-all"
            >
              <CloudLightning className="w-4 h-4 text-yellow-400 animate-pulse" />
              <span>Live Severe Weather Map</span>
            </button>
          </div>

          {/* Direct Phone & Guarantee Banner */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <a
              href={`tel:${COMPANY_INFO.phoneClean}`}
              className="flex items-center space-x-1.5 text-slate-200 hover:text-emerald-400 font-bold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Direct Hotline: {COMPANY_INFO.phone}</span>
            </a>
            <span>•</span>
            <span className="flex items-center space-x-1 text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Zero-Leak Guarantee</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Class 4 Impact Shingle Specialists</span>
            </span>
          </div>
        </div>

        {/* 4 Stat Highlights Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16">
          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 sm:p-5 text-center backdrop-blur-sm shadow-xl">
            <div className="text-2xl sm:text-3xl font-black text-white font-mono">{COMPANY_INFO.completedRoofs}</div>
            <div className="text-xs sm:text-sm font-bold text-blue-400 mt-1">Roofs Installed in DFW</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Zero warranty failures since 2011</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 sm:p-5 text-center backdrop-blur-sm shadow-xl">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">{COMPANY_INFO.insuranceClaimsWon}</div>
            <div className="text-xs sm:text-sm font-bold text-emerald-300 mt-1">Insurance Recoveries</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Xactimate line-item accuracy</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 sm:p-5 text-center backdrop-blur-sm shadow-xl">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">5.0 ★★★★★</div>
            <div className="text-xs sm:text-sm font-bold text-amber-300 mt-1">Google & BBB A+ Rated</div>
            <p className="text-[11px] text-slate-400 mt-0.5">{COMPANY_INFO.reviewCount}+ Verified Homeowner Reviews</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 sm:p-5 text-center backdrop-blur-sm shadow-xl">
            <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">1-Day</div>
            <div className="text-xs sm:text-sm font-bold text-cyan-300 mt-1">Average Replacement</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Complete tear-off & clean sweep</p>
          </div>
        </div>
      </div>
    </section>
  );
};
