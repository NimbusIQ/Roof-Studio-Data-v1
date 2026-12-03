import React, { useState } from 'react';
import { GOOGLE_REVIEWS, GoogleReview, COMPANY_INFO } from '../data/roofingWebsiteData';
import { Star, ShieldCheck, CheckCircle2, ExternalLink, MessageSquare, Award } from 'lucide-react';

interface ReviewsSectionProps {
  onOpenBooking: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ onOpenBooking }) => {
  const [filterSource, setFilterSource] = useState<string>('All');

  const filteredReviews = filterSource === 'All'
    ? GOOGLE_REVIEWS
    : GOOGLE_REVIEWS.filter((r) => r.source === filterSource);

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-slate-900/60 border-t border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>Verified Customer Reviews</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            5.0 Stars Across North Texas. Over 148+ Verified Google Reviews.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Read how Dustin Moore and the Nimbus Roofing team have helped homeowners across McKinney, Frisco, and Plano navigate difficult insurance claims and rebuild their roofs.
          </p>
        </div>

        {/* Overall Rating Banner */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <div className="p-4 bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/40 rounded-2xl">
              <div className="text-4xl font-black text-amber-400 font-mono">5.0</div>
              <div className="flex items-center justify-center space-x-1 text-amber-400 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">Google 5-Star Perfect Rating & BBB A+</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                100% Recommended on Google, BBB, and Nextdoor. Zero unresolved claims.
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs text-slate-400">
                <span className="flex items-center space-x-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>100% Real Homeowners</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1 text-blue-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>BBB A+ Accredited</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <a
              href="https://www.google.com/search?q=Nimbus+Roofing+McKinney+TX"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
            >
              <span>View All Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-5 py-3 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold rounded-xl text-xs transition-colors"
            >
              Get Your Free Inspection
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-950 border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-3">
                {/* Review Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full ${rev.avatarColor} text-white font-bold flex items-center justify-center text-sm shadow`}>
                      {rev.author.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white flex items-center space-x-1.5">
                        <span>{rev.author}</span>
                        {rev.verifiedHomeowner && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" title="Verified Homeowner" />
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{rev.city}</div>
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-500 font-mono">{rev.date}</span>
                </div>

                {/* Stars & Project Tag */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-0.5 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-blue-400 font-semibold bg-blue-950/60 px-2 py-0.5 rounded border border-blue-900/60">
                    {rev.source} Review
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>

              {/* Project Type Footer */}
              <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Project: <strong className="text-slate-200">{rev.projectType}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
