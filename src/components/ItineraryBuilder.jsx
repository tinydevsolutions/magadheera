import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Check, 
  Clock, 
  Calendar, 
  Car, 
  ArrowRight, 
  Compass,
  MessageCircle,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function ItineraryBuilder({ onOpenBookingModal }) {
  const availableSpots = [
    { id: 'hairpins', name: 'Valparai 40 Hairpin Bends', category: 'Scenic Hills', daysRequired: 0.5, km: 65 },
    { id: 'sholayar', name: 'Sholayar Dam & Reservoir', category: 'Scenic Hills', daysRequired: 0.3, km: 30 },
    { id: 'nallamudi', name: 'Nallamudi Poonjolai Viewpoint', category: 'Scenic Hills', daysRequired: 0.3, km: 25 },
    { id: 'koolangal', name: 'Koolangal River Bathing', category: 'Water Fun', daysRequired: 0.2, km: 10 },
    { id: 'chinnakallar', name: 'Chinnakallar Rainforest & Bridge', category: 'Adventure', daysRequired: 0.4, km: 35 },
    { id: 'topslip', name: 'Topslip Tiger Safari & Elephant Camp', category: 'Wildlife', daysRequired: 0.6, km: 40 },
    { id: 'parambikulam', name: 'Parambikulam Tiger Reserve & Rafting', category: 'Wildlife', daysRequired: 0.8, km: 55 },
    { id: 'aliyar', name: 'Aliyar Dam & Monkey Falls', category: 'Nature', daysRequired: 0.3, km: 25 },
    { id: 'thirumoorthy', name: 'Thirumoorthy Hills & Panchalingam Falls', category: 'Temples & Nature', daysRequired: 0.5, km: 35 },
    { id: 'masaniamman', name: 'Anaimalai Masaniamman Temple', category: 'Heritage', daysRequired: 0.2, km: 15 },
    { id: 'athirappilly', name: 'Athirappilly & Vazhachal Waterfalls', category: 'Grand Forest', daysRequired: 1.0, km: 90 }
  ];

  const [selectedSpotIds, setSelectedSpotIds] = useState(['hairpins', 'sholayar', 'aliyar', 'topslip']);
  const [selectedCabType, setSelectedCabType] = useState('Innova Crysta (7 Pax)');
  const [passengersCount, setPassengersCount] = useState('4-6');

  const toggleSpot = (id) => {
    if (selectedSpotIds.includes(id)) {
      if (selectedSpotIds.length === 1) return; // Keep at least one
      setSelectedSpotIds(selectedSpotIds.filter(s => s !== id));
    } else {
      setSelectedSpotIds([...selectedSpotIds, id]);
    }
  };

  // Calculations
  const selectedSpotsObjects = availableSpots.filter(s => selectedSpotIds.includes(s.id));
  const totalDaysNeededRaw = selectedSpotsObjects.reduce((sum, s) => sum + s.daysRequired, 0);
  const recommendedDays = Math.max(1, Math.ceil(totalDaysNeededRaw));
  const estimatedTotalKm = Math.round(selectedSpotsObjects.reduce((sum, s) => sum + s.km, 0) * 1.6 + 60);
  
  // Approximate custom package fare based on days and cab type
  const baseRatePerDay = selectedCabType.includes('Innova') 
    ? 6000 
    : selectedCabType.includes('Dzire') 
      ? 3800 
      : selectedCabType.includes('Tempo') 
        ? 8500 
        : 5000;

  const estimatedCustomFare = baseRatePerDay * recommendedDays;

  const handleSendItineraryToWhatsApp = () => {
    const spotNames = selectedSpotsObjects.map(s => s.name).join(', ');
    const note = `Custom Itinerary with ${selectedSpotsObjects.length} spots: [${spotNames}]. Estimated Days: ${recommendedDays} Day(s), Cab: ${selectedCabType}, Estimated Total: ₹${estimatedCustomFare}`;
    
    const url = getWhatsAppLink({
      serviceType: "Custom Built Itinerary",
      destination: `${recommendedDays} Days Custom Pollachi-Valparai Tour`,
      vehicle: selectedCabType,
      passengers: passengersCount,
      customMessage: note
    });
    window.open(url, '_blank');
  };

  return (
    <section id="itinerary-builder" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            Interactive Trip Planner
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Build Your Custom Pollachi & Valparai Itinerary
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Select the places you want to explore. Our intelligent planner calculates the ideal duration, distance, and generates an instant quote for your private cab.
          </p>
        </div>

        {/* Builder Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Attraction Multi-Select Chips (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                1. Select Spots to Visit ({selectedSpotIds.length} Selected)
              </h3>
              <button
                onClick={() => setSelectedSpotIds(['hairpins', 'aliyar', 'sholayar', 'topslip'])}
                className="text-xs text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Defaults
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableSpots.map((spot) => {
                const isChecked = selectedSpotIds.includes(spot.id);
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => toggleSpot(spot.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      isChecked
                        ? 'bg-white border-brand-500 shadow-md shadow-brand-500/10 ring-1 ring-brand-500'
                        : 'bg-white/60 border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-lg mt-0.5 flex items-center justify-center shrink-0 border transition-all ${
                      isChecked
                        ? 'bg-brand-600 border-brand-600 text-white'
                        : 'border-slate-300 bg-slate-50'
                    }`}>
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>

                    <div>
                      <span className="font-bold text-xs sm:text-sm text-navy-950 block">
                        {spot.name}
                      </span>
                      <span className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span className="bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded text-[10px] font-semibold">
                          {spot.category}
                        </span>
                        <span>~{spot.km} km</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Cab Type & Passenger selector */}
            <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  2. Choose Cab Model
                </label>
                <select
                  value={selectedCabType}
                  onChange={(e) => setSelectedCabType(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-300 rounded-xl px-3 py-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-brand-500"
                >
                  <option value="Maruti Dzire (4 Pax)">Maruti Dzire Sedan (4 Pax)</option>
                  <option value="Maruti Ertiga (6 Pax)">Maruti Ertiga SUV (6 Pax)</option>
                  <option value="Innova Crysta (7 Pax)">Toyota Innova Crysta (7 Pax)</option>
                  <option value="Tempo Traveller (14 Pax)">Tempo Traveller (14 Pax)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  3. Total Travelers
                </label>
                <select
                  value={passengersCount}
                  onChange={(e) => setPassengersCount(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-slate-300 rounded-xl px-3 py-2.5 font-medium text-slate-800 focus:ring-2 focus:ring-brand-500"
                >
                  <option value="1-2 Persons">1-2 Persons (Couple / Solo)</option>
                  <option value="3-4 Persons">3-4 Persons (Small Family)</option>
                  <option value="5-7 Persons">5-7 Persons (Large Family)</option>
                  <option value="8-14 Persons">8-14 Persons (Group Outing)</option>
                </select>
              </div>
            </div>

          </div>

          {/* Right Column: Calculated Itinerary Plan Card (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-900 to-navy-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-brand-800 sticky top-28 space-y-6">
            
            <div>
              <span className="text-[11px] font-bold tracking-wider text-brand-300 uppercase block">
                Smart Itinerary Summary
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                {recommendedDays} {recommendedDays === 1 ? 'Day Excursion' : 'Days Holiday'} Plan
              </h3>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 py-3 border-y border-brand-800/80 text-xs">
              <div className="bg-white/5 p-3 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Recommended Duration</span>
                <span className="text-base font-bold text-white mt-0.5 block">{recommendedDays} Days</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Est. Circuit Distance</span>
                <span className="text-base font-bold text-brand-300 mt-0.5 block">~{estimatedTotalKm} km</span>
              </div>
            </div>

            {/* Selected Places List */}
            <div>
              <span className="text-xs font-semibold text-slate-300 block mb-2">
                Included Sightseeing ({selectedSpotsObjects.length} Locations):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedSpotsObjects.map((s) => (
                  <span key={s.id} className="text-[11px] bg-brand-500/20 border border-brand-400/30 text-brand-200 px-2.5 py-1 rounded-lg">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Estimated Cost */}
            <div className="pt-2">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Estimated All-Inclusive Cab Rate</span>
                  <span className="text-[11px] text-emerald-400 font-semibold">Fuel + Tolls + Hills Permit Included</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-black text-white">
                    ₹{estimatedCustomFare.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block">Total for {recommendedDays} Day{recommendedDays > 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleSendItineraryToWhatsApp}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Send Custom Itinerary on WhatsApp</span>
              </button>

              <button
                onClick={() => onOpenBookingModal({
                  serviceType: "Custom Planner Request",
                  destination: `${recommendedDays} Days Itinerary (${selectedSpotsObjects.map(s => s.name).join(', ')})`,
                  vehicle: selectedCabType,
                  passengers: passengersCount
                })}
                className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl transition-colors text-center"
              >
                Request Itinerary Review & Hotel Stays
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
