import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Heart, 
  ShieldCheck, 
  ArrowUp,
  Car,
  Mountain,
  Navigation,
  FileText,
  Users
} from 'lucide-react';
import { 
  DISPLAY_PHONE, 
  SECONDARY_PHONE, 
  EMAIL_ADDRESS, 
  OFFICE_ADDRESS, 
  getDirectCallLink, 
  getWhatsAppLink 
} from '../utils/whatsapp';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-slate-400 text-xs pt-16 pb-12 border-t border-brand-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                MAGADHEERA
              </span>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed">
              Pollachi's premier cab service and holiday tour operator. Specialists in the Valparai 40 Hairpin Bends, Topslip Anamalai Tiger Safari, and Parambikulam eco-tours.
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 text-brand-300 font-semibold text-[11px] border border-brand-500/20">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Govt. Registered Pollachi Operator
              </span>
            </div>
          </div>

          {/* Column 2: Pages & Services */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Compass className="w-4 h-4 text-brand-400" />
              Explore Pages
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'Tour Packages & Itineraries', path: '/packages' },
                { name: 'Official Cab Tariff & Fleet', path: '/tariff' },
                { name: '40 Hairpins & Sightseeing', path: '/valparai-guide' },
                { name: 'Route Distance & Checkposts', path: '/routes' },
                { name: 'Our Drivers & Story', path: '/about' },
                { name: 'Contact & Office Location', path: '/contact' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link 
                    to={item.path} 
                    className="hover:text-brand-300 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-brand-500">›</span>
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular Taxi Routes */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Mountain className="w-4 h-4 text-brand-400" />
              Popular Taxi Routes
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Pollachi to Valparai 40 Bends', path: '/routes' },
                { name: 'Coimbatore Airport to Valparai Taxi', path: '/routes' },
                { name: 'Topslip Tiger Safari Packages', path: '/packages' },
                { name: 'Parambikulam Tiger Reserve Cabs', path: '/packages' },
                { name: 'Thirumoorthy & Aliyar Dam Tour', path: '/packages' },
                { name: 'Valparai to Athirappilly Route', path: '/routes' }
              ].map((route, idx) => (
                <li key={idx}>
                  <Link 
                    to={route.path} 
                    className="hover:text-brand-300 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-brand-500">›</span>
                    <span>{route.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-4">
              Direct Contact
            </h4>
            
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
              <span className="text-slate-300 leading-snug">{OFFICE_ADDRESS}</span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <Phone className="w-4 h-4 text-brand-400 shrink-0" />
              <a href={getDirectCallLink()} className="text-white font-bold hover:text-brand-300">
                {DISPLAY_PHONE}
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <a 
                href={getWhatsAppLink({ serviceType: "Footer Contact" })} 
                target="_blank" 
                rel="noreferrer"
                className="text-emerald-400 font-semibold hover:underline"
              >
                Instant WhatsApp Booking
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Magadheera Tours & Travels, Pollachi. All rights reserved.
          </div>
          
          <div className="flex items-center gap-4">
            <span>GST & Tourism Licensed</span>
            <span>•</span>
            <span>Zero Plastic Zone Compliant</span>
            <span>•</span>
            <span className="text-brand-400 font-medium">Crafted with precision for Pollachi Travelers</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
