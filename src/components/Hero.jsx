import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  Car, 
  ArrowRight, 
  CheckCircle2, 
  Mountain, 
  Sparkles,
  Play,
  Compass,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function Hero({ onOpenBookingModal, onOpenVideoModal }) {
  const [activeTab, setActiveTab] = useState('valparai');
  const [currentBgIdx, setCurrentBgIdx] = useState(0);

  const heroSlides = [
    {
      title: "Valparai 40-Hairpin Tea Hills",
      subtitle: "Ascend 3,500 ft into the clouds with mountain-certified drivers",
      image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1800&q=80",
      location: "Valparai Plateau, Tamil Nadu"
    },
    {
      title: "Topslip & Elephant Camp Safari",
      subtitle: "Core tiger reserve safari & Kozhikamuthi Kumki elephants",
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1800&q=80",
      location: "Anamalai Tiger Reserve"
    },
    {
      title: "Athirappilly & Sholayar Falls",
      subtitle: "Scenic rainforest cross-ghats route into Kerala's majestic cascade",
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1800&q=80",
      location: "Malakkappara Forest Corridor"
    }
  ];

  // Auto-slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBgIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const [bookingState, setBookingState] = useState({
    pickup: 'Pollachi (Bus Stand / Railway Station / Home)',
    destination: 'Valparai 40-Hairpin Bends Day Tour',
    date: new Date().toISOString().split('T')[0],
    passengers: '4 Persons (Sedan/SUV)',
    vehicle: 'Toyota Innova Crysta / Dzire'
  });

  const tabOptions = [
    { id: 'valparai', label: 'Valparai 40-Bends', defaultDest: 'Valparai 40-Hairpin Bends Day Tour' },
    { id: 'topslip', label: 'Topslip & Safari', defaultDest: 'Topslip Tiger Reserve & Elephant Camp' },
    { id: 'airport', label: 'Coimbatore Airport Cabs', defaultDest: 'Coimbatore Airport (CJB) Pickup / Drop' },
    { id: 'custom', label: 'Outstation & Temples', defaultDest: 'Thirumoorthy & Masaniamman Circuit' }
  ];

  const handleTabChange = (tabId, dest) => {
    setActiveTab(tabId);
    setBookingState(prev => ({ ...prev, destination: dest }));
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    const url = getWhatsAppLink({
      serviceType: "Quick Hero Booking",
      destination: bookingState.destination,
      travelDate: bookingState.date,
      passengers: bookingState.passengers,
      vehicle: bookingState.vehicle,
      pickupLocation: bookingState.pickup
    });
    window.open(url, '_blank');
  };

  return (
    <section className="relative min-h-[640px] lg:min-h-[720px] overflow-hidden bg-navy-950 text-white pt-8 pb-16 lg:pt-14 lg:pb-24 flex items-center">
      
      {/* Background Scenic Slides with crossfade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBgIdx}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroSlides[currentBgIdx].image})` }}
          />
        </AnimatePresence>
        {/* Layered overlays for perfect contrast and rich white & blue vibes */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-900/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60"></div>
      </div>

      {/* Floating subtle ambient glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Top Badges & Virtual Tour Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="animate-float inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-brand-200 font-semibold text-xs border border-white/20 shadow-lg">
              <Mountain className="w-3.5 h-3.5 text-brand-400" />
              The Soul of Pollachi & Valparai Hills
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 backdrop-blur-md text-amber-300 font-semibold text-xs border border-amber-400/30">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              4.9/5 Rating across 1,800+ Verified Trips
            </span>
          </div>

          {/* Virtual Tour Play Button */}
          <button
            onClick={onOpenVideoModal}
            className="group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-bold border border-white/30 shadow-lg transition-all hover:scale-105"
          >
            <span className="w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center pulse-glow">
              <Play className="w-3 h-3 fill-white ml-0.5" />
            </span>
            <span>Watch 60s Virtual Tour</span>
          </button>
        </div>

        {/* Hero Headline */}
        <div className="max-w-3xl mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]"
          >
            Conquer <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-200 to-sky-300">Valparai’s 40 Hairpins</span> & Topslip Safaris
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl"
          >
            Experience mist-clad tea plantations and core tiger reserve safaris with 100% verified mountain drivers. Zero nausea guarantee, transparent fixed fares, and instant booking.
          </motion.p>
        </div>

        {/* Hero Interactive Booking Engine Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/40 overflow-hidden text-slate-800"
        >
          {/* Tabs Header */}
          <div className="flex border-b border-slate-200/80 bg-slate-100/70 p-1.5 overflow-x-auto scrollbar-none">
            {tabOptions.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id, tab.defaultDest)}
                className={`flex-1 min-w-[130px] py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                    : 'text-slate-600 hover:text-brand-700 hover:bg-slate-200/60'
                }`}
              >
                <Compass className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : 'text-brand-500'}`} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Form Content */}
          <form onSubmit={handleQuickSubmit} className="p-4 sm:p-6 lg:p-7 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
              
              {/* Pickup Location */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-600" />
                  Pickup Point
                </label>
                <select
                  value={bookingState.pickup}
                  onChange={(e) => setBookingState({ ...bookingState, pickup: e.target.value })}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 font-medium focus:ring-2 focus:ring-brand-500 transition-all"
                >
                  <option value="Pollachi Bus Stand / Railway Station">Pollachi (Station / Bus Stand)</option>
                  <option value="Coimbatore Airport (CJB)">Coimbatore Airport (CJB)</option>
                  <option value="Coimbatore Junction Railway Station">Coimbatore Junction</option>
                  <option value="Valparai / Anamalai Resort Pickup">Valparai / Resort Pickup</option>
                  <option value="Doorstep Home Pickup (Pollachi Town)">Pollachi Local Doorstep</option>
                  <option value="Udumalpet / Tiruppur / Palakkad">Udumalpet / Palakkad</option>
                </select>
              </div>

              {/* Destination */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Mountain className="w-3.5 h-3.5 text-brand-600" />
                  Tour Destination
                </label>
                <select
                  value={bookingState.destination}
                  onChange={(e) => setBookingState({ ...bookingState, destination: e.target.value })}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 font-medium focus:ring-2 focus:ring-brand-500 transition-all"
                >
                  <option value="Valparai 40-Hairpin Bends Day Tour">Valparai 40 Bends (1 Day)</option>
                  <option value="Topslip Safari & Elephant Camp">Topslip Tiger Safari (1 Day)</option>
                  <option value="Parambikulam Tiger Reserve & Rafting">Parambikulam Safari & Rafting</option>
                  <option value="Thirumoorthy & Masaniamman Circuit">Thirumoorthy & Masaniamman</option>
                  <option value="Valparai 2N/3D Mist Retreat">Valparai 2N/3D Complete Package</option>
                  <option value="Athirappilly & Munnar Trans-Ghat Tour">Athirappilly & Munnar 4D Circuit</option>
                  <option value="Coimbatore Airport Transfer">Coimbatore Airport Transfer</option>
                </select>
              </div>

              {/* Date */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-600" />
                  Travel Date
                </label>
                <input
                  type="date"
                  value={bookingState.date}
                  onChange={(e) => setBookingState({ ...bookingState, date: e.target.value })}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 font-medium focus:ring-2 focus:ring-brand-500 transition-all"
                />
              </div>

              {/* Vehicle */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Car className="w-3.5 h-3.5 text-brand-600" />
                  Cab Preference
                </label>
                <select
                  value={bookingState.vehicle}
                  onChange={(e) => setBookingState({ ...bookingState, vehicle: e.target.value })}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 font-medium focus:ring-2 focus:ring-brand-500 transition-all"
                >
                  <option value="Maruti Dzire / Etios (Sedan 4-Pax)">Sedan: Dzire / Etios (4 Pax)</option>
                  <option value="Maruti Ertiga / XL6 (6-Pax)">Compact SUV: Ertiga (6 Pax)</option>
                  <option value="Toyota Innova Crysta (7-Pax)">Royal SUV: Innova Crysta (7 Pax)</option>
                  <option value="Tempo Traveller (12-14 Pax)">Tempo Traveller (12-14 Pax)</option>
                  <option value="Force Urbania Luxury (17 Pax)">Luxury Coach: Urbania (17 Pax)</option>
                </select>
              </div>

            </div>

            {/* Bottom Actions with shiny hover button */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Inclusive of Hills Permit & Tolls
                </span>
                <span className="hidden md:inline text-slate-400">•</span>
                <span className="hidden md:inline">100% Sanitized Fleet</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onOpenBookingModal({
                    serviceType: "Hero Custom Quote Request",
                    destination: bookingState.destination,
                    pickupLocation: bookingState.pickup,
                    travelDate: bookingState.date,
                    vehicle: bookingState.vehicle
                  })}
                  className="flex-1 sm:flex-initial px-4 py-3 text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
                >
                  Custom Itinerary
                </button>

                <button
                  type="submit"
                  className="btn-shine flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 hover:from-brand-700 hover:to-brand-700 rounded-xl shadow-lg shadow-brand-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </motion.div>

        {/* Slide navigation controls */}
        <div className="mt-8 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Featured Spot:</span>
            <span className="text-brand-300 font-medium">{heroSlides[currentBgIdx].location}</span>
          </div>

          <div className="flex items-center gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentBgIdx(i)}
                className={`h-2 rounded-full transition-all ${
                  currentBgIdx === i ? 'w-8 bg-brand-400' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
