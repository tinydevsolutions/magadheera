import React from 'react';
import { 
  Heart, 
  Sparkles, 
  MapPin, 
  Utensils, 
  CheckCircle2, 
  Car, 
  ArrowRight,
  Sun,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function KonguHeritageSection({ onOpenBookingModal }) {
  const heritagePillars = [
    {
      tamilTitle: "தென்னை சோலைகள்",
      englishTitle: "Pollachi Coconut Groves",
      desc: "Pollachi produces India's sweetest tender coconuts (Elaneer). Our drivers stop at authentic farm gates for fresh natural drinks.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
      badge: "Pure & Organic"
    },
    {
      tamilTitle: "நாட்டு வெல்ல ஆலை",
      englishTitle: "Organic Jaggery Boiling",
      desc: "Traditional sugarcane boiling pans (Pattarai) in Sethumadai where fresh pure jaggery and sugarcane juice are prepared.",
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80",
      badge: "Agro Heritage"
    },
    {
      tamilTitle: "கொங்கு நாட்டு உணவு",
      englishTitle: "Authentic Kongu Cuisine",
      desc: "Handpicked local messes serving hot Arisi Paruppu Sadham, Nattu Kozhi, Pallipalayam delicacies, and Elaneer Payasam on banana leaf.",
      image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=600&q=80",
      badge: "Traditional Flavors"
    },
    {
      tamilTitle: "கொங்கு விருந்தோம்பல்",
      englishTitle: "Kongu Warm Hospitality",
      desc: "Respectful, caring, and polite drivers who treat your elders and children like family. The legendary warmth of Kongu soil.",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
      badge: "Family Trust"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-amber-50/50 via-white to-slate-50 relative overflow-hidden border-y border-amber-200/60">
      {/* Decorative Warm Ambient Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-xs border border-amber-300 mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>கொங்கு மண்ணின் பெருமை • Soul of Kongu Nadu</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight font-display">
            Experience Genuine Kongu Hospitality
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Traveling with Magadheera is not just a cab ride — it is an immersive journey into the warm, polite, and caring culture of Pollachi and the Kongu soil.
          </p>
        </div>

        {/* 4 Heritage Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {heritagePillars.map((item, idx) => (
            <div
              key={idx}
              className="card-hover-lift bg-white rounded-3xl overflow-hidden border border-amber-200/70 shadow-md flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="img-zoom-wrapper h-44 bg-slate-100 relative">
                  <img
                    src={item.image}
                    alt={item.englishTitle}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"></div>

                  <span className="absolute top-3 left-3 bg-amber-500 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow">
                    {item.badge}
                  </span>

                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <span className="text-[11px] text-amber-300 font-bold block">{item.tamilTitle}</span>
                    <h3 className="text-sm font-extrabold truncate text-white">{item.englishTitle}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2 text-xs text-slate-600 leading-relaxed">
                  <p>{item.desc}</p>
                </div>
              </div>

              <div className="p-4 pt-0 border-t border-slate-100 text-[11px] text-brand-700 font-bold flex items-center justify-between">
                <span>Included in Tours</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Traditional Welcome Quote Banner */}
        <div className="mt-12 bg-gradient-to-r from-navy-950 via-brand-950 to-amber-950 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-amber-300 font-bold text-xs uppercase tracking-wider block">
              கொங்கு விருந்தோம்பல் வாக்குறுதி • Our Cultural Promise
            </span>
            <h4 className="text-xl sm:text-2xl font-black text-white font-display">
              "வாங்க! நலமா இருக்கீங்களா? குடும்பத்தோடு சந்தோஷமா வாங்க!"
            </h4>
            <p className="text-xs text-slate-300 max-w-xl">
              From fresh farm Elaneer stops to safe 40-hairpin driving, our drivers treat every traveler with deep familial respect and care.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <button
              onClick={() => onOpenBookingModal({
                serviceType: "Kongu Heritage Agro Tour Booking",
                destination: "Pollachi Coconut Groves & Kongu Heritage Circuit"
              })}
              className="btn-shine py-3 px-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-navy-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-amber-900/30 transition-all flex items-center gap-2"
            >
              <span>Book Kongu Heritage Tour</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
