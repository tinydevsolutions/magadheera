import React, { useState } from 'react';
import { 
  Calculator, 
  Car, 
  MapPin, 
  Calendar, 
  Check, 
  Info, 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { motion } from 'framer-motion';
import { FLEET_DATA } from '../data/fleetData';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function FareCalculator({ onOpenBookingModal, onOpenTripVoucher = () => {} }) {
  const [selectedRoute, setSelectedRoute] = useState('valparai-day');
  const [selectedVehicleId, setSelectedVehicleId] = useState('innova-crysta');
  const [tripDays, setTripDays] = useState(1);
  const [isRoundTrip, setIsRoundTrip] = useState(true);
  const [pickupPoint, setPickupPoint] = useState('Pollachi Town');

  // Pre-configured authentic routes in Pollachi & Anamalai
  const routesData = {
    'valparai-day': {
      name: 'Pollachi ➔ Valparai 40-Hairpins Sightseeing',
      distanceKm: 160,
      description: 'Aliyar Dam, 40 Hairpins, Loams view, Balaji Temple, Sholayar Dam, Koolangal River & Nallamudi',
      hillCharges: 400,
      fixedPackageRates: {
        'swift-dzire': 3800,
        'maruti-ertiga': 5200,
        'innova-crysta': 6500,
        'tempo-traveller-12': 8500,
        'force-urbania-17': 11000
      }
    },
    'topslip-day': {
      name: 'Pollachi ➔ Topslip Tiger Safari & Elephant Camp',
      distanceKm: 85,
      description: 'Sethumadai village, Topslip core safari reception, Kozhikamuthi Elephant Bathing camp & return',
      hillCharges: 300,
      fixedPackageRates: {
        'swift-dzire': 3400,
        'maruti-ertiga': 4800,
        'innova-crysta': 5800,
        'tempo-traveller-12': 7800,
        'force-urbania-17': 9800
      }
    },
    'parambikulam-day': {
      name: 'Pollachi ➔ Parambikulam Tiger Reserve & Bamboo Rafting',
      distanceKm: 110,
      description: 'Sethumadai checkpost, interstate Kerala forest entry, Kannimara Teak & Thunakkadavu Dam',
      hillCharges: 400,
      fixedPackageRates: {
        'swift-dzire': 3900,
        'maruti-ertiga': 5400,
        'innova-crysta': 6400,
        'tempo-traveller-12': 8800,
        'force-urbania-17': 11500
      }
    },
    'temples-aliyar': {
      name: 'Pollachi ➔ Thirumoorthy Hills, Aliyar Dam & Masaniamman',
      distanceKm: 95,
      description: 'Amanalingeswarar temple, Panchalingam falls, Thirumoorthy dam, Aliyar park & Anaimalai shrine',
      hillCharges: 0,
      fixedPackageRates: {
        'swift-dzire': 3200,
        'maruti-ertiga': 4500,
        'innova-crysta': 5400,
        'tempo-traveller-12': 7200,
        'force-urbania-17': 9200
      }
    },
    'cjb-airport-pollachi': {
      name: 'Coimbatore Airport (CJB) ➔ Pollachi Drop / Pickup',
      distanceKm: 45,
      description: 'Direct door-to-door highway transfer with flight tracking & luggage handling',
      hillCharges: 0,
      fixedPackageRates: {
        'swift-dzire': 1499,
        'maruti-ertiga': 1899,
        'innova-crysta': 2499,
        'tempo-traveller-12': 3999,
        'force-urbania-17': 5499
      }
    },
    'cjb-airport-valparai': {
      name: 'Coimbatore Airport (CJB) ➔ Valparai Hills Resort Direct',
      distanceKm: 120,
      description: 'Airport arrival direct hill transfer via Pollachi & 40 Hairpin ghats to your tea resort',
      hillCharges: 500,
      fixedPackageRates: {
        'swift-dzire': 3600,
        'maruti-ertiga': 4900,
        'innova-crysta': 6200,
        'tempo-traveller-12': 8900,
        'force-urbania-17': 11900
      }
    },
    'valparai-athirappilly': {
      name: 'Valparai ➔ Malakkappara ➔ Athirappilly Falls One-Way',
      distanceKm: 85,
      description: 'Cross-ghats rainforest route, Sholayar reservoir, Vazhachal & Athirappilly waterfalls drop',
      hillCharges: 600,
      fixedPackageRates: {
        'swift-dzire': 4400,
        'maruti-ertiga': 5900,
        'innova-crysta': 7200,
        'tempo-traveller-12': 9800,
        'force-urbania-17': 12900
      }
    }
  };

  const selectedRouteObj = routesData[selectedRoute];
  const selectedVehicleObj = FLEET_DATA.find(f => f.id === selectedVehicleId) || FLEET_DATA[2];

  // Price calculations
  let basePackageFare = (selectedRouteObj.fixedPackageRates[selectedVehicleId] || 4000) * tripDays;
  if (tripDays > 1) {
    // 5% multi-day loyalty discount
    basePackageFare = Math.round(basePackageFare * 0.95);
  }

  const driverAllowance = selectedVehicleObj.driverBatta * tripDays;
  const estimatedTollHill = selectedRouteObj.hillCharges;
  const totalEstimatedFare = basePackageFare;

  const handleBookNow = () => {
    const customMsg = `Fare Estimate: ₹${totalEstimatedFare} for ${tripDays} Day(s) [${selectedRouteObj.name}]`;
    const url = getWhatsAppLink({
      serviceType: "Calculated Fare Booking",
      destination: selectedRouteObj.name,
      vehicle: selectedVehicleObj.name,
      passengers: selectedVehicleObj.seating,
      pickupLocation: pickupPoint,
      customMessage: customMsg
    });
    window.open(url, '_blank');
  };

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-brand-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <Calculator className="w-3.5 h-3.5 text-brand-600" />
            100% Transparent Billing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Live Cab Fare & Package Estimator
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Select your route, vehicle, and trip duration to get an exact quote with zero hidden charges. Includes fuel, hill permits, and driver allowance.
          </p>
        </div>

        {/* Interactive Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl shadow-brand-900/5 border border-slate-200/80 space-y-6">
            
            {/* 1. Route Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                1. Select Route or Package
              </label>
              <select
                value={selectedRoute}
                onChange={(e) => setSelectedRoute(e.target.value)}
                className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:bg-white transition-all cursor-pointer"
              >
                <option value="valparai-day">Pollachi ➔ Valparai 40 Hairpins Sightseeing (Day Tour)</option>
                <option value="topslip-day">Pollachi ➔ Topslip Tiger Safari & Elephant Camp (Day Tour)</option>
                <option value="parambikulam-day">Pollachi ➔ Parambikulam Tiger Reserve & Rafting</option>
                <option value="temples-aliyar">Pollachi ➔ Thirumoorthy, Aliyar Dam & Masaniamman</option>
                <option value="cjb-airport-pollachi">Coimbatore Airport (CJB) ➔ Pollachi Drop / Pickup</option>
                <option value="cjb-airport-valparai">Coimbatore Airport (CJB) ➔ Valparai Hills Resort</option>
                <option value="valparai-athirappilly">Valparai ➔ Malakkappara ➔ Athirappilly Waterfalls</option>
              </select>
              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                <span>{selectedRouteObj.description}</span>
              </p>
            </div>

            {/* 2. Pickup Location */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                2. Pickup Location
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Pollachi Town / Station', 'Coimbatore Airport', 'Valparai Resort', 'Udumalpet', 'Sethumadai / Topslip', 'Coimbatore City'].map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setPickupPoint(p)}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all text-left truncate ${
                      pickupPoint === p
                        ? 'bg-brand-50 border-brand-500 text-brand-800 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Vehicle Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                3. Choose Your Vehicle
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FLEET_DATA.map((car) => {
                  const isSelected = car.id === selectedVehicleId;
                  return (
                    <div
                      key={car.id}
                      onClick={() => setSelectedVehicleId(car.id)}
                      className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected 
                          ? 'border-brand-600 bg-brand-50/60 shadow-md shadow-brand-500/15' 
                          : 'border-slate-100 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs sm:text-sm text-navy-950">{car.name}</span>
                        {isSelected && (
                          <span className="w-5 h-5 rounded-full bg-brand-600 text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                        <span className="font-medium text-brand-700 bg-brand-100/80 px-2 py-0.5 rounded">
                          {car.seating}
                        </span>
                        <span className="font-bold text-slate-900">
                          ₹{selectedRouteObj.fixedPackageRates[car.id]?.toLocaleString('en-IN') || car.dayPackageValparai}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Trip Duration */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  4. Trip Duration (Days)
                </label>
                <span className="text-xs font-bold text-brand-700 bg-brand-100 px-2 py-0.5 rounded">
                  {tripDays} {tripDays === 1 ? 'Day Excursion' : 'Days Holiday'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setTripDays(d)}
                    className={`flex-1 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                      tripDays === d
                        ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {d} {d === 1 ? 'Day' : 'Days'}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Live Fare Summary Card (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-navy-950 via-brand-950 to-navy-900 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-brand-800/60 sticky top-28">
            
            <div className="flex items-center justify-between pb-4 border-b border-brand-800/60">
              <div>
                <span className="text-[11px] font-bold tracking-wider text-brand-300 uppercase">
                  Transparent Fare Breakdown
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {selectedVehicleObj.name}
                </h3>
              </div>
              <span className="bg-brand-500/20 text-brand-200 text-xs font-semibold px-2.5 py-1 rounded-full border border-brand-400/30">
                {selectedVehicleObj.category}
              </span>
            </div>

            {/* Quick Specs */}
            <div className="py-4 grid grid-cols-2 gap-2 text-xs border-b border-brand-800/60">
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-slate-400 block text-[10px]">Capacity</span>
                <span className="font-semibold text-white">{selectedVehicleObj.seating}</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-slate-400 block text-[10px]">Luggage</span>
                <span className="font-semibold text-white truncate">{selectedVehicleObj.luggage.split('+')[0]}</span>
              </div>
            </div>

            {/* Cost Details */}
            <div className="py-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Base Sightseeing Fare ({tripDays} Day{tripDays > 1 ? 's' : ''}):</span>
                <span className="font-semibold text-white">₹{basePackageFare.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Driver Mountain Allowance / Batta:</span>
                <span className="font-semibold text-emerald-400">Included (₹{driverAllowance})</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Aliyar / Hills Forest Toll Clearance:</span>
                <span className="font-semibold text-emerald-400">Included</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Fuel Coverage (~{selectedRouteObj.distanceKm * tripDays} km):</span>
                <span className="font-semibold text-emerald-400">100% Included</span>
              </div>
              {tripDays > 1 && (
                <div className="flex items-center justify-between text-amber-300 bg-amber-500/10 p-1.5 rounded">
                  <span className="flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    Multi-Day Package Savings:
                  </span>
                  <span className="font-bold">5% Applied</span>
                </div>
              )}
            </div>

            {/* Total Price Display */}
            <div className="pt-4 border-t border-brand-800/60 flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-300 block">Total All-Inclusive Fare</span>
                <span className="text-[11px] text-brand-300">Zero hidden surcharges</span>
              </div>
              <div className="text-right">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  ₹{totalEstimatedFare.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-slate-400 block font-normal">Fixed Package Price</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-2.5">
              <button
                onClick={handleBookNow}
                className="btn-shine w-full py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Confirm Quote on WhatsApp</span>
              </button>

              <button
                onClick={() => onOpenTripVoucher({
                  destination: selectedRouteObj.name,
                  vehicle: selectedVehicleObj.name,
                  pickupLocation: pickupPoint,
                  price: `₹${totalEstimatedFare.toLocaleString('en-IN')}`,
                  travelDate: `${tripDays} Day(s) Trip`
                })}
                className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl transition-colors text-center flex items-center justify-center gap-2"
              >
                <span>📄 View Official Estimate Slip / Receipt</span>
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-brand-800/40 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-400" />
              <span>Free cancellation up to 12 hours before pickup</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
