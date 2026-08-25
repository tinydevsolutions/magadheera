import React from 'react';
import { Camera, Heart, MapPin, Sparkles, Smile, Star } from 'lucide-react';

export default function PolaroidMemories() {
  const polaroids = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=600&q=80",
      caption: "Misty sunrise at Hairpin #4 with Captain Senthil!",
      traveler: "The Sundaram Family, Chennai",
      date: "Jan 2026",
      rotation: "-rotate-2"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80",
      caption: "Kozhikamuthi Kumki elephants morning feeding 🐘",
      traveler: "Priya & Friends, Bangalore",
      date: "Feb 2026",
      rotation: "rotate-2"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
      caption: "Pebble bathing fun at Koolangal crystal river 💦",
      traveler: "Ramesh & Kids, Hyderabad",
      date: "Dec 2025",
      rotation: "-rotate-1"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80",
      caption: "Athirappilly roaring falls - Bahubali vibes! 🌊",
      traveler: "Karthik Raja & Gang, Coimbatore",
      date: "Jan 2026",
      rotation: "rotate-3"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-100/70 relative overflow-hidden border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-xs border border-amber-200 mb-3">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            Unfiltered Vacation Memories
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Moments Shared by Our Travelers
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Every trip with Magadheera Tours becomes a treasured family memory. Here are snapshots shared directly by our happy holidaymakers.
          </p>
        </div>

        {/* Polaroid Snapshots Board */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {polaroids.map((p) => (
            <div
              key={p.id}
              className={`bg-white p-3.5 pb-5 rounded-2xl shadow-xl hover:shadow-2xl border border-slate-200 transition-all duration-300 transform hover:-translate-y-2 hover:rotate-0 ${p.rotation} group`}
            >
              {/* Top Pin/Tape aesthetic */}
              <div className="w-8 h-3 bg-amber-200/80 mx-auto -mt-5 mb-2 rounded-sm shadow-sm opacity-80 group-hover:bg-amber-300"></div>

              {/* Photo */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-3 relative">
                <img
                  src={p.image}
                  alt={p.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Handwritten style caption */}
              <div className="px-1 text-center">
                <p className="font-display font-semibold text-sm text-navy-950 leading-snug">
                  "{p.caption}"
                </p>
                <div className="text-[11px] text-slate-500 mt-2 flex items-center justify-center gap-1.5 font-medium">
                  <MapPin className="w-3 h-3 text-brand-500" />
                  <span>{p.traveler}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-400">{p.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
