import React from 'react';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Star, 
  Car, 
  CheckCircle2,
  TrendingUp,
  Tag
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function SpecialOffers({ onOpenBookingModal }) {
  const destinations = [
    {
      id: 'valparai-hills',
      title: 'Valparai 40-Hairpin Tea Hills',
      category: 'Hill Station Retreat',
      badge: '🔥 Top Visited',
      duration: '1 to 3 Days',
      price: '₹3,800',
      priceUnit: 'Day Tour (Sedan)',
      image: 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=800&q=80',
      tagline: 'Misty hairpin climbs, tea plantations, and cool mountain rivers.',
      features: ['40 Hairpin Bends', 'Sholayar Dam', 'Koolangal River']
    },
    {
      id: 'topslip-wildlife',
      title: 'Topslip & Anamalai Tiger Safari',
      category: 'Wildlife Sanctuary',
      badge: '🌿 Eco Tourism',
      duration: '1 Day',
      price: '₹3,400',
      priceUnit: 'Full Day Safari Trip',
      image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80',
      tagline: 'Deep forest safari drive with Kozhikamuthi Kumki Elephant interaction.',
      features: ['Forest Safari', 'Elephant Camp', 'Medicinal Park']
    },
    {
      id: 'athirappilly-falls',
      title: 'Athirappilly & Sholayar Falls',
      category: 'Waterfalls Circuit',
      badge: '🌊 Grand Vista',
      duration: '1 to 2 Days',
      price: '₹4,400',
      priceUnit: 'Forest Corridor Trip',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
      tagline: 'Cross-ghats rainforest route to South India’s most majestic waterfalls.',
      features: ['Athirappilly Falls', 'Vazhachal Rapids', 'Rainforest Drive']
    },
    {
      id: 'thirumoorthy-temple',
      title: 'Thirumoorthy & Masaniamman',
      category: 'Heritage & Nature',
      badge: '✨ Sacred Tour',
      duration: '1 Day',
      price: '₹3,200',
      priceUnit: 'Temple & Dam Circuit',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=800&q=80',
      tagline: 'Sacred Amanalingeswarar temple, Panchalingam medicinal falls & Aliyar dam.',
      features: ['Panchalingam Falls', 'Masaniamman Shrine', 'Aliyar Dam']
    },
    {
      id: 'pollachi-countryside',
      title: 'Pollachi Coconut Village Tour',
      category: 'Agri & Film Tourism',
      badge: '🌴 Local Heritage',
      duration: 'Half to 1 Day',
      price: '₹2,600',
      priceUnit: 'Village Day Experience',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      tagline: 'Scenic canal roads, coconut jaggery farms, and iconic cinema shooting spots.',
      features: ['Sethumadai Farms', 'Jaggery Making', 'Cinema Shooting Spots']
    },
    {
      id: 'airport-transfers',
      title: 'Coimbatore Airport (CJB) Drops',
      category: '24/7 Airport Cabs',
      badge: '⚡ Instant Dispatch',
      duration: 'Express Transfer',
      price: '₹1,499',
      priceUnit: 'One-Way Drop (Sedan)',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
      tagline: 'Flight tracking, luggage assistance, and direct door-to-door cab pickups.',
      features: ['Flight Tracking', 'Zero Cancellation Fee', 'Clean Sanitized Cab']
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
              <Tag className="w-3.5 h-3.5 text-brand-600" />
              Popular Destinations & Holiday Specials
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Featured Pollachi & Valparai Escapes
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
              Handpicked travel experiences crafted with authentic local insight, hills-certified drivers, and transparent fares.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => onOpenBookingModal({ serviceType: "Special Offers Custom Request" })}
              className="btn-shine inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-xl transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Request Custom Package Quote</span>
            </button>
          </div>
        </div>

        {/* 6 Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((item) => (
            <div
              key={item.id}
              className="card-hover-lift bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md group flex flex-col justify-between"
            >
              <div>
                {/* Image Box */}
                <div className="img-zoom-wrapper h-56 bg-slate-100 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent"></div>

                  {/* Top Badge */}
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-navy-950 font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md">
                    {item.badge}
                  </span>

                  {/* Duration Pill */}
                  <span className="absolute top-4 right-4 bg-navy-950/80 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20">
                    <Clock className="w-3 h-3 text-brand-300" />
                    <span>{item.duration}</span>
                  </span>

                  {/* Title & Category over image */}
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold text-brand-300 uppercase tracking-wider block">
                      {item.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug group-hover:text-brand-200 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3.5">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.tagline}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    {item.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with Price & Shiny CTA Button */}
              <div className="p-5 pt-0 border-t border-slate-100">
                <div className="flex items-baseline justify-between py-3">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Fixed Rate</span>
                    <span className="text-xl font-extrabold text-navy-950">
                      {item.price}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium text-right">
                    {item.priceUnit}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onOpenBookingModal({
                      serviceType: "Special Offer Inquired",
                      destination: item.title
                    })}
                    className="py-2.5 px-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors text-center"
                  >
                    Quick Details
                  </button>

                  <button
                    onClick={() => onOpenBookingModal({
                      serviceType: "Featured Escape Booking",
                      destination: item.title
                    })}
                    className="btn-shine py-2.5 px-3 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 rounded-xl transition-all shadow-md shadow-brand-500/25 flex items-center justify-center gap-1"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
