import React, { useState, useEffect } from 'react';
import { Shield, Phone, Calendar, Calculator, Sparkles, Menu, X, MapPin, Radio, Activity, ExternalLink } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_PROFILES } from '../data/roofingWebsiteData';

interface NavbarProps {
  onOpenEstimator: () => void;
  onOpenBooking: () => void;
  onOpenAiAdvisor: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenEstimator,
  onOpenBooking,
  onOpenAiAdvisor,
  activeSection,
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'areas', label: 'Areas Serviced' },
    { id: 'projects', label: 'Projects' },
    { id: 'reviews', label: 'Google Reviews' },
    { id: 'skills', label: 'Skills & Licenses' },
    { id: 'social-maps', label: 'Live Storm & Map' },
    { id: 'backlinks', label: 'SEO & Backlinks' }
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-2xl py-2.5'
          : 'bg-slate-950/80 backdrop-blur-sm border-b border-slate-800/80 py-3.5'
      }`}
    >
      {/* Top Banner with Licenses & Emergency line */}
      <div className="hidden lg:block bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/80 border-b border-slate-800/60 -mt-3.5 mb-2 py-1 px-4 text-[11px] text-slate-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-blue-400 font-semibold">
              <Shield className="w-3.5 h-3.5" />
              <span>Texas Licensed Insurance Adjuster #2820344</span>
            </span>
            <span className="text-slate-600">•</span>
            <span>GAF Factory-Certified & Owens Corning Preferred Contractor</span>
            <span className="text-slate-600">•</span>
            <span className="text-amber-400 font-semibold">BBB A+ Accredited</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="font-bold">24/7 Collin & Denton County Storm Dispatch</span>
            </span>
            <a
              href="https://nimbusroofing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white flex items-center space-x-1 font-mono"
            >
              <span>nimbusroofing.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => handleLinkClick('hero')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20 border border-blue-400/30 group-hover:scale-105 transition-transform">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-black text-xl text-white tracking-tight flex items-center space-x-1.5">
              <span>Nimbus</span>
              <span className="text-blue-400 font-mono text-xs tracking-widest uppercase bg-blue-950 px-1.5 py-0.5 rounded border border-blue-800/60">
                Roofing
              </span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium">McKinney, TX • Since 2011</div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeSection === link.id
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Header Action Buttons */}
        <div className="hidden sm:flex items-center space-x-2.5">
          {/* AI Advisor Button */}
          <button
            onClick={onOpenAiAdvisor}
            className="px-3 py-1.5 bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-700/50 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
            <span>AI Claim Advisor</span>
          </button>

          {/* Calculator Button */}
          <button
            onClick={onOpenEstimator}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
          >
            <Calculator className="w-3.5 h-3.5 text-blue-400" />
            <span>Instant Estimator</span>
          </button>

          {/* Inspection CTA */}
          <button
            onClick={onOpenBooking}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 flex items-center space-x-1.5 transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Free Inspection</span>
          </button>

          {/* Direct Phone Call */}
          <a
            href={`tel:${COMPANY_INFO.phoneClean}`}
            className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center"
            title="Call Dustin Moore directly"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center space-x-2">
          <a
            href={`tel:${COMPANY_INFO.phoneClean}`}
            className="p-2 bg-emerald-600 text-white rounded-lg"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white bg-slate-900 rounded-lg border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-950 border-b border-slate-800 p-4 space-y-3 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 shadow"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Inspection</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimator();
              }}
              className="py-2.5 bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5"
            >
              <Calculator className="w-3.5 h-3.5 text-blue-400" />
              <span>Cost Calculator</span>
            </button>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAiAdvisor();
            }}
            className="w-full py-2 bg-indigo-950 border border-indigo-800 text-indigo-300 text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>Ask AI Roof & Claim Advisor</span>
          </button>

          <div className="border-t border-slate-800/80 pt-2 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="w-full text-left py-2 px-3 text-xs font-semibold text-slate-300 hover:bg-slate-900 rounded-lg"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 text-center text-xs text-slate-400">
            <div>Office: 1308 Caney Creek Ln, McKinney, TX 75071</div>
            <div className="text-emerald-400 font-bold mt-1">Direct: (214) 612-6696</div>
          </div>
        </div>
      )}
    </header>
  );
};
