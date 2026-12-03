import React, { useState } from 'react';
import { SERVICES, ServiceItem, COMPANY_INFO } from '../data/roofingWebsiteData';
import { 
  CloudLightning, 
  Home, 
  ShieldAlert, 
  Building2, 
  AlertCircle, 
  Wrench, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  ShieldCheck, 
  Layers,
  Sparkles
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenBooking,
  onOpenEstimator
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'storm' | 'residential' | 'commercial' | 'specialty'>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const filteredServices = selectedCategory === 'all'
    ? SERVICES
    : SERVICES.filter((s) => s.category === selectedCategory);

  const getIcon = (name: string) => {
    switch (name) {
      case 'CloudLightning': return <CloudLightning className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'AlertCircle': return <AlertCircle className="w-5 h-5" />;
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      default: return <Home className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Master-Tier Roofing Services</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Complete Exterior Protection Engineered for Texas Weather.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From hail impact restoration and certified architectural shingle replacements to commercial TPO systems and seamless gutters, our certified teams deliver master craftsmanship.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'storm', label: 'Hail & Storm Restoration' },
            { id: 'residential', label: 'Residential Roofing' },
            { id: 'commercial', label: 'Commercial & TPO' },
            { id: 'specialty', label: 'Gutters & Emergency Tarp' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-xl flex flex-col group transition-all duration-300 hover:-translate-y-1"
            >
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden bg-slate-950">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>
                <div className="absolute top-3 left-3 p-2 bg-slate-950/80 backdrop-blur-md rounded-xl text-blue-400 border border-slate-700/60 shadow-lg">
                  {getIcon(service.iconName)}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px]">
                  <span className="bg-blue-950/90 text-blue-300 font-bold px-2.5 py-0.5 rounded-full border border-blue-800/80">
                    {service.category.toUpperCase()}
                  </span>
                  <span className="text-emerald-400 font-bold bg-slate-950/90 px-2 py-0.5 rounded-full border border-slate-800">
                    50-Yr Warranty
                  </span>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-1.5 pt-2">
                    {service.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-[11px] text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={onOpenBooking}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={onOpenEstimator}
                    className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Estimate Cost
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 24/7 Emergency Storm Tarp Callout Box */}
        <div className="mt-12 bg-gradient-to-r from-red-950/60 via-slate-900 to-amber-950/50 border border-red-800/50 rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-red-600 rounded-2xl text-white shadow-lg animate-pulse">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
                24/7 Rapid Emergency Response
              </span>
              <h3 className="text-xl font-bold text-white">Active Storm Leak or Tree Puncture on Your Roof?</h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Our emergency heavy-duty tarping crews are staged across McKinney, Frisco, and Plano to prevent interior water damage. Direct billing to your insurance carrier.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <a
              href={`tel:${COMPANY_INFO.phoneClean}`}
              className="w-full sm:w-auto px-6 py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-sm flex items-center justify-center space-x-2 shadow-xl shadow-red-600/30 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Call Hotline: {COMPANY_INFO.phone}</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold rounded-xl text-sm transition-colors"
            >
              Dispatch Crew Online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
