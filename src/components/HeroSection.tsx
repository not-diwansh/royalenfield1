import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { ColorOption } from '../types';

interface HeroSectionProps {
  selectedColor: ColorOption;
  onOpenTestRide: () => void;
  onOpenExperience: () => void;
  onExploreBike: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenExperience,
  onExploreBike,
}) => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[85vh] flex flex-col justify-between pt-[130px] pb-12 px-6 xl:px-[120px] bg-black text-left overflow-hidden"
    >
      {/* MAIN HERO CONTENT CONTAINER - FAR LEFT ALIGNED FOR RIGHT-SIDE 3D SPACE */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-10">
        
        {/* LEFT COLUMN: Contains badge, title, description, and buttons (takes up 7 columns on desktop) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-8">
          
          {/* Glass Tagline Badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass-badge text-white/90 text-[11px] font-cinzel tracking-[0.25em] uppercase font-bold border border-white/20 backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            <span>THE ALL-NEW ROADSTER • J-SERIES 349CC</span>
          </div>

          {/* Main Title - HUNTER 350 */}
          <div className="space-y-3 text-left">
            <h1 className="font-cinzel text-6xl sm:text-7xl xl:text-[110px] font-black tracking-tight uppercase text-white leading-[0.9] text-left">
              HUNTER 350
            </h1>
            <p className="font-cinzel text-xl sm:text-3xl text-white font-bold tracking-wider max-w-[700px] text-left">
              BUILT FOR THE STREETS. ENGINEERED FOR FREEDOM.
            </p>
          </div>

          {/* Description */}
          <p className="font-sans text-sm sm:text-base text-[#A0A0A0] leading-relaxed max-w-[600px] font-normal text-left">
            A shot of adrenaline wrapped in an iconic roadster silhouette. Combining tight 17-inch alloy geometry, counterbalanced J-Series torque, and an authoritative exhaust note crafted for pure urban dominance.
          </p>

          {/* Translucent CTA Buttons */}
          <div className="flex flex-wrap items-center justify-start gap-5 pt-2">
            <button
              onClick={onExploreBike}
              className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-outfit text-xs font-extrabold uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center gap-2 group"
            >
              <span>EXPLORE BIKE</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>

            <button
              onClick={onOpenExperience}
              className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/20 backdrop-blur-md font-outfit text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center gap-2 group"
            >
              <Play className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <span>WATCH EXPERIENCE</span>
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: Empty space reserved for 3D element */}
        <div className="hidden lg:block lg:col-span-5" />

      </div>

      {/* BOTTOM OVAL GLASS SPEC METRICS STRIP - LEFT ALIGNED */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto py-4 px-8 rounded-full glass-card border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[#A0A0A0] text-xs font-cinzel tracking-widest uppercase">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-white/60" />
          <span>ROYAL ENFIELD MOTORCYCLES • EST. 1901</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-white font-bold">
          <span>349 CC</span>
          <span className="text-white/30">•</span>
          <span>20.2 BHP</span>
          <span className="text-white/30">•</span>
          <span>27 NM TORQUE</span>
          <span className="text-white/30">•</span>
          <span>181 KG KERB WEIGHT</span>
        </div>
      </div>

    </section>
  );
};

