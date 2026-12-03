import React from 'react';
import { SKILLS_CERTIFICATIONS, SkillCertification } from '../data/roofingWebsiteData';
import { Award, ShieldCheck, CheckCircle2, FileText, Cpu, Check } from 'lucide-react';

export const SkillsCertificationsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Master Skills & State Credentials</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Industry Certifications That Protect Your Investment.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Every inspection, report, and roof installation executed by Nimbus Roofing adheres to state regulatory statutes and master manufacturer guidelines.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS_CERTIFICATIONS.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-4 group transition-all duration-300 hover:-translate-y-1"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider bg-blue-950 px-2.5 py-1 rounded-md border border-blue-800/80">
                    {item.badgeType}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>

                <div className="text-xs font-semibold text-slate-300">
                  Authority: <span className="text-slate-400">{item.authority}</span>
                </div>

                {item.licenseNumber && (
                  <div className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 p-1.5 rounded-lg border border-emerald-800/60">
                    License: {item.licenseNumber}
                  </div>
                )}

                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Benefit to Homeowner Highlight */}
              <div className="pt-3 border-t border-slate-800/80 space-y-1 bg-slate-950/60 -mx-6 -mb-6 p-4 rounded-b-2xl">
                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Homeowner Advantage:</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-normal">
                  {item.benefitToHomeowner}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
