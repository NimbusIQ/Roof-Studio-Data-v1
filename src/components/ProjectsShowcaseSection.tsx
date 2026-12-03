import React, { useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/roofingWebsiteData';
import { Sparkles, ShieldCheck, CheckCircle2, ArrowRight, Eye, Layers } from 'lucide-react';

interface ProjectsShowcaseSectionProps {
  onOpenBooking: () => void;
  onOpenEstimator: () => void;
}

export const ProjectsShowcaseSection: React.FC<ProjectsShowcaseSectionProps> = ({
  onOpenBooking,
  onOpenEstimator
}) => {
  const [activeBrandFilter, setActiveBrandFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [viewMode, setViewMode] = useState<Record<string, 'after' | 'before'>>({});

  const brands = ['All', 'Owens Corning', 'GAF', 'CertainTeed', 'Standing Seam Metal'];

  const filteredProjects = activeBrandFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.materialBrand === activeBrandFilter);

  const toggleViewMode = (projId: string) => {
    setViewMode((prev) => ({
      ...prev,
      [projId]: prev[projId] === 'before' ? 'after' : 'before'
    }));
  };

  return (
    <section id="projects" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Master Craftsman Portfolio</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Completed Roof Restorations Across North Texas.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Inspect our completed residential architectural roofs, Class 4 impact hail upgrades, and standing seam metal projects with full before-and-after photographic proof.
          </p>
        </div>

        {/* Brand Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrandFilter(brand)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeBrandFilter === brand
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const currentMode = viewMode[project.id] || 'after';
            const displayImage = currentMode === 'before' ? project.beforeImage : project.afterImage;

            return (
              <div
                key={project.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-xl flex flex-col group transition-all duration-300"
              >
                {/* Image Container with Before/After Toggle */}
                <div className="relative h-56 bg-slate-950 overflow-hidden">
                  <img
                    src={displayImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/40"></div>

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-slate-950/80 backdrop-blur-md text-white font-bold text-[10px] px-2.5 py-1 rounded-full border border-slate-700">
                      📍 {project.city} ({project.neighborhood})
                    </span>
                    <span className="bg-emerald-500 text-black font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase shadow">
                      {project.hailImpactClass}
                    </span>
                  </div>

                  {/* Before / After Toggle Button */}
                  <div className="absolute bottom-3 right-3">
                    <button
                      onClick={() => toggleViewMode(project.id)}
                      className="px-3 py-1 bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md text-white text-[11px] font-bold rounded-lg border border-slate-700 shadow flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3 h-3 text-blue-400" />
                      <span>Showing: <strong className="uppercase text-blue-400">{currentMode}</strong></span>
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-base text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Specs Matrix */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
                      <div>
                        <span className="text-slate-400 block">Shingle Brand:</span>
                        <span className="font-semibold text-slate-200">{project.shingleType}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Colorway:</span>
                        <span className="font-semibold text-slate-200">{project.color}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Roof Size:</span>
                        <span className="font-semibold text-blue-400 font-mono">{project.roofSquareFootage.toLocaleString()} sq ft</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Install Time:</span>
                        <span className="font-semibold text-emerald-400">{project.durationDays} Day Complete</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom CTAs */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      onClick={onOpenBooking}
                      className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                    >
                      <span>Get Similar Roof</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={onOpenEstimator}
                      className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-colors"
                    >
                      Estimate
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
