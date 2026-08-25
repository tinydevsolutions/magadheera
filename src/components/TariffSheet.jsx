import React, { useState } from 'react';
import { 
  FileText, 
  Car, 
  Check, 
  AlertCircle, 
  Info, 
  Sparkles, 
  Download, 
  Printer, 
  MessageCircle,
  ShieldCheck,
  Fuel,
  Clock,
  ArrowRight
} from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function TariffSheet({ onOpenBookingModal }) {
  const [activeVehicleType, setActiveVehicleType] = useState('all');

  const tariffRows = [
    {
      vehicle: "Maruti Suzuki Dzire / Toyota Etios",
      type: "Sedan (AC 4+1)",
      perKm: "₹13.00",
      minKm: "250 km / day",
      driverBatta: "₹400 / day",
      valparaiDay: "₹3,800",
      topslipDay: "₹3,400",
      cjbAirport: "₹1,499",
      bestFor: "1-4 Passengers • Couples & Small Families",
      popular: false
    },
    {
      vehicle: "Maruti Suzuki Ertiga / XL6",
      type: "Compact SUV (AC 6+1)",
      perKm: "₹16.00",
      minKm: "250 km / day",
      driverBatta: "₹450 / day",
      valparaiDay: "₹5,200",
      topslipDay: "₹4,800",
      cjbAirport: "₹1,899",
      bestFor: "4-6 Passengers • Elders & Family with Luggage",
      popular: true
    },
    {
      vehicle: "Toyota Innova Crysta (Royal SUV)",
      type: "Premium SUV (AC 7+1)",
      perKm: "₹20.00",
      minKm: "250 km / day",
      driverBatta: "₹500 / day",
      valparaiDay: "₹6,500",
      topslipDay: "₹5,800",
      cjbAirport: "₹2,499",
      bestFor: "6-7 Passengers • Hill Tour Master (Zero Nausea)",
      popular: true
    },
    {
      vehicle: "Force Tempo Traveller (Pushback AC)",
      type: "Group Minibus (AC 12+1 / 14+1)",
      perKm: "₹24.00",
      minKm: "300 km / day",
      driverBatta: "₹600 / day",
      valparaiDay: "₹8,500",
      topslipDay: "₹7,800",
      cjbAirport: "₹3,999",
      bestFor: "8-14 Passengers • Family Reunions & College Outings",
      popular: false
    },
    {
      vehicle: "Force Urbania Luxury Coach",
      type: "VIP Mini Bus (AC 17+1)",
      perKm: "₹28.00",
      minKm: "300 km / day",
      driverBatta: "₹700 / day",
      valparaiDay: "₹11,000",
      topslipDay: "₹9,800",
      cjbAirport: "₹5,499",
      bestFor: "15-17 Passengers • Corporate & Wedding Transfers",
      popular: false
    }
  ];

  return (
    <section id="tariff-sheet" className="py-16 sm:py-24 bg-slate-100 relative text-slate-900 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Official Header */}
        <div className="bg-white rounded-t-3xl p-6 sm:p-8 border border-slate-300 shadow-sm border-b-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700 mb-1">
                <span>Magadheera Cabs & Travels • Pollachi</span>
                <span>•</span>
                <span>TN Tourism Registered</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                Official Cab Tariff & Rate Card (2026 - 2027)
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Standard Commercial Taxi Stand Rates in Pollachi & Anamalai Region. Zero Commission, No Middlemen.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                100% Fixed & Transparent Tariff
              </span>
            </div>
          </div>

          {/* Quick Tariff Notes Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-[11px] text-slate-600">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Min. Distance:</span>
              <span>250 km / Calendar Day</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Day Timing:</span>
              <span>06:00 AM to 10:00 PM</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Night Driving Batta:</span>
              <span>₹300 extra (After 10:00 PM)</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Tolls & Permits:</span>
              <span>Included in Fixed Day Packages</span>
            </div>
          </div>
        </div>

        {/* The Rate Card Table */}
        <div className="bg-white border-x border-slate-300 overflow-x-auto shadow-sm">
          <table className="w-full text-left min-w-[850px] border-collapse">
            <thead>
              <tr className="bg-navy-950 text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">Vehicle Model</th>
                <th className="py-3.5 px-4 font-bold text-center">Outstation Rate</th>
                <th className="py-3.5 px-4 font-bold text-center">Driver Batta</th>
                <th className="py-3.5 px-4 font-bold text-center bg-brand-900">Valparai Day Tour (Fixed)</th>
                <th className="py-3.5 px-4 font-bold text-center">Topslip Safari Day</th>
                <th className="py-3.5 px-4 font-bold text-center">Coimbatore Airport</th>
                <th className="py-3.5 px-4 font-bold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {tariffRows.map((row, idx) => (
                <tr 
                  key={idx} 
                  className={`hover:bg-brand-50/40 transition-colors ${row.popular ? 'bg-amber-50/20' : ''}`}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-navy-950 text-sm">{row.vehicle}</span>
                          {row.popular && (
                            <span className="bg-brand-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                              Popular
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-500 block">{row.type}</span>
                        <span className="text-[10px] text-brand-700 font-medium">{row.bestFor}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 text-center">
                    <span className="font-extrabold text-navy-950 text-sm">{row.perKm}</span>
                    <span className="text-[10px] text-slate-400 block">Min. {row.minKm}</span>
                  </td>

                  <td className="py-4 px-4 text-center text-slate-700 font-medium">
                    {row.driverBatta}
                  </td>

                  <td className="py-4 px-4 text-center bg-brand-50/50 border-x border-brand-100 font-bold text-brand-900">
                    <span className="text-base font-black text-brand-700">{row.valparaiDay}</span>
                    <span className="text-[10px] text-emerald-700 block font-semibold">Toll + Hill Permit Incl.</span>
                  </td>

                  <td className="py-4 px-4 text-center font-bold text-slate-800">
                    {row.topslipDay}
                  </td>

                  <td className="py-4 px-4 text-center font-bold text-slate-800">
                    {row.cjbAirport}
                  </td>

                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => onOpenBookingModal({
                        serviceType: "Tariff Sheet Cab Booking",
                        vehicle: row.vehicle
                      })}
                      className="py-2 px-3.5 bg-brand-600 hover:bg-brand-700 text-white text-[11px] font-bold rounded-lg transition-all shadow-sm whitespace-nowrap"
                    >
                      Book Cab
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Terms & WhatsApp Instant Inquiry */}
        <div className="bg-white rounded-b-3xl p-6 sm:p-8 border border-slate-300 border-t-0 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 space-y-1">
            <p className="font-semibold text-slate-700">
              📌 Terms: Parking fees & forest entry tickets at tourist locations are paid as per actual receipts.
            </p>
            <p className="text-[11px]">
              No hidden charges. Starting kilometer calculated from Pollachi pickup garage.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={getWhatsAppLink({ serviceType: "Tariff Inquired Booking" })}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto py-3 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Get Instant Custom Quote on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
