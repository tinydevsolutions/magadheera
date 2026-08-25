import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Ticket, 
  Sparkles, 
  Info, 
  Car, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { ATTRACTIONS_DATA } from '../data/attractionsData';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function SightseeingGuide({ onOpenBookingModal }) {
  return (
    <section id="attractions" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <MapPin className="w-3.5 h-3.5 text-brand-600" />
            Pollachi Tourism Knowledge Base
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Top Sightseeing Spots in Pollachi & Anamalai
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Everything you need to know before visiting: distances, checkpost entry timings, safari permit rules, and traveler tips.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ATTRACTIONS_DATA.map((spot) => (
            <div
              key={spot.id}
              className="card-hover-lift bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md flex flex-col justify-between group"
            >
              <div>
                {/* Image with zoom wrapper */}
                <div className="img-zoom-wrapper relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-black/20 to-transparent"></div>

                  <span className="absolute top-4 left-4 bg-brand-600 text-white font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    {spot.category}
                  </span>

                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h3 className="text-lg font-bold leading-tight group-hover:text-brand-200 transition-colors">{spot.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-brand-200 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-400" />
                      <span>{spot.distanceFromPollachi}</span>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3.5">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {spot.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-100 text-[11px]">
                    <div>
                      <span className="text-slate-400 block font-medium">Timings</span>
                      <span className="font-semibold text-slate-800">{spot.timings}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Best Season</span>
                      <span className="font-semibold text-slate-800">{spot.bestTimeToVisit}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Must-See Highlights
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {spot.highlights.map((h, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Local Tip Box */}
                  <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-3 flex items-start gap-2 text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-amber-900 block text-[11px]">Local Insider Tip:</span>
                      <span className="text-amber-800 text-[11px] leading-tight block mt-0.5">{spot.travelerTip}</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => onOpenBookingModal({
                    serviceType: "Sightseeing Cab Booking",
                    destination: spot.name
                  })}
                  className="btn-shine w-full py-2.5 bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-200 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <Car className="w-3.5 h-3.5" />
                  <span>Book Cab to {spot.name.split(' ')[0]}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
