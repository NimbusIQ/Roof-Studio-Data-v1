import React from 'react';
import { Network, Cpu, Phone, Mail, MapPin, Sparkles } from 'lucide-react';

export const AboutSovereignView: React.FC = () => {
  return (
    <div className="w-full space-y-6 text-slate-100">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center space-x-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
            <span>NimbusIQ Sovereign Operations Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Nimbus Roofing & AI Digital Twin</h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Founded by Dustin Moore, Licensed Texas Adjuster #2820344. Operating at the intersection of severe weather intelligence, insurance claims navigation, and autonomous multi-agent orchestration.
          </p>
        </div>

        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2 shrink-0">
          <div className="text-xs font-bold text-slate-400 uppercase">Primary Contact & HQ</div>
          <div className="flex items-center space-x-2 text-xs text-white">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-bold">(214) 612-6696</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-300">
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span>admin@nimbusroofing.com</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-red-400" />
            <span>1308 Caney Creek Ln, McKinney, TX 75071</span>
          </div>
        </div>
      </div>

      {/* Founder OS Ontology v2 Graph Structure */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Network className="w-5 h-5 text-indigo-400" />
          <h2 className="text-base font-bold text-white">Founder OS Graph Ontology v2</h2>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          NimbusIQ treats the company as a living graph of objects, relationships, events, and agents acting on those objects:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-blue-400 font-bold font-sans">Core Node: Founder</div>
            <div className="text-slate-300 text-[11px]">
              • Dustin Moore (Adjuster #2820344)<br />
              • Founder → OWNS → Company<br />
              • Founder → SETS → Goal<br />
              • Founder → APPROVES → Decision
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-emerald-400 font-bold font-sans">Strategy & Knowledge</div>
            <div className="text-slate-300 text-[11px]">
              • Goal → SUPPORTED_BY → Project<br />
              • Knowledge → INFORMS → Agent<br />
              • Hail Swath → IMPACTS → Customer<br />
              • Decision → CREATES → Lesson
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-amber-400 font-bold font-sans">Agent Domain Workers</div>
            <div className="text-slate-300 text-[11px]">
              • CEO Agent → MANAGES → CTO Agent<br />
              • CTO Agent → OWNS → Products<br />
              • Process Agent → CALCULATES → Materials<br />
              • QA Agent → VERIFIES → Outcome
            </div>
          </div>
        </div>
      </div>

      {/* Production Stack */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          <span>NimbusIQ Target Architecture Stack</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] uppercase font-bold">Layer 1 - Experience</div>
            <div className="font-bold text-white mt-1">React + Vite + PWA</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] uppercase font-bold">Layer 2 - Voice</div>
            <div className="font-bold text-white mt-1">Dialogflow CX Voice</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] uppercase font-bold">Layer 3 - Brain</div>
            <div className="font-bold text-white mt-1">Gemini 3 Flash & Agent Engine</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400 text-[10px] uppercase font-bold">Layer 4 - Security</div>
            <div className="font-bold text-white mt-1">SCC + Firestore Auth</div>
          </div>
        </div>
      </div>
    </div>
  );
};
