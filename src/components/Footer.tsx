import React from 'react';
import { Shield, Phone, Mail, MapPin, Star, Award, ExternalLink, ArrowUp, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_PROFILES, SERVICED_CITIES } from '../data/roofingWebsiteData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBooking,
  onOpenEstimator,
  onNavigate
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 text-xs relative">
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-blue-900/90 via-indigo-900/80 to-slate-900 border-b border-blue-800/40 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Protect Your Home with North Texas&apos;s Leading Roof Adjusters
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Schedule your free 21-point 4K drone inspection with Dustin Moore today.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 bg-white hover:bg-slate-100 text-blue-900 font-bold rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              Book Free Inspection
            </button>
            <a
              href={`tel:${COMPANY_INFO.phoneClean}`}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Company & Licensing Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl text-white shadow-lg">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="font-black text-lg text-white tracking-tight">Nimbus Roofing LLC</div>
                <div className="text-[11px] text-blue-400 font-semibold">Texas Licensed Adjuster #2820344</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Nimbus Roofing is McKinney and North Texas&apos;s premier exterior restoration contractor, specializing in hail damage defense, Class 4 impact shingles, and forensic insurance claim representation.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-start space-x-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href={`tel:${COMPANY_INFO.phoneClean}`} className="hover:text-white font-bold">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Nimbus Roofing Profile Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-2">
              Official Profiles & Accreditations
            </div>
            <div className="space-y-2">
              {SOCIAL_PROFILES.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-slate-400 hover:text-white group transition-colors"
                >
                  <span className="group-hover:text-blue-400">{profile.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-2">
              Navigation
            </div>
            <div className="space-y-1.5">
              {[
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Roofing Services' },
                { id: 'areas', label: 'Areas Serviced' },
                { id: 'projects', label: 'Projects Showcase' },
                { id: 'reviews', label: 'Google 5-Star Reviews' },
                { id: 'skills', label: 'Skills & Certifications' },
                { id: 'social-maps', label: 'Social & Map Hub' },
                { id: 'backlinks', label: 'SEO & Canonical Links' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="block text-left text-slate-400 hover:text-blue-400 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* North Texas Service Cities (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-2">
              Top Service Areas
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-slate-400">
              {SERVICED_CITIES.map((city) => (
                <button
                  key={city.slug}
                  onClick={() => onNavigate('areas')}
                  className="text-left hover:text-blue-400 transition-colors truncate"
                >
                  📍 {city.name.split(',')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Disclaimers & Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div className="space-y-1 text-center md:text-left">
            <div>
              © {new Date().getFullYear()} Nimbus Roofing LLC. All Rights Reserved. Headquartered at 1308 Caney Creek Ln, McKinney, TX 75071.
            </div>
            <div>
              Texas Insurance Code §707.001 (HB 2102) Compliant. We do not waive, rebate, or absorb deductibles.
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://nimbusroofing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white font-mono"
            >
              nimbusroofing.com
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 transition-colors flex items-center space-x-1"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
