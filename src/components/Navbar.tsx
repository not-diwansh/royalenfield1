import React, { useState, useEffect } from 'react';
import { Volume2, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenTestRide: () => void;
  onOpenExperience: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTestRide,
  onOpenExperience,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-4 left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-8 xl:px-[120px] flex items-center justify-between ${
        isScrolled ? '-translate-y-28 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div
        className={`w-full max-w-[1440px] mx-auto h-[72px] px-6 sm:px-8 rounded-full transition-all duration-500 flex items-center justify-between ${
          isScrolled
            ? 'glass-card bg-black/80 border border-white/15 shadow-2xl backdrop-blur-2xl'
            : 'glass-card bg-black/40 border border-white/10 backdrop-blur-xl'
        }`}
      >
        {/* LEFT: Royal Enfield Brand Mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="flex flex-col text-left">
            <span className="font-cinzel text-lg sm:text-xl font-black text-white tracking-[0.22em] group-hover:text-white/80 transition-colors uppercase leading-none">
              ROYAL ENFIELD
            </span>
            <span className="font-cinzel text-[10px] text-[#A0A0A0] tracking-[0.3em] uppercase font-bold mt-1">
              HUNTER 350
            </span>
          </div>
        </a>

        {/* CENTER: Oval Glass Navigation Pills */}
        <div className="hidden xl:flex items-center gap-1.5 p-1.5 rounded-full glass-pill border border-white/10 bg-white/5 font-cinzel text-xs text-[#A0A0A0] font-bold tracking-[0.12em] uppercase">
          <button
            onClick={() => scrollToSection('hero')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
              activeSection === 'hero'
                ? 'bg-white/20 text-white border border-white/30'
                : 'hover:text-white hover:bg-white/10'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection('specs')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
              activeSection === 'specs'
                ? 'bg-white/20 text-white border border-white/30'
                : 'hover:text-white hover:bg-white/10'
            }`}
          >
            Specs
          </button>

          <button
            onClick={() => scrollToSection('colorways')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
              activeSection === 'colorways'
                ? 'bg-white/20 text-white border border-white/30'
                : 'hover:text-white hover:bg-white/10'
            }`}
          >
            Colorways
          </button>

          <button
            onClick={() => scrollToSection('features')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
              activeSection === 'features'
                ? 'bg-white/20 text-white border border-white/30'
                : 'hover:text-white hover:bg-white/10'
            }`}
          >
            Features
          </button>

          <button
            onClick={() => scrollToSection('gallery')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
              activeSection === 'gallery'
                ? 'bg-white/20 text-white border border-white/30'
                : 'hover:text-white hover:bg-white/10'
            }`}
          >
            Gallery
          </button>

          <button
            onClick={() => scrollToSection('heritage')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
              activeSection === 'heritage'
                ? 'bg-white/20 text-white border border-white/30'
                : 'hover:text-white hover:bg-white/10'
            }`}
          >
            Heritage
          </button>

          <button
            onClick={onOpenExperience}
            className="px-4 py-2 rounded-full transition-all cursor-pointer text-white/90 hover:text-white hover:bg-white/10 flex items-center gap-1.5"
          >
            <Volume2 className="w-3.5 h-3.5 text-white/80" />
            <span>Sound</span>
          </button>
        </div>

        {/* RIGHT: Book Test Ride Button (Translucent Oval Pill) */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={onOpenTestRide}
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-outfit text-xs font-extrabold uppercase tracking-[0.18em] cursor-pointer flex items-center gap-2 group transition-all"
          >
            <span>BOOK TEST RIDE</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-6 top-24 bg-black/95 border border-white/15 rounded-3xl p-6 flex flex-col gap-4 text-left font-outfit text-sm uppercase tracking-widest backdrop-blur-2xl shadow-2xl z-50 animate-fade-in">
          <button onClick={() => scrollToSection('hero')} className="text-left text-white py-2 px-4 rounded-xl hover:bg-white/10">
            Home
          </button>
          <button onClick={() => scrollToSection('features')} className="text-left text-white/80 hover:text-white py-2 px-4 rounded-xl hover:bg-white/10">
            Features
          </button>
          <button onClick={onOpenExperience} className="text-left text-white py-2 px-4 rounded-xl hover:bg-white/10 flex items-center gap-2">
            <Volume2 className="w-4 h-4" />
            <span>Sound Experience</span>
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTestRide();
            }}
            className="w-full py-3.5 mt-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-center uppercase tracking-widest text-xs transition-all"
          >
            BOOK TEST RIDE
          </button>
        </div>
      )}
    </nav>
  );
};

