import React, { useState } from 'react';
import { 
  X, 
  Car, 
  MapPin, 
  Calendar, 
  Users, 
  MessageCircle, 
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function BookingModal({ isOpen, onClose, initialData = {} }) {
  const [formData, setFormData] = useState({
    serviceType: initialData.serviceType || 'Tour Package / Cab Booking',
    destination: initialData.destination || 'Valparai 40-Hairpin Bends Day Tour',
    pickupLocation: initialData.pickupLocation || 'Pollachi / Coimbatore Airport',
    travelDate: initialData.travelDate || '',
    passengers: initialData.passengers || '2-4 Persons',
    vehicle: initialData.vehicle || 'Toyota Innova Crysta / Dzire',
    name: '',
    phone: '',
    specialNote: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const customNote = `Client Name: ${formData.name || 'Not provided'}, Contact: ${formData.phone || 'Not provided'}. ${formData.specialNote ? `Notes: ${formData.specialNote}` : ''}`;

    const url = getWhatsAppLink({
      serviceType: formData.serviceType,
      destination: formData.destination,
      pickupLocation: formData.pickupLocation,
      travelDate: formData.travelDate,
      passengers: formData.passengers,
      vehicle: formData.vehicle,
      customMessage: customNote
    });

    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/70 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-100 text-brand-800 text-[11px] font-bold mb-2">
            <Sparkles className="w-3 h-3 text-brand-600" />
            Quick Booking & Quote
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-navy-950">
            Book with Magadheera Cabs
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Confirmed with verified mountain-certified driver & zero cancellation penalty.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Destination */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Trip / Package</label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
              />
            </div>

            {/* Pickup */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Pickup Location</label>
              <input
                type="text"
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Date */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Travel Date</label>
              <input
                type="date"
                required
                value={formData.travelDate}
                onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
              />
            </div>

            {/* Vehicle Preference */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Preferred Cab</label>
              <select
                value={formData.vehicle}
                onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
              >
                <option value="Maruti Dzire / Etios (Sedan 4 Pax)">Maruti Dzire Sedan (4 Pax)</option>
                <option value="Maruti Ertiga (Compact SUV 6 Pax)">Maruti Ertiga (Compact SUV 6 Pax)</option>
                <option value="Toyota Innova Crysta (Royal SUV 7 Pax)">Toyota Innova Crysta (7 Pax)</option>
                <option value="Tempo Traveller (14 Seater)">Tempo Traveller (14 Seater)</option>
                <option value="Force Urbania (17 Seater)">Force Urbania (17 Seater)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Your Name</label>
              <input
                type="text"
                placeholder="e.g. Anand"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
              />
            </div>

            {/* Phone */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Phone / WhatsApp</label>
              <input
                type="tel"
                placeholder="e.g. 94861 XXXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Special Notes or Flight Details</label>
            <textarea
              rows={2}
              placeholder="e.g. Need baby seat or early morning 5:30 AM start..."
              value={formData.specialNote}
              onChange={(e) => setFormData({ ...formData, specialNote: e.target.value })}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-slate-900 focus:ring-2 focus:ring-brand-500 resize-none"
            ></textarea>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Connect on WhatsApp for Instant Booking</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>100% Hill Driver Guarantee • No cancellation fees</span>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
