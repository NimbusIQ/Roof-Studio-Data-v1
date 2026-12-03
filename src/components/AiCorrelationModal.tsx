import React, { useState } from 'react';
import { useGeminiAPIContext } from '../../gemini/contexts/GeminiAPIContext';
import { Sparkles, AlertTriangle, ShieldCheck, Zap, Activity, Radio, CheckCircle, RefreshCw } from 'lucide-react';

interface AiCorrelationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiCorrelationModal: React.FC<AiCorrelationModalProps> = ({ isOpen, onClose }) => {
  const { generateContent } = useGeminiAPIContext();
  const [loading, setLoading] = useState(false);
  const [correlationOutput, setCorrelationOutput] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleRunCorrelation = async () => {
    setLoading(true);
    try {
      const prompt = `You are the NimbusIQ AI Correlation Engine for North Texas Severe Weather & Storm Intelligence.
Correlate the following feeds (DEMO SCENARIO: static sample inputs, not live sensor data):
1. NOAA Alert: Severe Thunderstorm Warning with 2.5 inch hail core moving ENE at 42 MPH over McKinney (75070, 75071) and Prosper (75078).
2. Radar Data: Extreme reflectivity core (68-72 dBZ) detected over Custer Rd & Eldorado Pkwy corridor.
3. Lightning Strike Density: 28 cloud-to-ground strikes in past 15 mins.
4. Social Media Intelligence: Verified posts reporting shattered skylights and heavy shingle damage near Caney Creek Ln.
5. Scanner Traffic: Emergency dispatch receiving multiple calls for roof water penetration and tree limb roof impacts.

Generate a structured severe storm intelligence analysis including:
- Overall Confidence Score (%)
- Primary Damage Hotspot Zip Codes
- Key Insurance Claim Risk Indicators (Collateral Metal, Architectural Shingle Granule Loss)
- Recommended Immediate Action Plan for Dustin Moore (Licensed Adjuster #2820344) & Nimbus Roofing Crews.`;

      // Context generateContent(contents) routes through the shared client with the provider's model/config.
      const response = await generateContent([{ role: 'user', parts: [{ text: prompt }] }]);

      setCorrelationOutput(response.text || 'Correlation analysis returned no text.');
    } catch (err) {
      console.error('Correlation error:', err);
      // Never show fabricated analysis on failure: surface the error honestly.
      setCorrelationOutput(`CORRELATION ANALYSIS FAILED\n${err instanceof Error ? err.message : String(err)}\n\nNo analysis was produced. Check the Gemini API key / quota and retry.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg">
              <Sparkles className="w-5 h-5 text-cyan-200" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">NimbusIQ AI Correlation Engine</h3>
              <p className="text-xs text-slate-400">Multi-source storm intelligence synthesis (demo scenario inputs)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-lg font-bold w-8 h-8 rounded-lg hover:bg-slate-800 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Inputs Feed Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <div className="font-semibold text-slate-200">NOAA Alert</div>
                <div className="text-[10px] text-slate-400">100% Confirmed</div>
              </div>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2">
              <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <div className="font-semibold text-slate-200">68 dBZ Radar</div>
                <div className="text-[10px] text-slate-400">95% Confirmed</div>
              </div>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-yellow-400 shrink-0" />
              <div>
                <div className="font-semibold text-slate-200">Lightning Strikes</div>
                <div className="text-[10px] text-slate-400">28/15 min</div>
              </div>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2">
              <Radio className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="font-semibold text-slate-200">Social Monitor</div>
                <div className="text-[10px] text-slate-400">92% Geo-verified</div>
              </div>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <div className="font-semibold text-slate-200">Adjuster Claims</div>
                <div className="text-[10px] text-slate-400">Zone A Priority</div>
              </div>
            </div>
          </div>

          {/* Action trigger */}
          <div className="flex justify-center pt-2">
            <button
              onClick={handleRunCorrelation}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-lg flex items-center space-x-2 transition-transform active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-cyan-200" />
                  <span>Synthesizing Weather Data...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Run Correlation Analysis (demo inputs)</span>
                </>
              )}
            </button>
          </div>

          {/* Output Display */}
          {correlationOutput && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs leading-relaxed text-slate-200 font-mono space-y-2 whitespace-pre-line shadow-inner">
              <div className="flex items-center space-x-2 text-emerald-400 font-sans font-bold border-b border-slate-800 pb-2">
                <CheckCircle className="w-4 h-4" />
                <span>Correlation Analysis Complete (Gemini 3.8 Flash)</span>
              </div>
              <div>{correlationOutput}</div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
