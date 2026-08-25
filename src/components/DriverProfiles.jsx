import React from 'react';
import { 
  ShieldCheck, 
  Star, 
  Award, 
  CheckCircle2, 
  Mountain, 
  MessageCircle, 
  Sparkles,
  Car,
  Languages
} from 'lucide-react';
import { DRIVERS_DATA } from '../data/driversData';

export default function DriverProfiles({ onOpenBookingModal }) {
  return (
    <section id="drivers" className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-700 mb-1">
            Hill Badge Certified Drivers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Meet Your Mountain Drivers
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Your journey through the 40 hairpin curves is guided by seasoned hill drivers with decades of local experience, smooth cornering mastery, and deep forest knowledge.
          </p>
        </div>

        {/* Drivers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DRIVERS_DATA.map((driver) => (
            <div
              key={driver.id}
              className="card-hover-lift bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-md flex flex-col justify-between group"
            >
              <div>
                {/* Avatar & Experience badge */}
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-brand-500 shadow-md mx-auto relative">
                    <img
                      src={driver.avatar}
                      alt={driver.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-emerald-700 text-white font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow whitespace-nowrap flex items-center gap-0.5">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    {driver.verifiedSafetyBadge.split(' ')[0]} Verified
                  </span>
                </div>

                {/* Name & Title */}
                <div className="text-center mt-3">
                  <h3 className="font-extrabold text-base text-navy-950">
                    {driver.name}
                  </h3>
                  <span className="text-xs font-bold text-brand-700 block">
                    {driver.badge}
                  </span>
                  
                  {/* Rating & Ascents */}
                  <div className="flex items-center justify-center gap-3 text-xs text-slate-500 mt-2 py-1.5 bg-slate-50 rounded-xl">
                    <span className="flex items-center gap-1 font-bold text-amber-700">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
                      {driver.rating}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="font-semibold text-slate-700">{driver.valparaiTrips}</span>
                  </div>
                </div>

                {/* Experience & Languages */}
                <div className="mt-4 space-y-2 text-xs border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="text-slate-400">Experience:</span>
                    <span className="font-bold text-slate-800">{driver.experience.split(' ')[0]}</span>
                  </div>

                  <div className="flex items-start justify-between text-slate-600">
                    <span className="text-slate-400">Languages:</span>
                    <span className="font-semibold text-slate-800 text-right">
                      {driver.languages.join(', ')}
                    </span>
                  </div>

                  <div className="bg-brand-50/70 p-2.5 rounded-xl border border-brand-100/80 text-[11px] text-brand-900 mt-2 leading-snug">
                    <span className="font-bold block text-brand-700">Specialty:</span>
                    {driver.specialty}
                  </div>
                </div>

                {/* Quote */}
                <p className="text-[11px] text-slate-500 italic mt-3 leading-relaxed border-t border-slate-100 pt-2.5">
                  "{driver.quote}"
                </p>
              </div>

              {/* Action */}
              <div className="mt-4 pt-3 border-t border-slate-100">
                <button
                  onClick={() => onOpenBookingModal({
                    serviceType: `Driver Requested Booking (${driver.name})`,
                    specialNote: `Preferred Driver: ${driver.name}`
                  })}
                  className="btn-shine w-full py-2.5 bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                >
                  <Car className="w-3.5 h-3.5 text-brand-400" />
                  <span>Request {driver.name.split(' ')[0]}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
