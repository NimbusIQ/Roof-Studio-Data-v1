import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck, ArrowRight } from 'lucide-react';

interface FaqSectionProps {
  onOpenBooking: () => void;
  onOpenAiAdvisor: () => void;
}

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: 'Why is it illegal for a Texas roofer to waive or rebate my deductible?',
    a: 'Under Texas House Bill 2102 (effective Sept 1, 2019, Texas Insurance Code §707.001), it is a Class B misdemeanor for a contractor to pay, waive, rebate, or absorb a property insurance deductible. Doing so can also constitute felony insurance fraud for both the contractor and policyholder. Nimbus Roofing operates with 100% legal compliance and provides legal financing options so your claim is fully defended.'
  },
  {
    q: 'How much money can I save on Texas home insurance with Class 4 Impact Shingles?',
    a: 'Most major insurance carriers in Texas (such as State Farm, Allstate, USAA, Travelers, and Farmers) offer mandatory premium discounts ranging from 15% to 30% annually when you install UL 2218 Class 4 Impact-Resistant shingles (like Owens Corning Duration STORM or GAF Timberline ArmorShield II). We provide the official signed certificate upon project completion.'
  },
  {
    q: 'How does having a Licensed Texas Insurance Adjuster on my side help my claim?',
    a: 'Dustin Moore (Texas License #2820344) understands exactly how insurance carriers build their scope of loss using Xactimate. We document all collateral damages (soft metal dents, AC fins, window screens, siding, drip edge, ice & water barrier code requirements) so your carrier cannot improperly underpay or deny your legitimate storm claim.'
  },
  {
    q: 'What does your Free 21-Point Roof Inspection include?',
    a: 'Our inspection includes high-resolution 4K drone aerial imagery, test square hail impact counts, thermal moisture detection for concealed leaks, gutter/fascia inspection, pipe boot and flashing checks, and full attic ventilation verification—all delivered in a clear, written report at zero cost or obligation.'
  },
  {
    q: 'How long does a full roof replacement take?',
    a: 'Over 95% of our residential roof replacements across McKinney, Frisco, and Plano are completed in just ONE day. We arrive at 7:00 AM, mask your landscaping and pool, strip old shingles down to the deck, inspect for wood rot, install synthetic underlayment, nail your new shingles to manufacturer specifications, and execute a triple magnetic sweep of your yard for nails.'
  }
];

export const FaqSection: React.FC<FaqSectionProps> = ({
  onOpenBooking,
  onOpenAiAdvisor
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-slate-900/60 border-t border-b border-slate-800/80 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Straight Answers to Your Roofing & Claim Questions.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Have questions about storm damage, insurance laws, or shingle warranties? Here are the facts every North Texas homeowner needs to know.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-lg transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between space-x-4 cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-white">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-900 pt-3 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* AI Advisor Callout in FAQ */}
        <div className="mt-8 p-4 bg-indigo-950/40 border border-indigo-800/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-0.5 text-center sm:text-left">
            <div className="font-bold text-white">Have a specific question about your roof or claim?</div>
            <div className="text-slate-300">Ask our interactive AI Claim Advisor trained on Texas Insurance Statutes.</div>
          </div>
          <button
            onClick={onOpenAiAdvisor}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors whitespace-nowrap shadow"
          >
            Launch AI Advisor
          </button>
        </div>
      </div>
    </section>
  );
};
