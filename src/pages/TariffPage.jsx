import React from 'react';
import TariffSheet from '../components/TariffSheet';
import FleetShowcase from '../components/FleetShowcase';
import CabComparison from '../components/CabComparison';
import FareCalculator from '../components/FareCalculator';
import { FileText, ShieldCheck, Car, CheckCircle2 } from 'lucide-react';

export default function TariffPage({ onOpenBookingModal, onOpenTripVoucher }) {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 text-white py-14 sm:py-20 border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <FileText className="w-3.5 h-3.5 text-brand-400" />
            Transparent Commercial Rates
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Cab Tariff & Vehicle Fleet Rate Card
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Official taxi stand per-kilometer and fixed day tour rates in Pollachi, Valparai, and Topslip. No hidden fees or sudden fuel adjustments.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              TN Commercial Tourist Permit Cabs
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Speed-Governed & Hill-Inspected Fleet
            </span>
          </div>
        </div>
      </section>

      {/* 1. Official Tariff Rate Card */}
      <TariffSheet onOpenBookingModal={onOpenBookingModal} />

      {/* 2. Spotless Fleet Showcase */}
      <FleetShowcase onOpenBookingModal={onOpenBookingModal} />

      {/* 3. Side-by-Side Cab Comparison Tool */}
      <CabComparison onOpenBookingModal={onOpenBookingModal} />

      {/* 4. Live Fare Calculator & Printable Estimate Slip */}
      <FareCalculator 
        onOpenBookingModal={onOpenBookingModal} 
        onOpenTripVoucher={onOpenTripVoucher} 
      />
    </div>
  );
}
