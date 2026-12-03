import React, { useState } from 'react';
import { BACKLINKS, CANONICAL_URLS, BacklinkItem } from '../data/roofingWebsiteData';
import { Link2, Shield, Code, CheckCircle2, ExternalLink, Globe, FileCode } from 'lucide-react';

export const SeoAndBacklinksSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'backlinks' | 'canonical' | 'schema'>('backlinks');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Industry Certifications', 'Business Profiles & Reviews', 'Government & State Licensing', 'Social Media'];

  const filteredBacklinks = selectedCategory === 'All'
    ? BACKLINKS
    : BACKLINKS.filter((b) => b.category === selectedCategory);

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "name": "Nimbus Roofing LLC",
    "image": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    "url": "https://nimbusroofing.com",
    "telephone": "+1-214-612-6696",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1308 Caney Creek Ln",
      "addressLocality": "McKinney",
      "addressRegion": "TX",
      "postalCode": "75071",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.2384,
      "longitude": -96.6578
    },
    "founder": {
      "@type": "Person",
      "name": "Dustin Moore",
      "jobTitle": "Licensed Texas Insurance Adjuster",
      "identifier": "2820344"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "07:00",
        "closes": "19:00"
      }
    ],
    "sameAs": [
      "https://facebook.com/nimbusroofing",
      "https://x.com/nimbusroofing",
      "https://instagram.com/nimbusroofing",
      "https://www.bbb.org/us/tx/mckinney/profile/roofing-contractors/nimbus-roofing-llc",
      "https://www.gaf.com/en-us/roofing-contractors/residential/nimbus-roofing",
      "https://www.owenscorning.com/en-us/roofing/contractors/nimbus-roofing"
    ]
  };

  return (
    <section id="backlinks" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Link2 className="w-3.5 h-3.5" />
            <span>SEO, Canonical & Authority Backlinks</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            High-Authority Backlink Profile & Canonical Hierarchy.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Nimbus Roofing maintains verified citations, canonical links, and rich structured JSON-LD schemas across official state, manufacturer, and consumer protection registries.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex space-x-1">
            <button
              onClick={() => setActiveTab('backlinks')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'backlinks' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Authoritative Backlinks & Citations
            </button>
            <button
              onClick={() => setActiveTab('canonical')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'canonical' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Canonical URL Index
            </button>
            <button
              onClick={() => setActiveTab('schema')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'schema' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              JSON-LD Schema Markup
            </button>
          </div>
        </div>

        {/* Tab 1: Backlinks Directory */}
        {activeTab === 'backlinks' && (
          <div className="space-y-6">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-blue-900/60 border border-blue-500/60 text-blue-300'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Backlink Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBacklinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 shadow-xl flex flex-col justify-between space-y-3 group transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-900">
                        {link.category}
                      </span>
                      <div className="flex items-center space-x-1 text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded">
                        <span>DA: {link.domainAuthority}</span>
                      </div>
                    </div>

                    <h4 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors flex items-center justify-between">
                      <span>{link.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    </h4>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {link.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span className="truncate max-w-[200px]">{link.anchorText}</span>
                    <span className="text-slate-400 font-bold">{link.type}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Canonical URLs */}
        {activeTab === 'canonical' && (
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Canonical URL Hierarchy & Sitemap Structure</h3>
                <p className="text-xs text-slate-400">All city landing pages and service directories resolve to root domain authority.</p>
              </div>
              <Globe className="w-5 h-5 text-blue-400" />
            </div>

            <div className="space-y-2 font-mono text-xs">
              {CANONICAL_URLS.map((url, idx) => (
                <div key={idx} className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-blue-400">
                    <span className="text-slate-500">[{idx + 1}]</span>
                    <span className="text-slate-200">{url}</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded">
                    HTTP 200 • Indexed
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: JSON-LD Schema */}
        {activeTab === 'schema' && (
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Google Schema.org Structured Data (JSON-LD)</h3>
                <p className="text-xs text-slate-400">Full entity graph for LocalBusiness, RoofingContractor, and Adjuster License #2820344.</p>
              </div>
              <FileCode className="w-5 h-5 text-emerald-400" />
            </div>

            <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 overflow-x-auto text-xs font-mono text-emerald-300">
              <pre>{JSON.stringify(jsonLdSchema, null, 2)}</pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
