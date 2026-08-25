import React from 'react';
import { CloudRain, Sun, ShieldCheck, Clock, Compass, AlertCircle, Sparkles } from 'lucide-react';

export default function WeatherStatusBar() {
  return (
    <div className="bg-gradient-to-r from-navy-950 via-brand-950 to-navy-900 border-b border-brand-800/40 text-slate-300 text-xs py-2.5 px-4 overflow-x-auto scrollbar-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 min-w-max">
        
        {/* Left: Weather live readings */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-bold text-white uppercase text-[11px] tracking-wider">Live Status:</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-full text-[11px] text-white border border-white/15">
            <CloudRain className="w-3.5 h-3.5 text-brand-300" />
            <span className="font-bold">Valparai Hills:</span>
            <span className="text-brand-200">18°C • Cool Mist</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-full text-[11px] text-white border border-white/15">
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-bold">Pollachi Town:</span>
            <span className="text-amber-200">26°C • Clear Skies</span>
          </div>
        </div>

        {/* Right: Checkpost & Safari Timings */}
        <div className="flex items-center gap-4 text-[11px]">
          <div className="flex items-center gap-1.5 text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-full border border-emerald-400/30">
            <Clock className="w-3 h-3 text-emerald-400" />
            <span className="font-semibold">Aliyar Checkpost: <strong>Open (6 AM - 6 PM)</strong></span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-brand-200 bg-brand-500/15 px-2.5 py-1 rounded-full border border-brand-400/30">
            <ShieldCheck className="w-3 h-3 text-brand-400" />
            <span>Topslip Safari: <strong>Regular Drives Active</strong></span>
          </div>
        </div>

      </div>
    </div>
  );
}
