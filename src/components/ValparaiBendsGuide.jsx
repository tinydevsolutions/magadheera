import React, { useState } from 'react';
import { 
  Mountain, 
  MapPin, 
  Camera, 
  Info, 
  ShieldCheck, 
  CheckCircle, 
  Sparkles,
  Compass,
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';
import { VALPARAI_HAIRPIN_BENDS, HILL_DRIVING_RULES } from '../data/hairpinBendsData';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function ValparaiBendsGuide({ onOpenBookingModal }) {
  const [activeBendIdx, setActiveBendIdx] = useState(0);
  const currentBend = VALPARAI_HAIRPIN_BENDS[activeBendIdx];

  return (
    <section id="hairpin-guide" className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 via-navy-950 to-brand-950 text-white relative overflow-hidden">
      {/* Glow decorative effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <Mountain className="w-3.5 h-3.5 text-brand-400" />
            The Legendary 40 Hairpins Route
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Ascend the 40 Hairpin Bends to Valparai
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Climbing from 950 ft at Aliyar foothills to 3,500+ ft in the clouds. Explore the critical photo-stops, wildlife observation points, and tea estates along the winding ghat road.
          </p>
        </div>

        {/* Interactive Stepper and Feature Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Hairpin Selector Pills (5 cols) */}
          <div className="lg:col-span-5 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-400 mb-3 flex items-center gap-2">
              <Compass className="w-4 h-4" />
              <span>Select Key Hairpin Stops:</span>
            </h3>

            <div className="space-y-2 max-h-[460px] overflow-y-auto pr-2 scrollbar-thin">
              {VALPARAI_HAIRPIN_BENDS.map((bend, idx) => {
                const isActive = idx === activeBendIdx;
                return (
                  <button
                    key={bend.bendNumber}
                    onClick={() => setActiveBendIdx(idx)}
                    className={`w-full p-3.5 rounded-2xl text-left transition-all flex items-center justify-between border ${
                      isActive
                        ? 'bg-brand-600/90 text-white border-brand-400 shadow-lg shadow-brand-500/30 scale-[1.02]'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 ${
                        isActive ? 'bg-white text-brand-700' : 'bg-white/10 text-brand-300'
                      }`}>
                        #{bend.bendNumber}
                      </span>
                      <div>
                        <div className="font-bold text-xs sm:text-sm text-white">{bend.name}</div>
                        <div className="text-[11px] text-slate-300 flex items-center gap-2 mt-0.5">
                          <span className="flex items-center gap-0.5">
                            <TrendingUp className="w-3 h-3 text-brand-400" />
                            {bend.altitude}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                      isActive ? 'bg-black/20 text-white' : 'bg-brand-500/10 text-brand-300'
                    }`}>
                      {bend.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Hairpin Spotlight Card (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              key={currentBend.bendNumber}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Background gradient badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-brand-500 text-white font-extrabold text-xs uppercase tracking-wider">
                    Hairpin Curve #{currentBend.bendNumber} of 40
                  </span>
                  <span className="text-xs text-brand-300 font-semibold">
                    Altitude: {currentBend.altitude}
                  </span>
                </div>
                <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-2.5 py-1 rounded-full">
                  {currentBend.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                {currentBend.name}
              </h3>

              <div className="bg-navy-900/80 rounded-2xl p-4 border border-white/10 mb-4 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-brand-400" />
                  What You Will Experience Here
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {currentBend.highlight}
                </p>
              </div>

              {/* Local Driver Insider Tip */}
              <div className="bg-brand-950/70 border border-brand-500/30 rounded-2xl p-4 mb-6 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-brand-500/20 text-brand-300 shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-brand-300 uppercase tracking-wide">
                    Magadheera Local Driver Tip
                  </h5>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {currentBend.tip}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => onOpenBookingModal({
                    serviceType: "Valparai 40-Hairpins Tour",
                    destination: `Valparai 40 Hairpins (Stop at #${currentBend.bendNumber} ${currentBend.name})`
                  })}
                  className="w-full sm:w-auto flex-1 py-3 px-6 bg-gradient-to-r from-brand-500 to-sky-500 hover:from-brand-600 hover:to-sky-600 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-500/30 transition-all"
                >
                  <span>Book Valparai Cab with Mountain Driver</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </div>

        </div>

        {/* Mountain Driving Mastery Pillars */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Why 40 Hairpin Bends Require a Magadheera Certified Driver
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Mountain driving isn't just about turning the wheel — it's about passenger comfort, safety, and vehicle health.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HILL_DRIVING_RULES.map((rule, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                <div className="flex items-center gap-2 text-brand-400 font-bold text-sm mb-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{rule.title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
