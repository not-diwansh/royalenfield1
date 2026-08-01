import React, { useState } from 'react';
import { hunterGallery } from '../data/hunterData';
import { GalleryItem } from '../types';
import { Compass, Shield, Zap, Gauge, Sparkles, ChevronRight, X } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Design', 'Cockpit', 'Performance', 'Colorways'];

  const filteredItems =
    activeCategory === 'All'
      ? hunterGallery
      : hunterGallery.filter((item) => item.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Cockpit':
        return <Gauge className="w-8 h-8 text-white" />;
      case 'Performance':
        return <Zap className="w-8 h-8 text-white" />;
      case 'Design':
        return <Compass className="w-8 h-8 text-white" />;
      default:
        return <Sparkles className="w-8 h-8 text-white" />;
    }
  };

  return (
    <section
      id="gallery"
      className="relative w-full py-28 px-6 xl:px-[120px] bg-black overflow-hidden text-left"
    >
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3">
          <span className="font-cinzel text-xs tracking-[0.3em] text-white/90 font-bold uppercase flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge border border-white/20">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            STREET CULTURE & ENGINEERING
          </span>
          <h2 className="font-cinzel text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight text-left">
            HUNTER 350 SHOWCASE
          </h2>
          <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed pt-2 text-left">
            Explore the urban roadster geometry, precision cockpit controls, and dynamic street performance specs.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-start gap-3 text-left">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full glass-card border font-cinzel text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white/20 border-white text-white shadow-lg'
                    : 'bg-white/5 border-white/10 text-[#A0A0A0] hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Typographic & Icon Graphic Grid (No images) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative glass-card p-8 rounded-3xl border border-white/15 bg-white/5 cursor-pointer flex flex-col justify-between transition-all duration-300 hover:border-white/35 min-h-[300px]"
            >
              <div className="space-y-6 text-left">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span className="font-cinzel text-[10px] text-white/60 uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    {item.category}
                  </span>
                </div>

                <div className="space-y-2 text-left pt-2">
                  <h3 className="font-cinzel text-xl text-white font-extrabold uppercase tracking-tight text-left">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#A0A0A0] leading-relaxed text-left">
                    {item.caption}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-cinzel text-white/80 uppercase tracking-widest text-left">
                <span>SPEC DETAIL</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Feature Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-2xl text-left">
          <div className="relative max-w-2xl w-full glass-card rounded-3xl p-8 sm:p-10 border border-white/20 bg-black/90 space-y-6 text-left">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
              {getCategoryIcon(selectedItem.category)}
            </div>

            <div className="space-y-3 text-left">
              <span className="font-cinzel text-xs text-white/60 uppercase font-bold tracking-widest block text-left">
                {selectedItem.category} • ENGINEERING HIGHLIGHT
              </span>
              <h3 className="font-cinzel text-3xl text-white font-extrabold uppercase text-left">
                {selectedItem.title}
              </h3>
              <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed text-left">
                {selectedItem.caption}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-left font-cinzel text-xs">
              <div className="flex justify-between text-[#A0A0A0]">
                <span>CATEGORY</span>
                <span className="text-white font-bold">{selectedItem.category}</span>
              </div>
              <div className="flex justify-between text-[#A0A0A0]">
                <span>PLATFORM</span>
                <span className="text-white font-bold">ROYAL ENFIELD HUNTER 350</span>
              </div>
              <div className="flex justify-between text-[#A0A0A0]">
                <span>STATUS</span>
                <span className="text-white font-bold">FACTORY FITTED</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
