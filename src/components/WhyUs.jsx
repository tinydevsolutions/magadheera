import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Mountain, 
  Clock, 
  DollarSign, 
  HeartHandshake, 
  Car,
  Headphones
} from 'lucide-react';
import { TRUST_STATS } from '../data/testimonialsData';

export default function WhyUs() {
  const features = [
    {
      icon: Mountain,
      title: "Valparai 40-Hairpin Specialists",
      desc: "Our drivers have 8+ to 15+ years of dedicated mountain badge experience. They handle steep gradients and hairpin turns with exceptional precision."
    },
    {
      icon: HeartHandshake,
      title: "Zero Motion Sickness Guarantee",
      desc: "Gentle acceleration, proper engine braking, and smooth steering to make the 40-hairpin climb comfortable for elderly family members and toddlers."
    },
    {
      icon: DollarSign,
      title: "100% Transparent Package Pricing",
      desc: "No hidden kilometer calculations, no surprise driver allowance demands, and zero extra charges for hill permits or parking."
    },
    {
      icon: ShieldCheck,
      title: "Forest Checkpost & Safari Guidance",
      desc: "We coordinate timely clearance at Aliyar and Sethumadai checkposts and guide you on the best hours for Topslip and Parambikulam safaris."
    },
    {
      icon: Car,
      title: "24/7 Backup Fleet Assurance",
      desc: "In the unlikely event of any mechanical breakdown on the ghats, our local Pollachi dispatch team provides immediate replacement cabs."
    },
    {
      icon: Headphones,
      title: "24/7 Dedicated Trip Coordinator",
      desc: "Direct contact with our local office in Pollachi from your pickup until final airport/resort drop-off."
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <Award className="w-3.5 h-3.5 text-brand-600" />
            The Magadheera Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Why Travelers Choose Magadheera in Pollachi
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            We are not an impersonal software aggregator. We are local Pollachi mountain travel experts committed to your family's safety and comfort.
          </p>
        </div>

        {/* 6 Core Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/70 hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-brand-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-md shadow-brand-500/20 group-hover:scale-110 transition-transform mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-950 group-hover:text-brand-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/60 flex items-center gap-1 text-[11px] font-bold text-brand-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Numbers Strip */}
        <div className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl border border-brand-800">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {TRUST_STATS.map((stat, idx) => (
              <div key={idx} className="pt-4 sm:pt-0">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-200 to-sky-300 block">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-300 font-medium mt-1 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
