import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  Calendar,
  Users,
  Car
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  PRIMARY_PHONE, 
  DISPLAY_PHONE, 
  SECONDARY_PHONE, 
  EMAIL_ADDRESS, 
  OFFICE_ADDRESS, 
  getWhatsAppLink,
  getDirectCallLink
} from '../utils/whatsapp';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: 'Valparai 40 Hairpins Day Tour',
    date: '',
    passengers: '2-4 Persons',
    vehicle: 'Toyota Innova Crysta / Dzire',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please provide your name and contact phone number.');
      return;
    }

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (err) {
      // ignore
    }

    setSubmitted(true);

    // Open pre-filled WhatsApp
    const customMsg = `Name: ${formData.name}, Contact: ${formData.phone}. Note: ${formData.message || 'Please send quote'}`;
    const url = getWhatsAppLink({
      serviceType: "Website Contact Form Inquiry",
      destination: formData.destination,
      travelDate: formData.date,
      passengers: formData.passengers,
      vehicle: formData.vehicle,
      customMessage: customMsg
    });

    setTimeout(() => {
      window.open(url, '_blank');
    }, 600);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <MapPin className="w-3.5 h-3.5 text-brand-600" />
            Connect With Our Pollachi Office
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Book Your Cab or Request a Free Quote
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Call us directly or fill in your travel dates below. Our tour coordinator will get back within 10 minutes with cab availability and guaranteed best rates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Office Details & Direct Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Office Address Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-navy-950">Pollachi Main Office</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {OFFICE_ADDRESS}
                  </p>
                  <span className="inline-block mt-2 text-[11px] font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                    Landmark: 3 mins walk from New Bus Stand
                  </span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-navy-950">24/7 Booking Helplines</h4>
                  <div className="mt-1 space-y-1">
                    <a 
                      href={getDirectCallLink(PRIMARY_PHONE)}
                      className="text-xs font-bold text-brand-700 hover:text-brand-900 block"
                    >
                      {DISPLAY_PHONE} (Primary Dispatch)
                    </a>
                    <a 
                      href={getDirectCallLink(SECONDARY_PHONE)}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 block"
                    >
                      {SECONDARY_PHONE} (Holiday Inquiries)
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Link */}
              <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-navy-950">Direct WhatsApp Chat</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Instant quotes & vehicle photos</p>
                  <a
                    href={getWhatsAppLink({ serviceType: "Office Contact Inquiry" })}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 mt-1"
                  >
                    <span>Click to chat on WhatsApp</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-navy-950">Operating Hours</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Cab Bookings & Cabs Dispatch: <strong>24 Hours / 7 Days</strong></p>
                  <p className="text-[11px] text-slate-500">Office Desk: 06:00 AM to 09:30 PM</p>
                </div>
              </div>

            </div>

            {/* Trust badge banner */}
            <div className="bg-gradient-to-r from-brand-600 to-navy-900 text-white rounded-3xl p-5 shadow-lg flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-brand-300 shrink-0" />
              <div className="text-xs">
                <span className="font-bold block text-sm">Govt. Registered Travel Operator</span>
                <span className="text-brand-200">Tamil Nadu Tourism & Commercial Transport Certified</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Booking & Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl shadow-brand-900/5">
            <h3 className="text-xl font-bold text-navy-950 mb-1">
              Send a Booking Inquiry
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Get an instant quote tailored for your family size and preferred vehicle.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-emerald-900">Inquiry Sent Successfully!</h4>
                <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. We have opened your formatted inquiry on WhatsApp. Our Pollachi trip coordinator is reviewing availability.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-bold text-emerald-700 underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Sundaram"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98422 XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Destination */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Select Package / Route</label>
                    <select
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    >
                      <option value="Valparai 40 Hairpins Day Tour">Valparai 40 Hairpins Day Tour</option>
                      <option value="Topslip Safari & Elephant Camp">Topslip Safari & Elephant Camp</option>
                      <option value="Parambikulam Tiger Reserve & Rafting">Parambikulam Tiger Reserve & Rafting</option>
                      <option value="Thirumoorthy & Masaniamman Circuit">Thirumoorthy & Masaniamman</option>
                      <option value="Valparai 2N/3D Mist Retreat">Valparai 2N/3D Mist Retreat</option>
                      <option value="Athirappilly & Munnar 4D Circuit">Athirappilly & Munnar 4D Circuit</option>
                      <option value="Coimbatore Airport Drop/Pickup">Coimbatore Airport Transfer</option>
                      <option value="Custom Outstation Itinerary">Custom Outstation Plan</option>
                    </select>
                  </div>

                  {/* Travel Date */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Travel Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Vehicle */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Preferred Cab</label>
                    <select
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    >
                      <option value="Maruti Dzire / Etios (Sedan 4 Pax)">Maruti Dzire (Sedan 4 Pax)</option>
                      <option value="Maruti Ertiga (Compact SUV 6 Pax)">Maruti Ertiga (Compact SUV 6 Pax)</option>
                      <option value="Toyota Innova Crysta (Royal SUV 7 Pax)">Toyota Innova Crysta (Royal SUV 7 Pax)</option>
                      <option value="Tempo Traveller (14 Pax)">Tempo Traveller (14 Pax)</option>
                      <option value="Force Urbania Coach (17 Pax)">Force Urbania (17 Pax)</option>
                    </select>
                  </div>

                  {/* Passengers */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Number of Passengers</label>
                    <select
                      value={formData.passengers}
                      onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                      className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    >
                      <option value="1-2 Persons (Couple / Solo)">1-2 Persons (Couple / Solo)</option>
                      <option value="3-4 Persons (Small Family)">3-4 Persons (Small Family)</option>
                      <option value="5-7 Persons (Family Group)">5-7 Persons (Family Group)</option>
                      <option value="8-14 Persons (Group Outing)">8-14 Persons (Group Outing)</option>
                      <option value="15+ Persons (Large Bus)">15+ Persons (Large Bus)</option>
                    </select>
                  </div>
                </div>

                {/* Additional Note */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Special Requests / Pickup Address</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Please arrange pickup from Coimbatore Airport terminal 1 at 8:00 AM..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-900 focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 hover:from-brand-700 hover:to-brand-700 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send Inquiry on WhatsApp & Get Instant Quote</span>
                  </button>
                </div>

                <p className="text-[11px] text-center text-slate-400">
                  🔒 We respect your privacy. No spam. Instant direct quote from local Pollachi desk.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
