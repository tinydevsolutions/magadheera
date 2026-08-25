import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Clock, 
  AlertTriangle, 
  ShieldCheck, 
  Info, 
  Sparkles,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS_DATA, TRAVEL_TIPS } from '../data/faqsData';
import { getDirectCallLink, DISPLAY_PHONE } from '../utils/whatsapp';

export default function TravelTipsFAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggleAccordion = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Important Advisory Strip */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-xs border border-amber-200 mb-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              Essential Travel Advisories
            </div>
            <h3 className="text-2xl font-extrabold text-navy-950">
              Rules & Guidelines for Pollachi & Anamalai Hills
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRAVEL_TIPS.map((tip, idx) => (
              <div
                key={idx}
                className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-amber-950 mb-1">
                    <span>{tip.title}</span>
                    <span className="bg-amber-200/70 text-amber-900 px-2 py-0.5 rounded text-[10px]">
                      {tip.timing}
                    </span>
                  </div>
                  <p className="text-xs text-amber-900/80 mt-1 leading-snug">
                    {tip.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: FAQ Overview & Helpline (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
                <HelpCircle className="w-3.5 h-3.5 text-brand-600" />
                Frequently Asked Questions
              </div>
              <h2 className="text-3xl font-extrabold text-navy-950 tracking-tight">
                Clear Answers to Common Queries
              </h2>
              <p className="mt-3 text-slate-600 text-xs sm:text-sm leading-relaxed">
                Have questions regarding hill permits, luggage capacity, night travel, or payment terms? Everything is laid out transparently.
              </p>
            </div>

            {/* Direct Support Card */}
            <div className="bg-gradient-to-br from-brand-900 to-navy-950 text-white rounded-3xl p-6 shadow-xl border border-brand-800">
              <h4 className="font-bold text-base text-white">Have a specific question?</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Our local Pollachi trip managers are available 24x7 to assist you.
              </p>
              
              <div className="mt-5 pt-4 border-t border-white/10">
                <a
                  href={getDirectCallLink()}
                  className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {DISPLAY_PHONE}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: FAQ Accordion (8 cols) */}
          <div className="lg:col-span-8 space-y-3">
            {FAQS_DATA.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen 
                      ? 'bg-brand-50/50 border-brand-300 shadow-md shadow-brand-900/5' 
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-bold text-sm sm:text-base text-navy-950">
                      {faq.question}
                    </span>
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'bg-brand-600 text-white rotate-180' : 'bg-slate-100 text-slate-500'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-brand-100/60 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
