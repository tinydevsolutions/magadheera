import React from 'react';
import ContactSection from '../components/ContactSection';
import TravelTipsFAQ from '../components/TravelTipsFAQ';
import { MapPin, Phone, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { DISPLAY_PHONE, OFFICE_ADDRESS, getDirectCallLink, getWhatsAppLink } from '../utils/whatsapp';

export default function ContactPage() {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 text-white py-14 sm:py-20 border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <MapPin className="w-3.5 h-3.5 text-brand-400" />
            Direct Taxi Stand Office
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Contact & Office Location
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Located near Pollachi New Bus Stand. Call us 24/7 for instant cab dispatch, airport pickups, or customized Valparai holiday quotes.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              24/7 Cab Booking & Dispatch
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              Helpline: {DISPLAY_PHONE}
            </span>
          </div>
        </div>
      </section>

      {/* Main Contact Section with Form */}
      <ContactSection />

      {/* FAQs */}
      <TravelTipsFAQ />
    </div>
  );
}
