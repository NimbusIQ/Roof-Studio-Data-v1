import React, { useState } from 'react';
import { NORTH_TEXAS_CITIES, CitySeoPage } from '../data/stormData';
import { ShieldCheck, Star, Award, Sparkles } from 'lucide-react';

export const MassCityPagesView: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CitySeoPage>(NORTH_TEXAS_CITIES[0]);

  return (
    <div className="w-full space-y-6 text-slate-100">
      {/* Top City Switcher Navigation Tabs */}
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl shadow-xl flex items-center space-x-2 overflow-x-auto">
        <span className="text-xs font-bold text-slate-400 px-3 uppercase shrink-0">DFW Service Area:</span>
        {NORTH_TEXAS_CITIES.map((city) => (
          <button
            key={city.cityName}
            onClick={() => setSelectedCity(city)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              selectedCity.cityName === city.cityName
                ? 'bg-blue-600 text-white font-bold shadow'
                : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {city.cityName}, TX
          </button>
        ))}
      </div>

      {/* Main Page Layout */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-8">
        {/* SEO Header Section */}
        <div className="border-b border-slate-800 pb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-0.5 rounded-full font-bold">
              {selectedCity.county}
            </span>
            <span className="bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full font-mono">
              Zip Codes: {selectedCity.zipCodes.join(', ')}
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-bold">
              GAF & Owens Corning Preferred
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {selectedCity.h1Title}
          </h1>

          <h2 className="text-base sm:text-lg font-semibold text-blue-400">
            {selectedCity.h2Subheading}
          </h2>

          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
            {selectedCity.metaDescription}
          </p>
        </div>

        {/* 3 Key Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
              <Award className="w-4 h-4" />
              <span>Licensed Texas Adjuster</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Founded by Dustin Moore (Licensed Adjuster #2820344). We negotiate line-by-line with insurance carriers to ensure complete roof replacement coverage.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Class 4 Impact Resistant</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Upgrade your {selectedCity.cityName} home to Class 4 shingles to withstand severe North Texas hail and save up to 28% on annual homeowner insurance policies.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs">
              <Sparkles className="w-4 h-4" />
              <span>Severe Weather Risk</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedCity.frequentStorms}
            </p>
          </div>
        </div>

        {/* Adjuster Tips & Services */}
        <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800/80 space-y-3">
          <h3 className="font-bold text-sm text-white flex items-center space-x-2">
            <Star className="w-4 h-4 text-amber-400" />
            <span>Insurance Claim Strategy for {selectedCity.cityName} Homeowners</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {selectedCity.adjusterTips}
          </p>
        </div>

        {/* Schema JSON-LD Code Box */}
        <div className="space-y-2">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
            Generated Local Business Schema (JSON-LD)
          </span>
          <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto">
{JSON.stringify(
  {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "name": "Nimbus Roofing",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1308 Caney Creek Ln",
      "addressLocality": selectedCity.cityName,
      "addressRegion": "TX",
      "postalCode": selectedCity.zipCodes[0],
      "addressCountry": "US"
    },
    "telephone": "+12146126696",
    "url": "https://www.nimbusroofing.com",
    "priceRange": "$$",
    "image": "https://www.nimbusroofing.com/images/nimbus-logo.svg",
    "areaServed": selectedCity.cityName
  },
  null,
  2
)}
          </pre>
        </div>
      </div>
    </div>
  );
};
