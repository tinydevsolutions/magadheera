import React, { useState } from 'react';
import { 
  Car, 
  Users, 
  Briefcase, 
  Wind, 
  Check, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck,
  MessageCircle,
  Phone
} from 'lucide-react';
import { FLEET_DATA } from '../data/fleetData';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function FleetShowcase({ onOpenBookingModal }) {
  return (
    <section id="fleet" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <Car className="w-3.5 h-3.5 text-brand-600" />
            Spotless & Hill-Ready Vehicles
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Our Premium Cab & Minibus Fleet
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            From budget sedans for couples to luxury Toyota Innovas and Force Urbania coaches for large groups. All vehicles are sanitized, speed-governed, and fitted with mountain cooling.
          </p>
        </div>

        {/* Fleet Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FLEET_DATA.map((car) => {
            return (
              <div
                key={car.id}
                className="card-hover-lift bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Badge with Zoom wrapper */}
                  <div className="img-zoom-wrapper relative h-52 bg-slate-100 overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent"></div>

                    <span className="absolute top-4 left-4 bg-brand-600 text-white font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow">
                      {car.badge}
                    </span>

                    <span className="absolute top-4 right-4 bg-white/95 text-navy-950 font-bold text-xs px-2.5 py-1 rounded-full shadow">
                      ₹{car.ratePerKm} / km
                    </span>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[11px] text-brand-300 font-semibold block">{car.category}</span>
                      <h3 className="text-base sm:text-lg font-bold truncate group-hover:text-brand-200 transition-colors">{car.name}</h3>
                    </div>
                  </div>

                  {/* Specs Matrix */}
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-3 gap-2 py-2 bg-slate-50 rounded-2xl p-2.5 text-center text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Seats</span>
                        <span className="font-bold text-slate-800">{car.seating.split(' ')[0]}</span>
                      </div>
                      <div className="border-x border-slate-200">
                        <span className="text-slate-400 block text-[10px]">Luggage</span>
                        <span className="font-bold text-slate-800">{car.luggage.split(' ')[0]} Bags</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">AC Type</span>
                        <span className="font-bold text-emerald-700">Dual AC</span>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="space-y-1.5 pt-1">
                      {car.features.slice(0, 3).map((f, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tariff Table Breakdown */}
                    <div className="pt-3 border-t border-slate-100 text-xs space-y-1.5">
                      <div className="flex justify-between text-slate-600">
                        <span>Valparai 1-Day Fixed:</span>
                        <span className="font-bold text-slate-900">₹{car.dayPackageValparai.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Topslip Safari Day:</span>
                        <span className="font-bold text-slate-900">₹{car.dayPackageTopslip.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Coimbatore Airport Drop:</span>
                        <span className="font-bold text-slate-900">₹{car.airportDropCoimbatore.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-5 pt-0">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onOpenBookingModal({
                        serviceType: "Vehicle Booking",
                        vehicle: car.name
                      })}
                      className="py-2.5 px-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors text-center"
                    >
                      Instant Quote
                    </button>

                    <a
                      href={getWhatsAppLink({
                        serviceType: "Direct Fleet Booking",
                        vehicle: car.name,
                        passengers: car.seating
                      })}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-shine py-2.5 px-3 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 rounded-xl transition-all shadow-md shadow-brand-600/20 flex items-center justify-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                      <span>Book Cab</span>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
