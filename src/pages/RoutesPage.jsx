import React from 'react';
import RouteDistanceMatrix from '../components/RouteDistanceMatrix';
import TravelTipsFAQ from '../components/TravelTipsFAQ';
import { Compass, Navigation, Clock, ShieldCheck } from 'lucide-react';

export default function RoutesPage({ onOpenBookingModal }) {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 text-white py-14 sm:py-20 border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <Navigation className="w-3.5 h-3.5 text-brand-400" />
            Pollachi Travel Directory
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Route Distances, Driving Hours & Checkpost Rules
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Accurate road distances from Pollachi Town, Coimbatore Airport, and Valparai with exact checkpost gate timings and taxi fares.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Aliyar Gate: 6:00 AM - 6:00 PM
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Sethumadai Gate: 7:00 AM - 4:00 PM
            </span>
          </div>
        </div>
      </section>

      {/* Route Distance Matrix Directory */}
      <RouteDistanceMatrix onOpenBookingModal={onOpenBookingModal} />

      {/* Travel Tips and FAQ Accordion */}
      <TravelTipsFAQ />
    </div>
  );
}
