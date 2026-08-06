import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GALLERY_ITEMS } from '../../data/mockData';
import { LightboxModal } from './LightboxModal';
import { Camera, Maximize2, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'gaming' | 'cafe' | 'events' | 'tournaments'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'gaming', label: 'Gaming Setups' },
    { id: 'cafe', label: 'Café & Lounge' },
    { id: 'tournaments', label: 'Tournaments' },
    { id: 'events', label: 'Events & Pods' },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5 text-[#E10600]" />
            <span>ARENA TOUR & HIGHLIGHTS</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            ARENA <span className="text-[#E10600] text-glow-red">GALLERY</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Take a visual tour inside NEXUS Gaming Arena. Check out our RGB rigs, PS5 lounges, barista coffee bar, and tournament crowds.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto bg-[#171717]/80 p-2 rounded-2xl border border-white/10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-72 rounded-2xl overflow-hidden bg-black border border-white/10 hover:border-[#E10600] cursor-pointer shadow-lg hover:shadow-[0_15px_30px_rgba(225,6,0,0.3)] transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
              />

              {/* Hover Dark Overlay & Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-[#E10600] text-white font-heading font-black text-[10px] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Maximize2 className="w-4 h-4 text-[#E10600]" />
                  </div>
                </div>

                <div className="space-y-1 transform group-hover:translate-y-0 translate-y-2 transition-transform">
                  <h3 className="font-heading font-black text-lg text-white uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-xs line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </section>
  );
};
