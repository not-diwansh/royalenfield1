import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenTestRide: () => void;
  onOpenExperience: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTestRide, onOpenExperience }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-black py-16 px-6 xl:px-[120px] text-white font-sans relative text-left">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-10 text-left">
        
        {/* Brand Mark - Left Aligned */}
        <div className="flex flex-col items-start text-left space-y-2">
          <span className="font-cinzel text-2xl font-black tracking-[0.25em] text-white uppercase text-left">
            ROYAL ENFIELD
          </span>
          <span className="font-cinzel text-[10px] text-[#A0A0A0] tracking-[0.3em] uppercase font-semibold text-left">
            HUNTER 350 • BUILT FOR THE STREETS
          </span>
        </div>

        {/* Center Links - Left Aligned */}
        <div className="flex flex-wrap items-center justify-start gap-8 font-cinzel text-xs text-[#A0A0A0] font-semibold tracking-[0.18em] uppercase text-left">
          <button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer">
            Home
          </button>
          <button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors cursor-pointer">
            Features
          </button>
          <button onClick={onOpenExperience} className="hover:text-white transition-colors cursor-pointer">
            Sound Experience
          </button>
        </div>

        {/* Right CTA - Left Aligned */}
        <div className="flex flex-wrap items-center gap-6">
          <button
            onClick={onOpenTestRide}
            className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-cinzel text-xs font-bold uppercase tracking-[0.18em] transition-all cursor-pointer flex items-center gap-2 group"
          >
            <span>BOOK TEST RIDE</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <span className="font-cinzel text-[10px] text-[#A0A0A0] tracking-widest uppercase">
            © 2026 ROYAL ENFIELD
          </span>
        </div>

      </div>
    </footer>
  );
};

