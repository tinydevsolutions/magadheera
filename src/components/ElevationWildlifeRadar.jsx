import React, { useState } from 'react';
import { 
  TrendingUp, 
  Mountain, 
  Compass, 
  Sparkles, 
  Eye, 
  Camera, 
  Thermometer, 
  MapPin,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ElevationWildlifeRadar() {
  const [selectedPoint, setSelectedPoint] = useState(1);

  const elevationPoints = [
    {
      id: 0,
      name: "Aliyar Dam Foothills",
      altitude: "950 ft (290 m)",
      temp: "28°C • Warm & Breezy",
      habitat: "Dry Deciduous Forest & Coconut Groves",
      wildlife: "Spotted Deer, Peafowl, Bonnet Macaques",
      spottingOdds: 90,
      desc: "The base entrance to the ghats with lush gardens and canal views."
    },
    {
      id: 1,
      name: "Hairpin #4 (Loam's Viewpoint)",
      altitude: "2,230 ft (680 m)",
      temp: "24°C • Pleasant Mountain Breeze",
      habitat: "Rocky Escarpments & Bamboo Thickets",
      wildlife: "Nilgiri Langurs, Raptors, Sunbirds",
      spottingOdds: 85,
      desc: "Spectacular vantage point overlooking Aliyar reservoir shining below."
    },
    {
      id: 2,
      name: "Hairpin #9 (Nilgiri Tahr Cliff)",
      altitude: "2,780 ft (850 m)",
      temp: "21°C • Noticeable Cooling",
      habitat: "Steep Granite Precipices",
      wildlife: "Endangered Nilgiri Tahr (State Animal)",
      spottingOdds: 95,
      desc: "Herds of Nilgiri Tahr frequently graze along the parapet wall cliffs."
    },
    {
      id: 3,
      name: "Hairpin #27 (Attakatti Tea Post)",
      altitude: "3,670 ft (1,120 m)",
      temp: "18°C • Mountain Mist Zone",
      habitat: "Subtropical Evergreen Rainforest",
      wildlife: "Malabar Giant Squirrel, Emerald Doves",
      spottingOdds: 88,
      desc: "Historic British tea post with fragrant hill tea and thick cool mist."
    },
    {
      id: 4,
      name: "Hairpin #38 (Great Hornbill Corridor)",
      altitude: "4,000 ft (1,220 m)",
      temp: "16°C • Chilly Mist",
      habitat: "Dense Canopy Rainforest",
      wildlife: "Great Indian Hornbill, Barking Deer",
      spottingOdds: 82,
      desc: "Towering rainforest canopy where giant hornbills nest and fly across valleys."
    },
    {
      id: 5,
      name: "Valparai Plateau Summit (Puduthotam)",
      altitude: "3,500 - 4,500 ft (1,370 m)",
      temp: "15°C - 17°C • Refreshing Chill",
      habitat: "Rolling Tea Plateaus & Shola Forests",
      wildlife: "Lion-tailed Macaques, Indian Gaurs (Bison)",
      spottingOdds: 92,
      desc: "The pristine tea kingdom surrounded by mist, waterfalls, and shola reserves."
    }
  ];

  const current = elevationPoints[selectedPoint];

  return (
    <section className="py-16 sm:py-24 bg-navy-950 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-400/30 mb-3">
            <TrendingUp className="w-3.5 h-3.5 text-brand-400" />
            Climb & Wildlife Radar
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Valparai Elevation & Wildlife Spotting Probability
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Watch the temperature drop and wildlife habitats shift as Magadheera Cabs ascends from 950 ft to over 3,500 ft.
          </p>
        </div>

        {/* Interactive Stepper Curve Bar */}
        <div className="mb-10 bg-white/5 backdrop-blur-md rounded-3xl p-4 sm:p-6 border border-white/10 overflow-x-auto scrollbar-none">
          <div className="flex items-center justify-between gap-3 min-w-[700px]">
            {elevationPoints.map((pt, idx) => {
              const isSelected = idx === selectedPoint;
              return (
                <button
                  key={pt.id}
                  onClick={() => setSelectedPoint(idx)}
                  className={`flex-1 py-3 px-3 rounded-2xl border text-center transition-all ${
                    isSelected
                      ? 'bg-brand-600 border-brand-400 text-white shadow-xl shadow-brand-500/30 scale-105 ring-2 ring-brand-300'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold text-brand-200 block">
                    Step {idx + 1}
                  </span>
                  <span className="text-xs font-extrabold block truncate mt-0.5">
                    {pt.name.split('(')[0]}
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium block mt-1">
                    {pt.altitude.split('(')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Elevation Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Altitude & Habitat Specs (6 cols) */}
          <div className="lg:col-span-6 bg-gradient-to-br from-brand-900/60 to-navy-900/90 rounded-3xl p-6 sm:p-8 border border-white/15 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-300 bg-brand-500/20 px-3 py-1 rounded-full border border-brand-400/30">
                Altitude Station #{selectedPoint + 1}
              </span>
              <span className="text-xs text-amber-300 font-bold flex items-center gap-1 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                <Thermometer className="w-3.5 h-3.5" />
                {current.temp.split('•')[0]}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {current.name}
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {current.desc}
            </p>

            <div className="grid grid-cols-2 gap-3 py-2 border-y border-white/10 text-xs">
              <div className="bg-white/5 p-3 rounded-2xl">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Altitude</span>
                <span className="text-sm font-bold text-white mt-0.5 block">{current.altitude}</span>
              </div>
              <div className="bg-white/5 p-3 rounded-2xl">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Forest Habitat</span>
                <span className="text-sm font-bold text-brand-200 mt-0.5 block truncate">{current.habitat.split('&')[0]}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Regular Wildlife Sightings
              </span>
              <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-950/60 p-3 rounded-2xl border border-emerald-500/30">
                <Eye className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-semibold">{current.wildlife}</span>
              </div>
            </div>
          </div>

          {/* Right: Wildlife Spotting Odds Radar (6 cols) */}
          <div className="lg:col-span-6 bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/15 space-y-6">
            <div>
              <span className="text-[11px] font-bold text-brand-300 uppercase tracking-wider block mb-1">
                Anamalai Wildlife Observation Radar
              </span>
              <h4 className="text-xl font-bold text-white">
                Spotting Probability at this Altitude
              </h4>
            </div>

            {/* Probability Progress Bars */}
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-bold text-slate-200 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <span>🐐 Nilgiri Tahr (Wild Mountain Goat)</span>
                  </span>
                  <span className="text-brand-300">{selectedPoint === 2 ? '95% (Peak at 9th Curve)' : selectedPoint > 1 ? '70%' : '20%'}</span>
                </div>
                <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${selectedPoint === 2 ? 95 : selectedPoint > 1 ? 70 : 20}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-200 mb-1.5">
                  <span>🦚 Great Indian Hornbill</span>
                  <span className="text-brand-300">{selectedPoint >= 4 ? '88% (Canopy Flight Zone)' : selectedPoint >= 3 ? '65%' : '15%'}</span>
                </div>
                <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${selectedPoint >= 4 ? 88 : selectedPoint >= 3 ? 65 : 15}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-200 mb-1.5">
                  <span>🐒 Lion-tailed Macaques & Nilgiri Langurs</span>
                  <span className="text-brand-300">{selectedPoint >= 3 ? '92%' : '45%'}</span>
                </div>
                <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-sky-400 rounded-full transition-all duration-500"
                    style={{ width: `${selectedPoint >= 3 ? 92 : 45}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-200 mb-1.5">
                  <span>🐘 Wild Indian Elephants & Gaurs (Bison)</span>
                  <span className="text-brand-300">{selectedPoint >= 4 ? '78% (Malakkappara & Tea Borders)' : '35%'}</span>
                </div>
                <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${selectedPoint >= 4 ? 78 : 35}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Magadheera drivers know the exact safe roadside observation pull-outs.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
