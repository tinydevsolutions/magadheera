import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Car, 
  Users, 
  Briefcase, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp,
  Layers
} from 'lucide-react';
import { FLEET_DATA } from '../data/fleetData';

export default function CabComparison({ onOpenBookingModal }) {
  const [activeTab, setActiveTab] = useState('all');

  const comparisonSpecs = [
    {
      label: "Passenger Capacity",
      dzire: "4 Adults + 1 Driver",
      ertiga: "6 Adults + 1 Driver",
      crysta: "7 Adults (Captain Seats)",
      tempo: "12-14 Adults + 1 Driver"
    },
    {
      label: "Hairpin Bend Stability Score",
      dzire: "★★★★☆ (Nimble & Quick)",
      ertiga: "★★★★☆ (Smooth Family Ride)",
      crysta: "★★★★★ (Ultimate No-Nausea King)",
      tempo: "★★★★☆ (High Panoramic View)"
    },
    {
      label: "Luggage Boot Space",
      dzire: "2 Large + 2 Small Bags",
      ertiga: "3 Large + 3 Small Bags",
      crysta: "4 Large + 4 Small + Top Rack",
      tempo: "Massive Dedicated Rear Box"
    },
    {
      label: "Air Conditioning Setup",
      dzire: "Front & Rear Vents",
      ertiga: "Roof Mounted Dual AC Blowers",
      crysta: "Tri-Zone Auto Climate Control",
      tempo: "Individual AC Louvers per seat"
    },
    {
      label: "Per Kilometer Rate",
      dzire: "₹13 / km",
      ertiga: "₹16 / km",
      crysta: "₹20 / km",
      tempo: "₹24 / km"
    },
    {
      label: "Valparai 1-Day Fixed Package",
      dzire: "₹3,800 All-Inclusive",
      ertiga: "₹5,200 All-Inclusive",
      crysta: "₹6,500 All-Inclusive",
      tempo: "₹8,500 All-Inclusive"
    },
    {
      label: "Best Suited For",
      dzire: "Couples & Solo Explorers",
      ertiga: "Families with Kids & Elders",
      crysta: "Long Holiday Tours & Luxury",
      tempo: "Reunions & Corporate Teams"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <Layers className="w-3.5 h-3.5 text-brand-600" />
            Clear Vehicle Comparison
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Compare Our Cabs Side-by-Side
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Not sure which cab fits your family? Compare luggage capacity, suspension comfort on 40 hairpin curves, and transparent rates.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-slate-50 rounded-3xl p-4 sm:p-8 border border-slate-200 shadow-xl overflow-x-auto">
          <table className="w-full text-left min-w-[720px]">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-1/4">
                  Feature / Specification
                </th>
                <th className="py-4 px-4 text-center">
                  <span className="font-extrabold text-sm text-navy-950 block">Maruti Dzire</span>
                  <span className="text-[10px] text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded">Sedan</span>
                </th>
                <th className="py-4 px-4 text-center">
                  <span className="font-extrabold text-sm text-navy-950 block">Maruti Ertiga</span>
                  <span className="text-[10px] text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded">Compact SUV</span>
                </th>
                <th className="py-4 px-4 text-center bg-brand-100/60 rounded-t-2xl border-x border-brand-200">
                  <span className="font-extrabold text-sm text-brand-900 block">Toyota Innova Crysta</span>
                  <span className="text-[10px] text-white font-bold bg-brand-600 px-2 py-0.5 rounded shadow-sm">👑 Hills King</span>
                </th>
                <th className="py-4 px-4 text-center">
                  <span className="font-extrabold text-sm text-navy-950 block">Tempo Traveller</span>
                  <span className="text-[10px] text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded">14-Seater</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {comparisonSpecs.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-700">
                    {row.label}
                  </td>
                  <td className="py-3.5 px-4 text-center text-slate-600">
                    {row.dzire}
                  </td>
                  <td className="py-3.5 px-4 text-center text-slate-600">
                    {row.ertiga}
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-brand-900 bg-brand-50/50 border-x border-brand-200">
                    {row.crysta}
                  </td>
                  <td className="py-3.5 px-4 text-center text-slate-600">
                    {row.tempo}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-200">
                <td className="py-4 px-4 font-bold text-slate-400 text-xs uppercase">Action</td>
                <td className="py-4 px-4 text-center">
                  <button
                    onClick={() => onOpenBookingModal({ serviceType: "Cab Booking", vehicle: "Maruti Dzire" })}
                    className="w-full py-2 bg-slate-900 hover:bg-brand-600 text-white font-bold text-[11px] rounded-lg transition-colors"
                  >
                    Select Dzire
                  </button>
                </td>
                <td className="py-4 px-4 text-center">
                  <button
                    onClick={() => onOpenBookingModal({ serviceType: "Cab Booking", vehicle: "Maruti Ertiga" })}
                    className="w-full py-2 bg-slate-900 hover:bg-brand-600 text-white font-bold text-[11px] rounded-lg transition-colors"
                  >
                    Select Ertiga
                  </button>
                </td>
                <td className="py-4 px-4 text-center bg-brand-50/50 rounded-b-2xl border-x border-b border-brand-200">
                  <button
                    onClick={() => onOpenBookingModal({ serviceType: "Cab Booking", vehicle: "Toyota Innova Crysta" })}
                    className="btn-shine w-full py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-[11px] rounded-lg shadow-md shadow-brand-500/30 transition-all"
                  >
                    Select Innova
                  </button>
                </td>
                <td className="py-4 px-4 text-center">
                  <button
                    onClick={() => onOpenBookingModal({ serviceType: "Cab Booking", vehicle: "Tempo Traveller" })}
                    className="w-full py-2 bg-slate-900 hover:bg-brand-600 text-white font-bold text-[11px] rounded-lg transition-colors"
                  >
                    Select Tempo
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

      </div>
    </section>
  );
}
