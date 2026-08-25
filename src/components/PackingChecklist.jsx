import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Compass,
  ArrowRight
} from 'lucide-react';

export default function PackingChecklist() {
  const initialItems = [
    { id: 1, text: "Reusable Steel Water Flask (Single-use plastic strictly banned in Anamalai)", checked: true },
    { id: 2, text: "Light Woolens / Jacket (Valparai mist drops to 14°C - 18°C in evenings)", checked: true },
    { id: 3, text: "Govt. Photo ID Proof (Aadhaar/DL needed for forest checkpost entry)", checked: true },
    { id: 4, text: "Emergency Cash (UPI network can be intermittent in deep Sholayar forests)", checked: false },
    { id: 5, text: "Comfortable Walking Shoes (For Nallamudi viewpoint & tea garden walks)", checked: true },
    { id: 6, text: "Binoculars & Camera (For hornbills, elephants & Nilgiri Tahrs)", checked: false },
    { id: 7, text: "Motion Sickness Candies / Lemon (Comfort during 40 hairpin ascent)", checked: false }
  ];

  const [items, setItems] = useState(initialItems);

  const toggleCheck = (id) => {
    setItems(items.map(it => it.id === id ? { ...it, checked: !it.checked } : it));
  };

  const completedCount = items.filter(it => it.checked).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-brand-950 via-navy-950 to-navy-900 text-white rounded-3xl p-6 sm:p-10 border border-brand-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Info & Progress (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30">
                <Compass className="w-3.5 h-3.5 text-brand-400" />
                Smart Traveler Checklist
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Anamalai & Valparai Trip Preparation Assistant
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Traveling to Pollachi, Valparai, or Topslip for the first time? Tick off these essential items to ensure a seamless, hassle-free hill holiday.
              </p>

              {/* Progress bar */}
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-300">Packing Readiness Score:</span>
                  <span className="text-brand-300">{progressPercent}% Ready ({completedCount}/{items.length})</span>
                </div>
                <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-400 to-emerald-400 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="text-[11px] text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>All Magadheera cabs carry filtered water refills & first-aid kits.</span>
              </div>
            </div>

            {/* Right: Interactive Checklist (7 cols) */}
            <div className="lg:col-span-7 bg-white/5 rounded-2xl p-4 sm:p-6 border border-white/10 space-y-2.5">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className={`w-full p-3 rounded-xl text-left text-xs transition-all flex items-start gap-3 border ${
                    item.checked
                      ? 'bg-brand-600/30 border-brand-400/80 text-white'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                    item.checked ? 'bg-brand-500 border-brand-400 text-white' : 'border-slate-400 bg-white/10'
                  }`}>
                    {item.checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </span>
                  <span className={`font-medium leading-relaxed ${item.checked ? 'line-through text-slate-300' : 'text-white'}`}>
                    {item.text}
                  </span>
                </button>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
