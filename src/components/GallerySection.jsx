import React, { useState } from 'react';
import { Camera, MapPin, X, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GallerySection({ onOpenBookingModal }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const photos = [
    {
      id: 1,
      title: "Valparai 40-Hairpins Tea Mist",
      location: "Valparai Plateau (3,500 ft)",
      category: "Hill Station",
      image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80",
      caption: "Endless emerald tea carpets shrouded in morning mountain mist."
    },
    {
      id: 2,
      title: "Topslip Kumki Elephant Sanctuary",
      location: "Anamalai Tiger Reserve",
      category: "Wildlife",
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80",
      caption: "Heritage Kumki elephants bathing in the morning forest streams."
    },
    {
      id: 3,
      title: "Sholayar Dam & Reservoir",
      location: "Valparai (Asia's 2nd Deepest)",
      category: "Reservoir & Dam",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      caption: "Tranquil deep-water reservoir surrounded by evergreen mountain peaks."
    },
    {
      id: 4,
      title: "Athirappilly 'Niagara of India'",
      location: "Malakkappara Forest Route",
      category: "Waterfalls",
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
      caption: "Thunderous 80-foot natural waterfall nestled in deep rainforests."
    },
    {
      id: 5,
      title: "Aliyar Dam & Foothills Park",
      location: "Pollachi Foothills",
      category: "Lakes & Gardens",
      image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
      caption: "Scenic reservoir and lush recreational park at the entrance of the ghats."
    },
    {
      id: 6,
      title: "Sethumadai Coconut Countryside",
      location: "Pollachi Rural Circuit",
      category: "Agri Tourism",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      caption: "Millions of swaying coconut palms lining clean canal countryside roads."
    }
  ];

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 font-bold text-xs border border-brand-200 mb-3">
            <Camera className="w-3.5 h-3.5 text-brand-600" />
            Visual Travel Stories
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Glimpses of Pollachi & Valparai
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Real landscapes and wildlife moments captured by travelers during their journeys with Magadheera Cabs.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="card-hover-lift group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md relative"
            >
              <div className="img-zoom-wrapper h-64 sm:h-72 w-full bg-slate-100 relative">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>

                {/* Top Badge */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-navy-950 font-bold text-[10px] px-2.5 py-1 rounded-full shadow">
                  {photo.category}
                </span>

                {/* Hover Eye Icon */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-brand-300 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-400" />
                    <span>{photo.location}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold leading-tight group-hover:text-brand-200 transition-colors">
                    {photo.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/90 backdrop-blur-lg flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border border-white/20"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-sm transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-black">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div>
                  <div className="flex items-center gap-2 text-xs text-brand-600 font-bold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{selectedPhoto.location}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-navy-950">
                    {selectedPhoto.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {selectedPhoto.caption}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    onClick={() => {
                      const dest = selectedPhoto.title;
                      setSelectedPhoto(null);
                      onOpenBookingModal({
                        serviceType: "Photo Gallery Inquired Trip",
                        destination: dest
                      });
                    }}
                    className="btn-shine py-3 px-5 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-brand-500/30 transition-all"
                  >
                    <span>Plan Trip to this Spot</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
