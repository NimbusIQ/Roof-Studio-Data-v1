import React from 'react';
import { Shield, Award, CheckCircle2, XCircle, UserCheck, Scale, FileText, Check, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingWebsiteData';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-900/60 border-t border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            <span>About Nimbus Roofing</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Why Working with a Licensed Texas Adjuster Changes Everything.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Most roofing companies in Texas are aggressive sales operations. Nimbus Roofing was founded by Dustin Moore to bring forensic structural engineering and true insurance claim expertise to North Texas homeowners.
          </p>
        </div>

        {/* Founder Bio Card + Sovereign Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Founder Bio */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>

              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-2xl shadow-lg border border-blue-400/40">
                  DM
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Dustin Moore</h3>
                  <div className="text-xs text-blue-400 font-semibold flex items-center space-x-1">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Founder & Licensed Texas Insurance Adjuster #2820344</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">McKinney, TX • HAAG Forensic Inspector • GAF Master Certified</div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                &ldquo;After working inside the insurance industry as a licensed property & casualty adjuster, I saw firsthand how many legitimate storm claims were underpaid or wrongfully denied simply because contractors did not know how to document code-mandated line items like ice & water shield, drip edge, and decking deflection.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                I founded Nimbus Roofing to give Collin and Denton county homeowners an uncompromising ally. We don’t cut corners, we don’t play illegal deductible games, and we inspect every square foot with forensic precision.&rdquo;
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-800/80 text-xs">
                <div className="flex items-center space-x-2 text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Licensed Adjuster #2820344</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Xactimate Level 3 Certified</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>HAAG Engineering Forensics</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>GAF Factory-Certified Pro</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Owens Corning Preferred</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>FAA Part 107 Drone Pilot</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Sovereign Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-start space-x-3.5">
              <div className="p-2 bg-blue-600/20 text-blue-400 rounded-xl mt-1">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">100% Texas HB 2102 Legal Compliance</h4>
                <p className="text-xs text-slate-400 mt-1">
                  We strictly follow Texas state law prohibiting illegal deductible waivers. We protect you from felony insurance fraud while maximizing full legitimate claim coverage.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-start space-x-3.5">
              <div className="p-2 bg-emerald-600/20 text-emerald-400 rounded-xl mt-1">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Xactimate Line-Item Mastery</h4>
                <p className="text-xs text-slate-400 mt-1">
                  We prepare our estimates using the exact pricing software that insurance carriers use. When we submit supplements for code upgrades, adjusters approve them because our data is indisputable.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-start space-x-3.5">
              <div className="p-2 bg-amber-600/20 text-amber-400 rounded-xl mt-1">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">50-Year Non-Prorated Warranty</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Because we are factory-certified by GAF and Owens Corning, your roof is backed by direct manufacturer non-prorated warranties that transfer seamlessly to future buyers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table: Typical Storm Chaser vs Nimbus Roofing */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-4 sm:p-6 bg-gradient-to-r from-slate-900 to-slate-950 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-base sm:text-lg text-white">How Nimbus Compares to Typical Storm Chasers</h3>
              <p className="text-xs text-slate-400">See why 3,400+ North Texas homeowners choose our master team.</p>
            </div>
            <button
              onClick={onOpenBooking}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold self-start sm:self-auto transition-colors"
            >
              Book Free Inspection
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400">
                  <th className="p-3.5 sm:p-4 font-semibold">Inspection & Installation Standards</th>
                  <th className="p-3.5 sm:p-4 font-semibold text-red-400">Typical Out-of-State Roofer</th>
                  <th className="p-3.5 sm:p-4 font-semibold text-emerald-400">Nimbus Roofing (McKinney HQ)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="p-3.5 sm:p-4 font-medium text-white">Insurance Adjuster Credentials</td>
                  <td className="p-3.5 sm:p-4 text-slate-400 flex items-center space-x-1.5">
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span>Unlicensed commission salespeople</span>
                  </td>
                  <td className="p-3.5 sm:p-4 text-emerald-300 font-semibold">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Dustin Moore, Licensed Texas Adjuster #2820344</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 sm:p-4 font-medium text-white">Roof Inspection Technology</td>
                  <td className="p-3.5 sm:p-4 text-slate-400 flex items-center space-x-1.5">
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span>Quick ground glance or uncalibrated chalk marks</span>
                  </td>
                  <td className="p-3.5 sm:p-4 text-emerald-300 font-semibold">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>4K Drone Aerial Grid + Thermal Moisture Scans</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 sm:p-4 font-medium text-white">Underlayment Material</td>
                  <td className="p-3.5 sm:p-4 text-slate-400 flex items-center space-x-1.5">
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span>Cheap 15 lb paper felt (tears easily)</span>
                  </td>
                  <td className="p-3.5 sm:p-4 text-emerald-300 font-semibold">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Premium Heavyweight Synthetic (6x tear resistance)</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 sm:p-4 font-medium text-white">Nail & Yard Cleanup Protocol</td>
                  <td className="p-3.5 sm:p-4 text-slate-400 flex items-center space-x-1.5">
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span>Single fast sweep leaving dangerous nails in grass</span>
                  </td>
                  <td className="p-3.5 sm:p-4 text-emerald-300 font-semibold">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Triple high-powered magnetic sweep & tarp masking</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 sm:p-4 font-medium text-white">Manufacturer Warranties</td>
                  <td className="p-3.5 sm:p-4 text-slate-400 flex items-center space-x-1.5">
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span>Standard prorated shingle-only coverage</span>
                  </td>
                  <td className="p-3.5 sm:p-4 text-emerald-300 font-semibold">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>50-Year Non-Prorated GAF & Owens Corning Systems</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
