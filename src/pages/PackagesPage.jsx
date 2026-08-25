import React from 'react';
import TourPackages from '../components/TourPackages';
import ItineraryBuilder from '../components/ItineraryBuilder';
import { Compass, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function PackagesPage({ onSelectPackage, onOpenBookingModal }) {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 text-white py-14 sm:py-20 border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <Compass className="w-3.5 h-3.5 text-brand-400" />
            Handcrafted Holiday Itineraries
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Tour Packages & Sightseeing Circuits
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Explore our all-inclusive day and multi-day holiday packages with dedicated AC cabs, experienced hill drivers, and checkpost permit support.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              100% Fixed Rates • Zero Hidden Charges
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Mountain-Certified Driver Assigned
            </span>
          </div>
        </div>
      </section>

      {/* Filterable Tour Packages */}
      <TourPackages 
        onSelectPackage={onSelectPackage} 
        onOpenBookingModal={onOpenBookingModal} 
      />

      {/* Custom Itinerary Builder */}
      <ItineraryBuilder onOpenBookingModal={onOpenBookingModal} />
    </div>
  );
}
