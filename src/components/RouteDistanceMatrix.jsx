import React, { useState } from 'react';
import { MapPin, Navigation, Clock, ShieldCheck, ArrowRight, Car, Fuel } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function RouteDistanceMatrix({ onOpenBookingModal }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const routes = [
    {
      from: "Pollachi Town / Station",
      to: "Valparai Plateau (Via 40 Bends)",
      distanceKm: "64 km",
      drivingTime: "2.5 Hours",
      roadType: "SH-78 Ghat Road (40 Hairpin Curves)",
      checkpost: "Aliyar Checkpost (06:00 AM - 06:00 PM)",
      bestTime: "Early Morning (06:30 AM - 07:30 AM)",
      sedanFare: "₹3,800",
      innovaFare: "₹6,500"
    },
    {
      from: "Pollachi Town / Station",
      to: "Topslip (Anamalai Tiger Reserve)",
      distanceKm: "37 km",
      drivingTime: "1.0 Hour",
      roadType: "State Highway + Forest Hill Road",
      checkpost: "Sethumadai Gate (07:00 AM - 04:00 PM)",
      bestTime: "07:00 AM for Morning Elephant Camp",
      sedanFare: "₹3,400",
      innovaFare: "₹5,800"
    },
    {
      from: "Pollachi Town / Station",
      to: "Parambikulam Tiger Reserve",
      distanceKm: "48 km",
      drivingTime: "1.5 Hours",
      roadType: "Interstate Forest Corridor (TN-Kerala)",
      checkpost: "Topslip Interstate Post (07:00 AM - 03:00 PM)",
      bestTime: "07:30 AM for Bamboo Rafting Safari",
      sedanFare: "₹3,900",
      innovaFare: "₹6,400"
    },
    {
      from: "Pollachi Town / Station",
      to: "Aliyar Dam & Monkey Falls",
      distanceKm: "24 km",
      drivingTime: "35 Mins",
      roadType: "Smooth 2-Lane Highway (SH-78)",
      checkpost: "No checkpost for Dam; Monkey falls on checkpost entry",
      bestTime: "Anytime 09:00 AM - 05:00 PM",
      sedanFare: "₹2,200",
      innovaFare: "₹3,500"
    },
    {
      from: "Pollachi Town / Station",
      to: "Thirumoorthy Hills & Temple",
      distanceKm: "32 km",
      drivingTime: "50 Mins",
      roadType: "Rural State Highway (Via Udumalpet Road)",
      checkpost: "Open 24 hrs (Temple open 06:00 AM - 06:00 PM)",
      bestTime: "08:00 AM for Panchalingam Waterfall Bath",
      sedanFare: "₹2,600",
      innovaFare: "₹4,200"
    },
    {
      from: "Coimbatore Airport (CJB)",
      to: "Pollachi Town Direct",
      distanceKm: "45 km",
      drivingTime: "1 Hour",
      roadType: "4-Lane NH 83 / Pollachi Highway",
      checkpost: "Open 24/7 (Highway Toll at Kinathukadavu)",
      bestTime: "Available 24x7 Flight Tracking",
      sedanFare: "₹1,499",
      innovaFare: "₹2,499"
    },
    {
      from: "Coimbatore Airport (CJB)",
      to: "Valparai Hills Resort Direct",
      distanceKm: "115 km",
      drivingTime: "3.5 Hours",
      roadType: "Highway + 40 Hairpin Ghats",
      checkpost: "Aliyar Post Closes at 06:00 PM",
      bestTime: "Arrival before 02:30 PM recommended",
      sedanFare: "₹3,600",
      innovaFare: "₹6,200"
    },
    {
      from: "Valparai Town",
      to: "Athirappilly Waterfalls (Kerala)",
      distanceKm: "78 km",
      drivingTime: "2.5 Hours",
      roadType: "Dense Rainforest Corridor (Malakkappara)",
      checkpost: "Malakkappara Kerala Gate (06:00 AM - 05:00 PM)",
      bestTime: "08:00 AM - 10:00 AM (Elephant spotting odds)",
      sedanFare: "₹4,400",
      innovaFare: "₹7,200"
    }
  ];

  return (
    <section id="routes-matrix" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-brand-700 mb-1">
              Pollachi Local Travel Matrix
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Route Distance, Driving Hours & Checkpost Rules
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl">
              Authentic distance guide and road conditions across the Anamalai Hills region. Plan your departure timings accurately around forest checkpost gate closures.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => onOpenBookingModal({ serviceType: "Route Inquiry" })}
              className="py-3 px-5 bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
            >
              Book Point-to-Point Cab
            </button>
          </div>
        </div>

        {/* Route Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {routes.map((rt, idx) => (
            <div
              key={idx}
              className="bg-slate-50 hover:bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 hover:border-brand-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* From / To */}
                <div className="space-y-1 pb-3 border-b border-slate-200">
                  <span className="text-[11px] text-slate-400 font-medium block">
                    From: <strong className="text-slate-700">{rt.from}</strong>
                  </span>
                  <h3 className="font-extrabold text-sm text-navy-950 leading-snug">
                    {rt.to}
                  </h3>
                </div>

                {/* Distance & Time Pills */}
                <div className="grid grid-cols-2 gap-2 py-3 text-xs">
                  <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase">Distance</span>
                    <span className="font-extrabold text-navy-950">{rt.distanceKm}</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase">Drive Time</span>
                    <span className="font-extrabold text-brand-700">{rt.drivingTime}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1.5 text-[11px] text-slate-600 pt-1">
                  <div className="flex items-start gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
                    <span>{rt.roadType}</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-amber-900 bg-amber-50 p-1.5 rounded">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{rt.checkpost}</span>
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-3 mt-3 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Sedan / Innova</span>
                  <span className="text-xs font-black text-navy-950">
                    {rt.sedanFare} / {rt.innovaFare}
                  </span>
                </div>

                <button
                  onClick={() => onOpenBookingModal({
                    serviceType: "Route Booking",
                    destination: `${rt.from} to ${rt.to}`
                  })}
                  className="py-1.5 px-3 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-[11px] rounded-lg border border-brand-200 transition-colors"
                >
                  Book Route
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
