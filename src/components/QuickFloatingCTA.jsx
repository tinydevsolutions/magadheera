import React from 'react';
import { Phone, MessageCircle, Calculator } from 'lucide-react';
import { DISPLAY_PHONE, getDirectCallLink, getWhatsAppLink } from '../utils/whatsapp';

export default function QuickFloatingCTA({ onOpenBookingModal }) {
  return (
    <>
      {/* Desktop Floating WhatsApp & Call Buttons (Bottom Right) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 pointer-events-auto">
        <a
          href={getWhatsAppLink({ serviceType: "Floating CTA Quick Inquiry" })}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-full shadow-2xl shadow-emerald-900/30 hover:scale-105 active:scale-95 transition-all group"
          title="Chat with Pollachi Desk on WhatsApp"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          <MessageCircle className="w-5 h-5 fill-white" />
          <span>Chat on WhatsApp</span>
        </a>

        <a
          href={getDirectCallLink()}
          className="flex items-center gap-2 bg-navy-950/90 hover:bg-navy-950 text-white text-xs font-semibold py-2.5 px-3.5 rounded-full shadow-lg backdrop-blur-sm border border-brand-500/30 hover:scale-105 transition-all"
        >
          <Phone className="w-4 h-4 text-brand-400" />
          <span>{DISPLAY_PHONE}</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 p-2.5 px-4 flex items-center gap-2 shadow-2xl">
        <a
          href={getDirectCallLink()}
          className="flex-1 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Phone className="w-3.5 h-3.5 text-brand-400" />
          <span>Call Now</span>
        </a>

        <a
          href={getWhatsAppLink({ serviceType: "Mobile Bottom Sticky CTA" })}
          target="_blank"
          rel="noreferrer"
          className="flex-1 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/30"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-white" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => onOpenBookingModal({ serviceType: "Mobile Quick Book" })}
          className="flex-1 py-2.5 bg-brand-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-brand-600/30"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Get Quote</span>
        </button>
      </div>
    </>
  );
}
