import React from 'react';
import DriverProfiles from '../components/DriverProfiles';
import KonguHeritageSection from '../components/KonguHeritageSection';
import GallerySection from '../components/GallerySection';
import PolaroidMemories from '../components/PolaroidMemories';
import WhyUs from '../components/WhyUs';
import Testimonials from '../components/Testimonials';
import { ShieldCheck, Award, Heart, Star } from 'lucide-react';

export default function AboutDriversPage({ onOpenBookingModal }) {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 text-white py-14 sm:py-20 border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <Award className="w-3.5 h-3.5 text-brand-400" />
            12+ Years of Local Trust in Pollachi
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Meet Our Mountain Drivers & Story
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Get to know the passionate local mountain drivers behind every smooth climb across the 40 hairpin curves and Anamalai forests.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              100% Hill-Badge Licensed Drivers
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              4.9/5 Rating across 1,800+ Family Trips
            </span>
          </div>
        </div>
      </section>

      {/* 1. Driver Profiles Showcase */}
      <DriverProfiles onOpenBookingModal={onOpenBookingModal} />

      {/* 2. Kongu Soil Heritage & Hospitality */}
      <KonguHeritageSection onOpenBookingModal={onOpenBookingModal} />

      {/* 3. Photo Gallery with Lightbox */}
      <GallerySection onOpenBookingModal={onOpenBookingModal} />

      {/* 3. Traveler Polaroid Memories */}
      <PolaroidMemories />

      {/* 4. Why Us Trust Metrics */}
      <WhyUs />

      {/* 5. Customer Testimonials */}
      <Testimonials />
    </div>
  );
}
