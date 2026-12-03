import React, { useState } from 'react';
import { CommandMapCanvas } from './CommandMapCanvas';
import { AiCorrelationModal } from './AiCorrelationModal';
import { soundFx } from '../utils/soundEffects';
import { INITIAL_HAIL_STRIKES, INITIAL_HOTSPOTS, INITIAL_SOCIAL_POSTS, HailStrikeRecord } from '../data/stormData';
import { Radio, ShieldAlert, Zap, Volume2, Search, AlertTriangle, Activity } from 'lucide-react';

export const IntelligenceMapView: React.FC = () => {
  // Map Layer States
  const [showRadar, setShowRadar] = useState(true);
  const [showLightning, setShowLightning] = useState(true);
  const [showStormTracks, setShowStormTracks] = useState(true);
  const [lightningTimeFrame, setLightningTimeFrame] = useState<'15min' | '1hour'>('15min');
  const [noaaAlertsEnabled, setNoaaAlertsEnabled] = useState(true);

  // Sound FX Toggles
  const [soundWatch, setSoundWatch] = useState(true);
  const [soundWarning, setSoundWarning] = useState(true);
  const [soundTornado, setSoundTornado] = useState(true);
  const [soundLightning, setSoundLightning] = useState(true);
  const [soundHail, setSoundHail] = useState(true);

  // Search & Selection
  const [strikeSearch, setStrikeSearch] = useState('');
  const [selectedStrike, setSelectedStrike] = useState<HailStrikeRecord | null>(INITIAL_HAIL_STRIKES[0]);
  const [aiModalOpen, setAiModalOpen] = useState(false);

  // Filtered strike list for left sidebar
  const filteredStrikes = INITIAL_HAIL_STRIKES.filter(
    (s) =>
      s.address.toLowerCase().includes(strikeSearch.toLowerCase()) ||
      s.city.toLowerCase().includes(strikeSearch.toLowerCase()) ||
      s.zipCode.includes(strikeSearch)
  );

  return (
    <div className="w-full space-y-4 text-slate-100 font-sans">
      <AiCorrelationModal isOpen={aiModalOpen} onClose={() => setAiModalOpen(false)} />

      {/* Main Grid matching image mockup: Left Sidebars + Center Command Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column 1: Live Feeds, Social, Sound FX (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Live Scanner Feeds Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-xl space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                <Radio className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                <span>Live Scanner Feeds</span>
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-semibold text-slate-200">Live Scanner</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">✓ Active</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span className="font-semibold text-slate-200">NOAA Alert</span>
                </div>
                <span className="text-[10px] text-amber-400 font-mono font-bold">Warning</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-semibold text-slate-200">Radar</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">🟢 Live</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2">
                  <Zap className="w-3.5 h-3.5 text-yellow-400" />
                  <span className="font-semibold text-slate-200">Lightning</span>
                </div>
                <span className="text-[10px] text-yellow-400 font-mono font-bold">28 Strike/15m</span>
              </div>
            </div>
          </div>

          {/* Social Media Intelligence Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-xl space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Social Media Intelligence</span>
              <span className="text-[10px] text-blue-400 font-mono">3 Live Feeds</span>
            </div>

            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-[11px] text-slate-400 font-mono space-y-1">
              <div>#hailstorm #roofdamage #needroofinspection</div>
              <div>#roofingcontractor #mckinney #frisco</div>
            </div>

            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {INITIAL_SOCIAL_POSTS.map((post) => (
                <div key={post.id} className="p-2 bg-slate-950 rounded-lg border border-slate-800/80 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-blue-400">{post.handle}</span>
                    <span className="text-slate-500">{post.timestamp}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-snug">{post.text}</p>
                  <div className="flex items-center justify-between text-[10px] pt-1 text-slate-400 border-t border-slate-800/60">
                    <span>📍 {post.location}</span>
                    <span className="text-emerald-400 font-mono">{post.confidence}% Confidence</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sound Effects Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-xl space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Sound Effects</span>
              </span>
              <span className="text-[10px] text-slate-400">Audio Alerts</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
                <button onClick={() => soundFx.playWatchDing()} className="hover:text-blue-400 font-semibold flex items-center space-x-1.5">
                  <span>🔔 Watch</span>
                </button>
                <input
                  type="checkbox"
                  checked={soundWatch}
                  onChange={(e) => setSoundWatch(e.target.checked)}
                  className="accent-blue-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
                <button onClick={() => soundFx.playWarningSiren()} className="hover:text-amber-400 font-semibold flex items-center space-x-1.5">
                  <span>⚠️ Warning</span>
                </button>
                <input
                  type="checkbox"
                  checked={soundWarning}
                  onChange={(e) => setSoundWarning(e.target.checked)}
                  className="accent-amber-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
                <button onClick={() => soundFx.playTornadoSiren()} className="hover:text-red-400 font-semibold flex items-center space-x-1.5">
                  <span>🌪️ Tornado</span>
                </button>
                <input
                  type="checkbox"
                  checked={soundTornado}
                  onChange={(e) => setSoundTornado(e.target.checked)}
                  className="accent-red-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
                <button onClick={() => soundFx.playThunderCrack()} className="hover:text-yellow-400 font-semibold flex items-center space-x-1.5">
                  <span>⚡ Lightning</span>
                </button>
                <input
                  type="checkbox"
                  checked={soundLightning}
                  onChange={(e) => setSoundLightning(e.target.checked)}
                  className="accent-yellow-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
                <button onClick={() => soundFx.playHailImpact()} className="hover:text-cyan-400 font-semibold flex items-center space-x-1.5">
                  <span>🧊 Hail</span>
                </button>
                <input
                  type="checkbox"
                  checked={soundHail}
                  onChange={(e) => setSoundHail(e.target.checked)}
                  className="accent-cyan-500 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Left Column 2: Data Controls, Hail Database, Hotspots (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Controls Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-xl space-y-3 text-xs">
            {/* NOAA Alerts */}
            <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
              <span className="font-semibold text-slate-200">NOAA Alerts</span>
              <input
                type="checkbox"
                checked={noaaAlertsEnabled}
                onChange={(e) => setNoaaAlertsEnabled(e.target.checked)}
                className="accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Radar Overlay */}
            <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
              <span className="font-semibold text-slate-200">Radar Overlay</span>
              <button
                onClick={() => setShowRadar(!showRadar)}
                className={`px-3 py-0.5 rounded text-[11px] font-bold ${
                  showRadar ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {showRadar ? 'On' : 'Off'}
              </button>
            </div>

            {/* Lightning Layer */}
            <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
              <span className="font-semibold text-slate-200">Lightning Strikes</span>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setLightningTimeFrame(lightningTimeFrame === '15min' ? '1hour' : '15min')}
                  className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-yellow-400 font-mono"
                >
                  {lightningTimeFrame}
                </button>
                <button
                  onClick={() => setShowLightning(!showLightning)}
                  className={`px-3 py-0.5 rounded text-[11px] font-bold ${
                    showLightning ? 'bg-yellow-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {showLightning ? 'On' : 'Off'}
                </button>
              </div>
            </div>

            {/* Storm Tracks Layer */}
            <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
              <span className="font-semibold text-slate-200">Storm Swath Tracks</span>
              <button
                onClick={() => setShowStormTracks(!showStormTracks)}
                className={`px-3 py-0.5 rounded text-[11px] font-bold ${
                  showStormTracks ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {showStormTracks ? 'On' : 'Off'}
              </button>
            </div>
          </div>

          {/* Hail Strike Database Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-xl space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Hail Strike Database</span>
              <span className="text-[10px] text-slate-400">GPS Track</span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-slate-400" />
              <input
                type="text"
                placeholder="Search GPS / address..."
                value={strikeSearch}
                onChange={(e) => setStrikeSearch(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded pl-8 pr-2 py-1 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
              {filteredStrikes.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedStrike(s)}
                  className={`p-2 rounded text-xs cursor-pointer border transition-colors flex items-center justify-between ${
                    selectedStrike?.id === s.id
                      ? 'bg-blue-950/80 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-bold text-[11px]">{s.address}</div>
                    <div className="text-[10px] text-slate-400">{s.city}, TX</div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="font-black text-amber-400">{s.hailSizeInches}&quot;</div>
                    <div className="text-[9px] text-slate-500">{s.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roofing Opportunity Detection */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-xl space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span>Roofing Opportunity Detection</span>
              </span>
            </div>

            <div className="space-y-2">
              {INITIAL_HOTSPOTS.map((hotspot) => (
                <div key={hotspot.id} className="p-2.5 rounded bg-slate-950 border border-red-900/40 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-red-400">
                    <span>🚨 HAIL DAMAGE HOTSPOT</span>
                    <span className="text-[10px] text-slate-400">{hotspot.recentStrikeTime}</span>
                  </div>
                  <div className="text-slate-200 font-medium">
                    Zip Code {hotspot.zipCode} ({hotspot.cityName}) | {hotspot.reportsCount} Reports | {hotspot.maxHailSize} Hail
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-1">
                    <span>Roof Risk: <strong className="text-red-400">{hotspot.roofRisk}</strong></span>
                    <span className="text-emerald-400 font-bold">{hotspot.confidenceScore}% Confidence</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Panel: Map Canvas View (6 cols) */}
        <div className="lg:col-span-6">
          <CommandMapCanvas
            showRadar={showRadar}
            showLightning={showLightning}
            showStormTracks={showStormTracks}
            lightningTimeFrame={lightningTimeFrame}
            hailStrikes={INITIAL_HAIL_STRIKES}
            onSelectAddress={(rec) => setSelectedStrike(rec)}
            selectedRecord={selectedStrike}
            onOpenAiCorrelation={() => setAiModalOpen(true)}
          />
        </div>
      </div>
    </div>
  );
};
