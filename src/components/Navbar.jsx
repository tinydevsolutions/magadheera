import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Compass, 
  Car,
  Phone,
  FileText,
  Mountain,
  Navigation,
  Users,
  MapPin
} from 'lucide-react';
import { DISPLAY_PHONE, getDirectCallLink } from '../utils/whatsapp';

export default function Navbar({ onOpenBookingModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Tour Packages', path: '/packages' },
    { label: 'Cab Tariff & Fleet', path: '/tariff' },
    { label: '40 Hairpins Guide', path: '/valparai-guide' },
    { label: 'Routes & Distance', path: '/routes' },
    { label: 'Drivers & Team', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Main Navigation Bar */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'glass-nav shadow-lg py-2.5' 
          : 'bg-white/98 backdrop-blur-md shadow-sm py-3.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-brand-400 flex items-center justify-center text-white shadow-md shadow-brand-500/30 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-navy-950">
                  MAGADHEERA
                </span>
                <span className="bg-brand-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">
                  POLLACHI
                </span>
              </div>
              <p className="text-[10px] font-semibold text-amber-700 tracking-wide -mt-0.5">
                மகாதீரா • கொங்கு மண்ணின் விருந்தோம்பல் & Cabs
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-xs font-bold transition-all py-1.5 relative ${
                    isActive 
                      ? 'text-brand-600 after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-600' 
                      : 'text-slate-700 hover:text-brand-600 after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-600 hover:after:w-full after:transition-all'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Action CTA: Only Book a Cab on Desktop */}
          <div className="hidden xl:flex items-center gap-3">
            <button
              onClick={() => onOpenBookingModal({ serviceType: "Direct Cab Booking" })}
              className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 rounded-xl transition-all shadow-md shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 cursor-pointer"
            >
              <Car className="w-4 h-4" />
              <span>Book a Cab</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:text-brand-600 hover:bg-brand-50 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl backdrop-blur-lg animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2 pb-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-brand-50 border-brand-300 text-brand-700 font-bold'
                        : 'bg-slate-50 border-slate-100 text-slate-800 hover:bg-brand-50'
                    }`
                  }
                >
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal({ serviceType: "Direct Cab Booking" });
                }}
                className="btn-shine w-full py-3 bg-brand-600 text-white font-bold rounded-xl text-center flex items-center justify-center gap-2 shadow-md shadow-brand-500/30 text-xs"
              >
                <Car className="w-4 h-4" />
                <span>Instant Cab Booking</span>
              </button>

              <a
                href={getDirectCallLink()}
                className="w-full py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl text-center flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Phone className="w-3.5 h-3.5 text-brand-400" />
                <span>Call Helpline ({DISPLAY_PHONE})</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
