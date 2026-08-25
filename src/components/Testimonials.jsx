import React from 'react';
import { 
  Star, 
  Quote, 
  CheckCircle2, 
  MapPin, 
  Car, 
  UserCheck, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-xs border border-amber-200 mb-3">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            Real Customer Stories
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Loved by Families, Couples & Travelers
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Read unedited reviews from travelers who explored Pollachi, Valparai, and Topslip with Magadheera Cabs.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Rating & Source Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {rev.verifiedBadge}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic relative">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Details & Metadata */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-navy-950">{rev.name}</h4>
                    <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-brand-500" />
                      {rev.location} • <span className="text-slate-400">{rev.date}</span>
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded block">
                      {rev.vehicle}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      Driver: {rev.driverName}
                    </span>
                  </div>
                </div>

                <div className="mt-2 text-[11px] text-slate-500 font-medium bg-slate-50 p-2 rounded-xl">
                  <span className="font-semibold text-slate-700">Trip:</span> {rev.trip}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
