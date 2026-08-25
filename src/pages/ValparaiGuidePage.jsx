import React from 'react';
import ValparaiBendsGuide from '../components/ValparaiBendsGuide';
import ElevationWildlifeRadar from '../components/ElevationWildlifeRadar';
import SightseeingGuide from '../components/SightseeingGuide';
import PackingChecklist from '../components/PackingChecklist';
import { Mountain, TrendingUp, Sparkles, ShieldCheck } from 'lucide-react';

export default function ValparaiGuidePage({ onOpenBookingModal }) {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 text-white py-14 sm:py-20 border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <Mountain className="w-3.5 h-3.5 text-brand-400" />
            Complete Ghat Road Explorer
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Valparai 40 Hairpins & Sightseeing Directory
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Everything you need to know about ascending the 40 hairpin curves, spotting Nilgiri Tahrs, and exploring waterfalls, dams, and tea sanctuaries.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <TrendingUp className="w-3.5 h-3.5 text-brand-400" />
              Altitude: 950 ft to 3,500+ ft
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              100% Zero-Nausea Mountain Driving Techniques
            </span>
          </div>
        </div>
      </section>

      {/* 1. Valparai 40-Hairpin Bends Interactive Guide */}
      <ValparaiBendsGuide onOpenBookingModal={onOpenBookingModal} />

      {/* 2. Elevation Climb Graph & Wildlife Spotting Radar */}
      <ElevationWildlifeRadar />

      {/* 3. Sightseeing Attractions Directory */}
      <SightseeingGuide onOpenBookingModal={onOpenBookingModal} />

      {/* 4. Smart Packing Checklist Assistant */}
      <PackingChecklist />
    </div>
  );
}
