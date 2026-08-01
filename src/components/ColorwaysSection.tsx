import React, { useState } from 'react';
import { hunterColorways } from '../data/hunterData';
import { ColorOption } from '../types';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

interface ColorwaysSectionProps {
  onOpenTestRide: () => void;
}

export const ColorwaysSection: React.FC<ColorwaysSectionProps> = ({ onOpenTestRide }) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(hunterColorways[0]);

  return (
    <section
      id="colorways"
      className="relative w-full py-28 px-6 xl:px-[120px] bg-black overflow-hidden text-left"
    >
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3">
          <span className="font-cinzel text-xs tracking-[0.3em] text-white/90 font-bold uppercase flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge border border-white/20">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            PALETTE & FINISHES
          </span>
          <h2 className="font-cinzel text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight text-left">
            EXPLORE THE HUNTER COLORWAYS
          </h2>
          <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed pt-2 text-left">
            From dual-tone Rebel Red to urban Dapper Ash and stealth Tokyo Black, customize your street presence with factory-crafted liveries.
          </p>
        </div>

        {/* Color Switcher Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left: Interactive Controls & Color Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-8">
            
            <div className="space-y-2 text-left">
              <span className="font-cinzel text-xs text-[#A0A0A0] uppercase font-bold tracking-widest text-left block">
                {selectedColor.series}
              </span>
              <h3 className="font-cinzel text-4xl font-extrabold text-white uppercase text-left">
                {selectedColor.name}
              </h3>
            </div>

            <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed text-left">
              {selectedColor.description}
            </p>

            {/* Color Swatch Options */}
            <div className="space-y-4 w-full text-left">
              <span className="font-cinzel text-xs text-white font-bold uppercase tracking-widest text-left block">
                SELECT LIVERY:
              </span>

              <div className="flex flex-wrap items-center gap-4">
                {hunterColorways.map((col) => {
                  const isSelected = col.id === selectedColor.id;
                  return (
                    <button
                      key={col.id}
                      onClick={() => setSelectedColor(col)}
                      className={`flex items-center gap-3 px-5 py-3 rounded-full glass-card border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white/20 border-white text-white shadow-xl'
                          : 'bg-white/5 border-white/15 text-[#A0A0A0] hover:border-white/30'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-white/40 shadow-inner flex items-center justify-center"
                        style={{ backgroundColor: col.hex }}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                      </span>
                      <span className="font-cinzel text-xs font-bold uppercase tracking-wider">
                        {col.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Test Ride Action */}
            <div className="pt-4 text-left">
              <button
                onClick={onOpenTestRide}
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-cinzel text-xs font-extrabold uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center gap-2 group"
              >
                <span>BOOK THIS COLORWAY</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

          {/* Right: Sleek Graphic Swatch Showcase (No raster image) */}
          <div className="lg:col-span-7 glass-card p-8 sm:p-12 rounded-3xl border border-white/15 bg-white/5 flex flex-col justify-between text-left min-h-[380px] sm:min-h-[440px] space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6 text-left">
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-full border border-white/40 shadow-xl"
                  style={{ backgroundColor: selectedColor.hex }}
                />
                <span className="font-cinzel text-lg text-white font-extrabold uppercase">
                  {selectedColor.name}
                </span>
              </div>
              <span className="font-cinzel text-xs text-[#A0A0A0] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                {selectedColor.series}
              </span>
            </div>

            {/* Stylized Roadster Geometry Badge */}
            <div className="space-y-6 text-left my-auto">
              <div className="font-cinzel text-5xl sm:text-7xl font-black text-white/20 uppercase tracking-widest text-left select-none">
                ROYAL ENFIELD
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2 text-left">
                <div className="space-y-1 text-left">
                  <span className="font-cinzel text-[10px] text-[#A0A0A0] uppercase tracking-widest block text-left">
                    FINISH TYPE
                  </span>
                  <span className="font-cinzel text-sm text-white font-bold uppercase text-left block">
                    DUAL TONE GLOSS
                  </span>
                </div>
                <div className="space-y-1 text-left">
                  <span className="font-cinzel text-[10px] text-[#A0A0A0] uppercase tracking-widest block text-left">
                    BADGING
                  </span>
                  <span className="font-cinzel text-sm text-white font-bold uppercase text-left block">
                    3D RE WING EMBLEM
                  </span>
                </div>
                <div className="space-y-1 text-left">
                  <span className="font-cinzel text-[10px] text-[#A0A0A0] uppercase tracking-widest block text-left">
                    ALLOY WHEELS
                  </span>
                  <span className="font-cinzel text-sm text-white font-bold uppercase text-left block">
                    MATTE BLACK 17"
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-cinzel text-white/80 uppercase tracking-widest text-left">
              <span>HUNTER 350 FACTORY EDITION</span>
              <span className="text-white font-bold">{selectedColor.hex}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
