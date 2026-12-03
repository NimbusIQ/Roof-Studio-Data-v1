import React from 'react';
import { SOCIAL_MEDIA_FEED, SocialMediaPost, COMPANY_INFO } from '../data/roofingWebsiteData';
import { MapPin, Phone, Mail, Clock, ExternalLink, Heart, Share2, Radio, Navigation, CheckCircle2 } from 'lucide-react';

export const SocialAndMapsSection: React.FC = () => {
  return (
    <section id="social-maps" className="py-16 sm:py-24 bg-slate-900/60 border-t border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5" />
            <span>Social Updates & Location Hub</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Live Storm Dispatch & McKinney Headquarters.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Follow our daily drone inspections across Collin and Denton counties, or visit our headquarters in McKinney, TX.
          </p>
        </div>

        {/* 2-Column Layout: Social Media Stream (6 cols) & Google Maps Hub (6 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Social Media Updates & Images (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-base text-white flex items-center space-x-2">
                <span>Daily Jobsite & Drone Feed</span>
              </h3>
              <span className="text-xs text-blue-400 font-mono">@nimbusroofing</span>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
              {SOCIAL_MEDIA_FEED.map((post) => (
                <div
                  key={post.id}
                  className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl space-y-3 p-4"
                >
                  {/* Post Header */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                        NR
                      </div>
                      <div>
                        <div className="font-bold text-white">{post.handle}</div>
                        <div className="text-[10px] text-slate-500">{post.platform} • {post.date}</div>
                      </div>
                    </div>

                    <span className="bg-blue-950 text-blue-400 text-[10px] px-2 py-0.5 rounded-full border border-blue-900">
                      Verified Post
                    </span>
                  </div>

                  {/* Post Image */}
                  <div className="relative h-48 rounded-xl overflow-hidden bg-slate-900">
                    <img
                      src={post.imageUrl}
                      alt={post.caption}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Post Caption */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {post.caption}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 text-[10px] text-blue-400 font-mono">
                    {post.tags.map((tag, idx) => (
                      <span key={idx} className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Likes & Shares */}
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-900">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-1 hover:text-red-400 cursor-pointer">
                        <Heart className="w-3.5 h-3.5 text-rose-500" />
                        <span>{post.likes}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Share2 className="w-3.5 h-3.5" />
                        <span>{post.shares}</span>
                      </span>
                    </div>
                    <a
                      href="https://www.instagram.com/nimbusroofing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                    >
                      <span>View on {post.platform}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Google Maps Image & Headquarters Hub (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-base text-white flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Google Maps Location & Dispatch Hub</span>
              </h3>
              <span className="text-xs text-emerald-400 font-mono">Open 7:00 AM - 7:00 PM</span>
            </div>

            {/* Visual Simulated Interactive Google Maps Frame */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative">
              {/* Map Canvas Background */}
              <div className="h-64 sm:h-72 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950/40 relative p-4 flex flex-col justify-between">
                {/* Visual Map Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:28px_28px] opacity-30"></div>

                {/* Top Overlay Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-xl shadow-lg flex items-center space-x-2 text-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="font-bold text-white">Nimbus Roofing HQ (McKinney)</span>
                  </div>

                  <a
                    href="https://maps.google.com/?q=1308+Caney+Creek+Ln,+McKinney,+TX+75071"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center space-x-1.5 shadow transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>

                {/* Center Pin Marker on Simulated Map */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                  <div className="relative group cursor-pointer">
                    <div className="w-12 h-12 bg-red-600/20 border-2 border-red-500 rounded-full animate-ping absolute inset-0"></div>
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shadow-2xl relative border-2 border-white">
                      <MapPin className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="mt-2 bg-slate-900/95 border border-slate-700 px-3 py-1 rounded-lg text-center shadow-xl">
                    <div className="font-bold text-xs text-white">1308 Caney Creek Ln</div>
                    <div className="text-[10px] text-slate-400">McKinney, TX 75071</div>
                  </div>
                </div>

                {/* Bottom Coverage Radius Note */}
                <div className="relative z-10 bg-slate-900/90 backdrop-blur-sm p-2.5 rounded-xl border border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
                  <span>Coverage Radius: Collin, Denton, Dallas & Grayson Counties</span>
                  <span className="text-emerald-400 font-bold">25-Mile Rapid Zone</span>
                </div>
              </div>

              {/* Office Contact Info Bar */}
              <div className="p-5 bg-slate-950 space-y-3 text-xs border-t border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <div className="text-slate-400 font-semibold">Corporate Office Address:</div>
                    <div className="text-white font-medium">{COMPANY_INFO.fullAddress}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-slate-400 font-semibold">Direct Phone Hotline:</div>
                    <a href={`tel:${COMPANY_INFO.phoneClean}`} className="text-emerald-400 font-bold block hover:underline">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-900">
                  <div className="space-y-1">
                    <div className="text-slate-400 font-semibold">Email Enquiries:</div>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-blue-400 font-medium block hover:underline">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                  <div className="space-y-1">
                    <div className="text-slate-400 font-semibold">Operating Hours:</div>
                    <div className="text-slate-300 font-medium">Mon - Sat: 7am - 7pm (24/7 Tarp Dispatch)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
