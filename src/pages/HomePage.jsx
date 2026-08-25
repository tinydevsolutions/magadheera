import React from 'react';
import Hero from '../components/Hero';
import KonguHeritageSection from '../components/KonguHeritageSection';
import SpecialOffers from '../components/SpecialOffers';
import FareCalculator from '../components/FareCalculator';
import WhyUs from '../components/WhyUs';
import PolaroidMemories from '../components/PolaroidMemories';
import Testimonials from '../components/Testimonials';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck, FileText, Phone, Car, Sparkles } from 'lucide-react';
import { DISPLAY_PHONE, getDirectCallLink } from '../utils/whatsapp';

export default function HomePage({ 
  onOpenBookingModal, 
  onOpenVideoModal, 
  onOpenTripVoucher 
}) {
  return (
    <div>
      {/* Hero Section */}
      <Hero 
        onOpenBookingModal={onOpenBookingModal} 
        onOpenVideoModal={onOpenVideoModal} 
      />

      {/* Kongu Heritage, Cuisine & Hospitality Section */}
      <KonguHeritageSection onOpenBookingModal={onOpenBookingModal} />

      {/* Featured Escapes & Popular Destinations */}
      <SpecialOffers onOpenBookingModal={onOpenBookingModal} />

      {/* Quick Tariff & Route Quick Links Strip */}
      <section className="py-10 bg-brand-900 text-white border-y border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase font-bold text-amber-300 tracking-wider block">
                கொங்கு டாக்ஸி ஸ்டாண்ட் • Official Commercial Taxi Stand
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                Looking for Fixed Rates or Route Kilometer Info?
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/tariff"
                className="py-3 px-5 bg-white text-navy-950 hover:bg-amber-50 font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-2 transition-all"
              >
                <FileText className="w-4 h-4 text-brand-600" />
                <span>View Tariff Card</span>
              </Link>

              <Link
                to="/routes"
                className="py-3 px-5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-2 transition-all"
              >
                <Compass className="w-4 h-4" />
                <span>Route & Distance Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Interactive Fare Calculator */}
      <FareCalculator 
        onOpenBookingModal={onOpenBookingModal} 
        onOpenTripVoucher={onOpenTripVoucher} 
      />

      {/* Trust Pillars */}
      <WhyUs />

      {/* Traveler Polaroid Memories Wall */}
      <PolaroidMemories />

      {/* Verified Reviews */}
      <Testimonials />

      {/* Bottom Booking Action Banner */}
      <section className="py-16 bg-navy-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 font-bold text-xs border border-amber-400/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            கொங்கு நாட்டின் அன்பான சேவை
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Explore Valparai, Topslip & Kongu Village Groves?
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Book directly with Pollachi's most trusted mountain drivers. 100% fixed fares, spotless air-conditioned fleet, and 24/7 helpline support.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenBookingModal({ serviceType: "Direct Cab Booking" })}
              className="btn-shine py-3.5 px-7 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand-500/30 transition-all cursor-pointer"
            >
              <span>Book Your Cab Now</span>
            </button>

            <Link
              to="/packages"
              className="py-3.5 px-7 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-xl border border-white/20 transition-all flex items-center gap-2"
            >
              <span>Explore All Tour Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
