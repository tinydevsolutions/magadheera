import React from 'react';
import { X, Printer, MessageCircle, ShieldCheck, CheckCircle2, MapPin, Calendar, Car, Clock, Phone } from 'lucide-react';
import { DISPLAY_PHONE, OFFICE_ADDRESS, getWhatsAppLink } from '../utils/whatsapp';

export default function TripVoucherModal({ isOpen, onClose, voucherData = {} }) {
  if (!isOpen) return null;

  const slipNumber = `MG-${Math.floor(100000 + Math.random() * 900000)}`;
  const dateToday = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppSend = () => {
    const msg = `*Official Trip Estimate Slip #${slipNumber}*\nTrip: ${voucherData.destination || 'Valparai Tour'}\nCab: ${voucherData.vehicle || 'Innova Crysta'}\nDate: ${voucherData.travelDate || 'Immediate'}\nPickup: ${voucherData.pickupLocation || 'Pollachi'}\nEstimate: ${voucherData.price || 'Fixed Package Rate'}\n_Please confirm cab allotment._`;
    const url = `https://wa.me/919486182945?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-300 shadow-2xl overflow-hidden relative text-slate-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Voucher Header / Letterhead */}
        <div className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 text-white p-6 sm:p-8 border-b-4 border-brand-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-2xl tracking-tight text-white font-display">
                  MAGADHEERA
                </span>
                <span className="bg-brand-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  POLLACHI
                </span>
              </div>
              <p className="text-xs text-brand-200 mt-0.5">
                Tours, Cabs & Valparai Hill Specialists • Tamil Nadu
              </p>
              <p className="text-[11px] text-slate-300 mt-1">
                {OFFICE_ADDRESS}
              </p>
            </div>

            <div className="text-left sm:text-right bg-white/10 p-3 rounded-2xl border border-white/15">
              <span className="text-[10px] uppercase font-bold text-brand-300 block">Estimate Slip No.</span>
              <span className="text-sm font-black text-white font-mono">{slipNumber}</span>
              <span className="text-[10px] text-slate-300 block mt-0.5">Date: {dateToday}</span>
            </div>
          </div>
        </div>

        {/* Voucher Body */}
        <div className="p-6 sm:p-8 space-y-6 text-xs">
          
          {/* Trip Details Grid */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Selected Route / Package</span>
              <span className="font-extrabold text-navy-950 text-sm block mt-0.5">
                {voucherData.destination || "Valparai 40-Hairpin Bends Day Tour"}
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Allocated Vehicle Model</span>
              <span className="font-extrabold text-navy-950 text-sm block mt-0.5">
                {voucherData.vehicle || "Toyota Innova Crysta (Royal SUV)"}
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Pickup Location</span>
              <span className="font-bold text-slate-800 block mt-0.5">
                {voucherData.pickupLocation || "Pollachi Station / Bus Stand / Residence"}
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Travel Date & Time</span>
              <span className="font-bold text-slate-800 block mt-0.5">
                {voucherData.travelDate || "As Selected by Guest (06:00 AM Recommended)"}
              </span>
            </div>
          </div>

          {/* Inclusions Checklist */}
          <div className="border-t border-b border-slate-200 py-3 space-y-2">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
              Official Tariff Inclusions:
            </span>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Dedicated Mountain-Certified Driver</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Aliyar & Sethumadai Checkpost Pass</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Fuel & Mileage for full itinerary</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Driver Hill Batta & Allowances</span>
              </div>
            </div>
          </div>

          {/* Emergency & Support */}
          <div className="bg-amber-50 rounded-xl p-3 border border-amber-200 flex items-center justify-between text-[11px] text-amber-900">
            <div>
              <span className="font-bold block">24x7 Cab Dispatch Helpline:</span>
              <span>Direct Stand Office: {DISPLAY_PHONE}</span>
            </div>
            <span className="font-bold text-emerald-800 bg-emerald-100 px-2 py-1 rounded">
              Zero Hidden Charges
            </span>
          </div>

          {/* Voucher Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={handleWhatsAppSend}
              className="w-full sm:flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Confirm & Lock Cab on WhatsApp</span>
            </button>

            <button
              onClick={handlePrint}
              className="w-full sm:w-auto py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center justify-center gap-2 border border-slate-300 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Slip</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
