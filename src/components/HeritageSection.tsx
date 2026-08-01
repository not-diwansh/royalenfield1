import React from 'react';
import { ShieldCheck, Award, Flame, Cpu, Globe } from 'lucide-react';

export const HeritageSection: React.FC = () => {
  const heritageMilestones = [
    {
      year: '1901',
      title: 'THE PIONEERING ERA',
      description: 'Royal Enfield produces its first motorcycle in Redditch, England, establishing the world’s longest continuous motorcycle manufacturing heritage.'
    },
    {
      year: '1955',
      title: 'INDIAN SUB-CONTINENT LEGEND',
      description: 'Production moves to Chennai, India, forging the iconic Bullet 350 that conquered the Himalayas and extreme terrains.'
    },
    {
      year: '2022',
      title: 'J-SERIES ENGINE ERA',
      description: 'Introduction of the advanced counterbalanced air-oil cooled single-cylinder platform delivering refined torque and modern reliability.'
    },
    {
      year: '2026',
      title: 'THE HUNTER 350 REVOLUTION',
      description: 'Redefining street roadster agility for global urban riders with 17-inch alloy dynamics and pure mechanical soul.'
    }
  ];

  return (
    <section
      id="heritage"
      className="relative w-full py-28 px-6 xl:px-[120px] bg-black overflow-hidden text-left"
    >
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3">
          <span className="font-cinzel text-xs tracking-[0.3em] text-white/90 font-bold uppercase flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge border border-white/20">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            PURE MOTORCYCLING • EST. 1901
          </span>
          <h2 className="font-cinzel text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight text-left">
            MADE LIKE A GUN. BUILT TO LAST.
          </h2>
          <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed pt-2 text-left">
            Over 125 years of continuous craftsmanship, uniting authentic metal engineering with next-generation counterbalanced J-Series technology.
          </p>
        </div>

        {/* Milestone Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {heritageMilestones.map((m) => (
            <div
              key={m.year}
              className="glass-card p-8 rounded-3xl border border-white/15 bg-white/5 space-y-4 text-left hover:border-white/30 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3 text-left">
                <span className="font-cinzel text-3xl font-black text-white text-left block">
                  {m.year}
                </span>
                <h3 className="font-cinzel text-sm text-white font-extrabold uppercase tracking-wide text-left">
                  {m.title}
                </h3>
                <p className="font-sans text-xs text-[#A0A0A0] leading-relaxed text-left">
                  {m.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-[10px] font-cinzel text-white/60 uppercase tracking-widest text-left">
                <ShieldCheck className="w-3.5 h-3.5 text-white/80" />
                <span>ORIGINAL HERITAGE</span>
              </div>
            </div>
          ))}
        </div>

        {/* Callout Card */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-white/15 bg-white/5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-left">
          <div className="space-y-2 text-left">
            <h4 className="font-cinzel text-2xl sm:text-3xl text-white font-bold uppercase tracking-tight text-left">
              125 YEARS OF MOTORCYCLING LEGACY
            </h4>
            <p className="font-sans text-xs sm:text-sm text-[#A0A0A0] max-w-2xl text-left">
              Every Hunter 350 carries the DNA of legendary road-going endurance, built to deliver timeless character across every urban journey.
            </p>
          </div>
          <div className="flex items-center gap-3 font-cinzel text-xs text-white font-bold uppercase tracking-widest bg-white/10 px-6 py-4 rounded-full border border-white/20">
            <Award className="w-5 h-5 text-white" />
            <span>GLOBAL FLAGSHIP WARRANTY</span>
          </div>
        </div>

      </div>
    </section>
  );
};
