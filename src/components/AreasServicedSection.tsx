import React, { useState } from 'react';
import { SERVICED_CITIES, ServicedCity, COMPANY_INFO } from '../data/roofingWebsiteData';
import { MapPin, Shield, CloudLightning, Clock, ArrowRight, CheckCircle2, Building, Phone } from 'lucide-react';

interface AreasServicedSectionProps {
  onOpenBooking: (city?: string) => void;
}

export const AreasServicedSection: React.FC<AreasServicedSectionProps> = ({ onOpenBooking }) => {
  const [selectedCity, setSelectedCity] = useState<ServicedCity>(SERVICED_CITIES[0]);

  return (
    <section id="areas" className="py-16 sm:py-24 bg-slate-900/60 border-t border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            <span>Areas Serviced in North Texas</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Local Roofing & Hail Restoration Across Collin & Denton Counties.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Headquartered in McKinney, TX (1308 Caney Creek Ln), our rapid inspection and emergency restoration crews cover the entire North Texas corridor with fast same-day response times.
          </p>
        </div>

        {/* Interactive Cities Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* City Selector List (4 cols) */}
          <div className="lg:col-span-4 space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {SERVICED_CITIES.map((city) => (
              <div
                key={city.slug}
                onClick={() => setSelectedCity(city)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  selectedCity.slug === city.slug
                    ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="font-bold text-sm">{city.name}</div>
                  <div className="text-[11px] opacity-80 mt-0.5">{city.county} • {city.distanceFromHQ}</div>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform ${selectedCity.slug === city.slug ? 'translate-x-1' : 'opacity-40'}`} />
              </div>
            ))}
          </div>

          {/* Active City In-Depth Detail Card (8 cols) */}
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-2xl font-bold text-white">{selectedCity.name}</h3>
                  <span className="bg-blue-950 text-blue-300 text-xs font-bold px-2.5 py-0.5 rounded-full border border-blue-800">
                    {selectedCity.county}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Zip Codes: <span className="font-mono text-slate-300">{selectedCity.zipCodes.join(', ')}</span>
                </div>
              </div>

              <button
                onClick={() => onOpenBooking(selectedCity.name.split(',')[0])}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 transition-all self-start sm:self-auto cursor-pointer"
              >
                Book Inspection in {selectedCity.name.split(' ')[0]}
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {selectedCity.description}
            </p>

            {/* City Stats Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800">
                <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>Dispatch Response</span>
                </div>
                <div className="text-base font-bold text-white mt-1">{selectedCity.distanceFromHQ}</div>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800">
                <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                  <Building className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Avg Roof Age</span>
                </div>
                <div className="text-base font-bold text-emerald-400 mt-1">~{selectedCity.averageRoofAgeYears} Years</div>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800">
                <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  <span>HOA Compliance</span>
                </div>
                <div className="text-base font-bold text-amber-300 mt-1">100% Guaranteed</div>
              </div>
            </div>

            {/* Recent Hail Strikes in this Area */}
            <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <CloudLightning className="w-4 h-4 text-amber-400" />
                <span>Recent Radar Hail Events for {selectedCity.name.split(',')[0]}</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-300">
                {selectedCity.recentHailEvents.map((evt, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                    <span>{evt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Neighborhoods */}
            <div>
              <div className="text-xs font-bold text-slate-300 mb-2">Featured Neighborhoods & Communities:</div>
              <div className="flex flex-wrap gap-2">
                {selectedCity.highlightNeighborhoods.map((n, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-900 text-slate-300 rounded-lg text-xs border border-slate-800"
                  >
                    📍 {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
