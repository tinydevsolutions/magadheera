import React, { useState } from 'react';
import { 
  Compass, 
  Clock, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  MapPin,
  Calendar,
  MessageCircle,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TOUR_PACKAGES, PACKAGE_CATEGORIES } from '../data/packagesData';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function TourPackages({ onSelectPackage, onOpenBookingModal }) {
  const [activeCategory, setActiveCategory] = useState("All Packages");

  const filteredPackages = activeCategory === "All Packages"
    ? TOUR_PACKAGES
    : TOUR_PACKAGES.filter(pkg => pkg.category === activeCategory);

  return (
    <section id="packages" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
              <Compass className="w-3.5 h-3.5 text-brand-600" />
              Handcrafted Pollachi & Valparai Holidays
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Curated Tour Packages
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
              From 1-day Valparai mist expeditions to 4-day rainforest trans-ghat circuits. All packages include private cabs, expert hill drivers, and permits.
            </p>
          </div>

          {/* Custom Planner CTA */}
          <div className="shrink-0">
            <button
              onClick={() => onOpenBookingModal({ serviceType: "Custom Package Planning" })}
              className="btn-shine inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-xl transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Customize Your Own Itinerary</span>
            </button>
          </div>
        </div>

        {/* Category Filters with smooth pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {PACKAGE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30 scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPackages.map((pkg) => (
              <motion.div
                key={pkg.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="card-hover-lift bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md group flex flex-col justify-between"
              >
                {/* Image & Badges with zoom wrapper */}
                <div className="img-zoom-wrapper relative h-60 overflow-hidden bg-slate-100">
                  <img
                    src={pkg.coverImage}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent"></div>
                  
                  {/* Badge Top Left */}
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-navy-950 font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md border border-white/50">
                    {pkg.badge}
                  </span>

                  {/* Rating Top Right */}
                  <span className="absolute top-4 right-4 bg-navy-950/80 backdrop-blur-md text-white font-bold text-xs px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>{pkg.rating}</span>
                    <span className="text-slate-300 text-[10px]">({pkg.reviewsCount})</span>
                  </span>

                  {/* Duration pill Bottom Left */}
                  <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-white text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5 text-brand-300" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider block mb-1">
                      {pkg.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-navy-950 leading-snug group-hover:text-brand-600 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                      {pkg.tagline}
                    </p>

                    {/* Key Highlights (First 3) */}
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      {pkg.highlights.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & Action Section */}
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <span className="text-[11px] text-slate-400 block font-medium">Starting from</span>
                        <span className="text-xl font-extrabold text-navy-950">
                          ₹{pkg.startingPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 text-right max-w-[140px] leading-tight">
                        {pkg.priceNote.split('•')[0]}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onSelectPackage(pkg)}
                        className="py-2.5 px-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-600" />
                        <span>Itinerary</span>
                      </button>

                      <a
                        href={getWhatsAppLink({
                          serviceType: "Package Booking",
                          destination: pkg.title,
                          vehicle: "Sedan / SUV / Innova"
                        })}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-shine py-2.5 px-3 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 rounded-xl transition-all shadow-md shadow-brand-600/20 hover:shadow-brand-600/40 flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white" />
                        <span>Book Now</span>
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
