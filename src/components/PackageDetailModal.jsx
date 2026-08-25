import React from 'react';
import { 
  X, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MapPin, 
  Car, 
  Star, 
  ShieldCheck, 
  MessageCircle,
  Calendar,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function PackageDetailModal({ pkg, onClose, onOpenBookingModal }) {
  if (!pkg) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md backdrop-blur-sm transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Banner inside Modal */}
        <div className="relative h-64 sm:h-72 w-full bg-slate-900">
          <img
            src={pkg.coverImage}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent"></div>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-brand-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {pkg.badge}
              </span>
              <span className="text-xs text-brand-300 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {pkg.duration}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
              {pkg.title}
            </h2>
            <p className="text-xs text-slate-300 mt-1 line-clamp-1">
              {pkg.tagline}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Tariff Options Cards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Transparent All-Inclusive Vehicle Tariffs
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Sedan (4 Pax)</span>
                <span className="text-base font-extrabold text-navy-950 mt-0.5 block">
                  ₹{pkg.vehicleRates?.sedan?.toLocaleString('en-IN') || pkg.startingPrice}
                </span>
                <span className="text-[10px] text-slate-400">Dzire / Etios</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Ertiga (6 Pax)</span>
                <span className="text-base font-extrabold text-navy-950 mt-0.5 block">
                  ₹{pkg.vehicleRates?.ertiga?.toLocaleString('en-IN') || Math.round(pkg.startingPrice * 1.35)}
                </span>
                <span className="text-[10px] text-slate-400">Compact SUV</span>
              </div>

              <div className="bg-brand-50/70 border border-brand-200 p-3 rounded-2xl text-center ring-1 ring-brand-400">
                <span className="text-[10px] font-bold text-brand-700 uppercase block">Innova Crysta</span>
                <span className="text-base font-extrabold text-brand-900 mt-0.5 block">
                  ₹{pkg.vehicleRates?.crysta?.toLocaleString('en-IN') || Math.round(pkg.startingPrice * 1.65)}
                </span>
                <span className="text-[10px] text-brand-600 font-medium">Hills Master</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Tempo (14 Pax)</span>
                <span className="text-base font-extrabold text-navy-950 mt-0.5 block">
                  ₹{pkg.vehicleRates?.tempo?.toLocaleString('en-IN') || Math.round(pkg.startingPrice * 2.2)}
                </span>
                <span className="text-[10px] text-slate-400">Group Travel</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              * Rates include dedicated AC Cab, fuel, driver hill batta, parking, and forest checkpost gate pass.
            </p>
          </div>

          {/* Hour-by-Hour Timeline */}
          <div>
            <h4 className="text-sm font-extrabold text-navy-950 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-600" />
              Detailed Itinerary Schedule
            </h4>

            <div className="relative border-l-2 border-brand-200 ml-3.5 space-y-6">
              {pkg.detailedItinerary.map((step, idx) => (
                <div key={idx} className="relative pl-6">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-brand-600 border-2 border-white shadow-sm"></div>

                  <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-100 inline-block mb-1">
                    {step.time}
                  </span>
                  <h5 className="text-sm font-bold text-navy-950">
                    {step.title}
                  </h5>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-4 space-y-2">
              <h5 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Package Inclusions
              </h5>
              <ul className="space-y-1.5 text-xs text-emerald-900">
                {pkg.inclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-rose-50/60 border border-rose-200/80 rounded-2xl p-4 space-y-2">
              <h5 className="text-xs font-bold text-rose-950 uppercase tracking-wider flex items-center gap-1.5">
                <XCircle className="w-4 h-4 text-rose-600" />
                Package Exclusions
              </h5>
              <ul className="space-y-1.5 text-xs text-rose-900">
                {pkg.exclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-rose-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              <span className="font-semibold text-slate-800">Best Season:</span> {pkg.bestSeason}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={getWhatsAppLink({
                  serviceType: "Detailed Package Booking",
                  destination: pkg.title,
                  vehicle: "Innova Crysta / Ertiga / Dzire"
                })}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial py-3 px-6 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Book This Package on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

      </motion.div>
    </div>
  );
}
