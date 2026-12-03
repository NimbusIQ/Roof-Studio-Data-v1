import React, { useEffect, useRef, useState } from 'react';
import { HailStrikeRecord } from '../data/stormData';
import { Search, Crosshair, Sparkles } from 'lucide-react';

interface CommandMapCanvasProps {
  showRadar: boolean;
  showLightning: boolean;
  showStormTracks: boolean;
  lightningTimeFrame: '15min' | '1hour';
  hailStrikes: HailStrikeRecord[];
  onSelectAddress: (record: HailStrikeRecord) => void;
  selectedRecord: HailStrikeRecord | null;
  onOpenAiCorrelation: () => void;
}

export const CommandMapCanvas: React.FC<CommandMapCanvasProps> = ({
  showRadar,
  showLightning,
  showStormTracks,
  lightningTimeFrame,
  hailStrikes,
  onSelectAddress,
  selectedRecord,
  onOpenAiCorrelation,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Animation frame loop for dynamic radar sweep and pulsing lightning
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angle = 0;

    const render = () => {
      const width = (canvas.width = canvas.parentElement?.clientWidth || 800);
      const height = (canvas.height = canvas.parentElement?.clientHeight || 550);

      // Dark tactical map background
      ctx.fillStyle = '#0b0f14';
      ctx.fillRect(0, 0, width, height);

      // Map grid lines
      ctx.strokeStyle = '#18222d';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw stylized North Texas roads & highways (US-75, Preston, US-380, SRT-121, I-635, I-35E)
      ctx.strokeStyle = '#1e2d3d';
      ctx.lineWidth = 2;

      // US-75 (North-South through McKinney, Allen, Plano, Dallas)
      const x75 = width * 0.65;
      ctx.beginPath();
      ctx.moveTo(x75 + 10, 20);
      ctx.lineTo(x75 - 20, height - 20);
      ctx.stroke();

      // Preston Rd / SH-288 (Parallel West of 75)
      const xPreston = width * 0.52;
      ctx.beginPath();
      ctx.moveTo(xPreston + 5, 20);
      ctx.lineTo(xPreston - 15, height - 20);
      ctx.stroke();

      // US-380 (East-West through Denton, Prosper, McKinney)
      const y380 = height * 0.22;
      ctx.beginPath();
      ctx.moveTo(20, y380 - 10);
      ctx.lineTo(width - 20, y380 + 10);
      ctx.stroke();

      // Sam Rayburn Tollway / SRT-121 (Diagonal)
      ctx.beginPath();
      ctx.moveTo(width * 0.2, height * 0.65);
      ctx.lineTo(width * 0.85, height * 0.35);
      ctx.stroke();

      // City Location Labels
      const cityCoords = [
        { name: 'McKinney', x: width * 0.68, y: height * 0.28, isCore: true },
        { name: 'Prosper', x: width * 0.50, y: height * 0.22, isCore: true },
        { name: 'Frisco', x: width * 0.48, y: height * 0.42, isCore: true },
        { name: 'Allen', x: width * 0.68, y: height * 0.45, isCore: true },
        { name: 'Plano', x: width * 0.60, y: height * 0.58, isCore: true },
        { name: 'Dallas', x: width * 0.58, y: height * 0.78, isCore: false },
        { name: 'Fort Worth', x: width * 0.22, y: height * 0.75, isCore: false },
        { name: 'Celina', x: width * 0.49, y: height * 0.12, isCore: true },
        { name: 'Denton', x: width * 0.22, y: height * 0.25, isCore: false },
      ];

      ctx.font = '11px sans-serif';
      ctx.fillStyle = '#64748b';
      cityCoords.forEach((city) => {
        ctx.beginPath();
        ctx.arc(city.x, city.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = city.isCore ? '#38bdf8' : '#475569';
        ctx.fill();

        ctx.fillStyle = city.isCore ? '#e2e8f0' : '#64748b';
        ctx.fillText(city.name, city.x + 6, city.y + 4);
      });

      // Render Hail Swaths Heatmap Polygons
      // Severe Hail corridor from Prosper -> McKinney -> Frisco -> Allen
      if (showRadar) {
        // Base Hail Swaths Layers
        // Layer 1: Green (<0.5")
        ctx.fillStyle = 'rgba(34, 197, 94, 0.25)';
        ctx.beginPath();
        ctx.ellipse(width * 0.58, height * 0.38, 180, 110, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();

        // Layer 2: Yellow (1.0")
        ctx.fillStyle = 'rgba(234, 179, 8, 0.35)';
        ctx.beginPath();
        ctx.ellipse(width * 0.59, height * 0.36, 130, 80, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();

        // Layer 3: Orange (1.75")
        ctx.fillStyle = 'rgba(249, 115, 22, 0.45)';
        ctx.beginPath();
        ctx.ellipse(width * 0.60, height * 0.34, 90, 55, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();

        // Layer 4: Red (2.0"+)
        ctx.fillStyle = 'rgba(239, 68, 68, 0.60)';
        ctx.beginPath();
        ctx.ellipse(width * 0.61, height * 0.32, 60, 35, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();

        // Layer 5: Purple (3.0"+ Hail Core over McKinney / Prosper border)
        ctx.fillStyle = 'rgba(168, 85, 247, 0.75)';
        ctx.beginPath();
        ctx.ellipse(width * 0.62, height * 0.30, 30, 18, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();

        // Animated Radar Sweep Line
        angle += 0.015;
        const centerX = width * 0.58;
        const centerY = height * 0.38;
        const radius = 220;

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();

        const sweepX = centerX + Math.cos(angle) * radius;
        const sweepY = centerY + Math.sin(angle) * radius;

        const sweepGrad = ctx.createLinearGradient(centerX, centerY, sweepX, sweepY);
        sweepGrad.addColorStop(0, 'rgba(56, 189, 248, 0.6)');
        sweepGrad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');

        ctx.strokeStyle = sweepGrad;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(sweepX, sweepY);
        ctx.stroke();
      }

      // Render Storm Track Vectors
      if (showStormTracks) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);

        ctx.beginPath();
        ctx.moveTo(width * 0.35, height * 0.55);
        ctx.lineTo(width * 0.55, height * 0.35);
        ctx.lineTo(width * 0.75, height * 0.20);
        ctx.stroke();
        ctx.setLineDash([]);

        // Storm Direction Arrowhead
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(width * 0.75, height * 0.20);
        ctx.lineTo(width * 0.73, height * 0.23);
        ctx.lineTo(width * 0.72, height * 0.18);
        ctx.closePath();
        ctx.fill();

        ctx.font = '10px sans-serif';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('⚡ Vector: ENE @ 42 MPH', width * 0.52, height * 0.32);
      }

      // Render Live Lightning Strike Points
      if (showLightning) {
        const strikesCount = lightningTimeFrame === '15min' ? 12 : 28;
        const nowMs = Date.now();

        for (let i = 0; i < strikesCount; i++) {
          const lx = width * 0.45 + (Math.sin(i * 1.7) * 120) + (i * 5);
          const ly = height * 0.20 + (Math.cos(i * 2.3) * 80) + (i * 6);
          const pulse = (Math.sin(nowMs / 150 + i) + 1) / 2;

          ctx.fillStyle = `rgba(250, 204, 21, ${0.4 + pulse * 0.6})`;
          ctx.beginPath();
          ctx.arc(lx, ly, 3 + pulse * 2, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw Selected Hail Pinpoint Marker
      if (selectedRecord) {
        // Map address onto stylized coordinates
        const isMcKinney = selectedRecord.city.includes('McKinney');
        const px = isMcKinney ? width * 0.65 : width * 0.52;
        const py = isMcKinney ? height * 0.29 : height * 0.40;

        // Pulsing target circle
        const pulseR = 12 + Math.sin(Date.now() / 200) * 4;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, pulseR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [showRadar, showLightning, showStormTracks, lightningTimeFrame, selectedRecord]);

  // Filtered lookup
  const filteredRecords = hailStrikes.filter((rec) =>
    rec.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rec.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rec.zipCode.includes(searchQuery)
  );

  return (
    <div className="relative w-full h-[580px] bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col">
      {/* Top Map Header & Controls */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Title Badge */}
        <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-lg border border-slate-700/80 shadow-lg flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">North Texas Command View</h2>
            <p className="text-[11px] text-slate-400">Live Weather Radar & Severe Hail Intelligence Engine</p>
          </div>
        </div>

        {/* AI Correlation Button */}
        <button
          onClick={onOpenAiCorrelation}
          className="pointer-events-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs px-3.5 py-2 rounded-lg shadow-lg flex items-center space-x-2 border border-blue-400/30 transition-all hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
          <span>AI Correlation Engine</span>
        </button>
      </div>

      {/* Map Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />

      {/* Map Overlay Left Key Legend */}
      <div className="absolute bottom-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs text-slate-300 shadow-xl space-y-2 max-w-xs">
        <div className="font-semibold text-slate-200 text-[11px] uppercase tracking-wider mb-1 flex items-center justify-between">
          <span>Hail Swath Intensity</span>
          <span className="text-slate-400 text-[10px]">Max Size</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] font-mono">
          <div className="bg-emerald-500/80 text-black font-bold py-1 rounded">&lt;0.5&quot;</div>
          <div className="bg-yellow-500/80 text-black font-bold py-1 rounded">1.0&quot;</div>
          <div className="bg-orange-500/80 text-black font-bold py-1 rounded">1.75&quot;</div>
          <div className="bg-red-500/80 text-white font-bold py-1 rounded">2.0&quot;+</div>
          <div className="bg-purple-600/90 text-white font-bold py-1 rounded">3.0&quot;+</div>
        </div>
      </div>

      {/* Map Overlay Right Pinpoint Hail Card */}
      <div className="absolute top-16 right-4 z-20 w-80 bg-slate-900/95 backdrop-blur-md rounded-xl border border-slate-800 p-3.5 shadow-2xl text-slate-200">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2.5">
          <div className="flex items-center space-x-2">
            <Crosshair className="w-4 h-4 text-red-400" />
            <span className="font-semibold text-xs text-white">Pinpoint Hail Lookup</span>
          </div>
          <span className="bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
            Severe Exposure
          </span>
        </div>

        {/* Address Search Bar */}
        <div className="relative mb-3">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Enter address e.g. 1308 Caney Creek, McKinney..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Selected or Default Address Box */}
        {selectedRecord ? (
          <div className="bg-slate-950/80 rounded-lg p-3 border border-slate-800 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-bold text-sm text-white">{selectedRecord.address}</div>
                <div className="text-xs text-slate-400">
                  {selectedRecord.city}, TX {selectedRecord.zipCode}
                </div>
              </div>
              <div className="bg-red-600 text-white font-black text-sm px-2 py-1 rounded shadow">
                {selectedRecord.hailSizeInches}&quot;
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-800/80">
              <div>
                <span className="text-slate-500 block">Risk Level</span>
                <span className="font-semibold text-red-400">{selectedRecord.riskLevel}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Strike Time</span>
                <span className="font-semibold text-slate-200">{selectedRecord.time}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Roof Exposure</span>
                <span className="font-semibold text-orange-400">{selectedRecord.roofExposure}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Claim Zone</span>
                <span className="font-semibold text-emerald-400">{selectedRecord.claimZone.split(' ')[0]}</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 italic pt-1">{selectedRecord.notes}</p>
          </div>
        ) : (
          <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Recent Strike Matches ({filteredRecords.length})
            </span>
            {filteredRecords.slice(0, 4).map((rec) => (
              <div
                key={rec.id}
                onClick={() => onSelectAddress(rec)}
                className="p-2 rounded bg-slate-950 hover:bg-slate-800 cursor-pointer border border-slate-800/60 flex items-center justify-between text-xs transition-colors"
              >
                <div>
                  <div className="font-medium text-slate-200">{rec.address}</div>
                  <div className="text-[10px] text-slate-400">{rec.city}, TX</div>
                </div>
                <div className="font-bold text-amber-400">{rec.hailSizeInches}&quot;</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
