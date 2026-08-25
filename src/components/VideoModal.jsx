import React, { useState } from 'react';
import { X, Play, MapPin, Sparkles, Volume2, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function VideoModal({ isOpen, onClose, onOpenBookingModal }) {
  const [activeClip, setActiveClip] = useState(0);

  const clips = [
    {
      title: "Valparai 40-Hairpin Ghats & Tea Estates",
      location: "Valparai Ghat Road (Altitude 3,500 ft)",
      desc: "Watch the winding climb through 40 hairpin curves, Loam's viewpoint, and lush emerald tea slopes.",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-winding-mountain-road-41315-large.mp4",
      poster: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Topslip & Anamalai Tiger Safari",
      location: "Anamalai Tiger Reserve & Kozhikamuthi",
      desc: "Glimpse elephant interactions, teak forests, and wildlife safari trails in the Western Ghats.",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-herd-of-elephants-walking-in-the-wild-42699-large.mp4",
      poster: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Athirappilly & Sholayar Waterfalls Corridor",
      location: "Malakkappara to Athirappilly Forest Route",
      desc: "Experience the thunderous roar of Athirappilly falls ('Niagara of India') surrounded by rainforests.",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
      poster: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  if (!isOpen) return null;

  const current = clips[activeClip];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/85 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        className="bg-navy-950 rounded-3xl max-w-4xl w-full border border-brand-500/30 overflow-hidden shadow-2xl relative text-white"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-md transition-all border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Player Box */}
        <div className="relative aspect-video w-full bg-black">
          <video
            key={current.videoUrl}
            src={current.videoUrl}
            poster={current.poster}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="w-full h-full object-cover"
          />

          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <span className="bg-brand-600/90 backdrop-blur-md text-white font-bold text-xs px-3 py-1 rounded-full border border-brand-400/40 flex items-center gap-1.5 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-brand-300" />
              60-Second Scenic Virtual Tour
            </span>
          </div>
        </div>

        {/* Video Controls & Playlist */}
        <div className="p-5 sm:p-7 space-y-5 bg-gradient-to-b from-navy-900 to-navy-950">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs text-brand-300 font-semibold mb-1">
                <MapPin className="w-3.5 h-3.5 text-brand-400" />
                <span>{current.location}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {current.title}
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                {current.desc}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenBookingModal({
                    serviceType: "Virtual Tour Inquired Booking",
                    destination: current.title
                  });
                }}
                className="btn-shine py-3 px-5 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-brand-500/30 transition-all"
              >
                <span>Book This Scenic Tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Playlist selector tabs */}
          <div className="pt-3 border-t border-white/10">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Choose Tour Clip:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {clips.map((c, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveClip(idx)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                    activeClip === idx
                      ? 'bg-brand-600/30 border-brand-400 text-white shadow-md shadow-brand-500/20 ring-1 ring-brand-400'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    activeClip === idx ? 'bg-brand-500 text-white' : 'bg-white/10 text-slate-400'
                  }`}>
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                  <div className="truncate">
                    <span className="text-xs font-bold block truncate">{c.title.split(' ')[0]} Tour</span>
                    <span className="text-[10px] text-slate-400 block truncate">{c.location.split('(')[0]}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
