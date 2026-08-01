import React from 'react';
import { Compass, Zap, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { hunterFeatures } from '../data/hunterData';

interface FeaturesSectionProps {
  onOpenTestRide: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onOpenTestRide }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass className="w-7 h-7 text-white" />;
      case 'Zap':
        return <Zap className="w-7 h-7 text-white" />;
      case 'Shield':
        return <Shield className="w-7 h-7 text-white" />;
      default:
        return <Sparkles className="w-7 h-7 text-white" />;
    }
  };

  return (
    <section
      id="features"
      className="relative w-full py-28 px-6 xl:px-[120px] bg-black overflow-hidden text-left"
    >
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Section Header - Left Aligned */}
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3">
          <span className="font-cinzel text-xs tracking-[0.3em] text-white/90 font-bold uppercase flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge border border-white/20">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            ENGINEERED EXCELLENCE
          </span>
          <h2 className="font-cinzel text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight text-left">
            CRAFTED FOR URBAN MASTERY
          </h2>
          <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed pt-2 text-left">
            Every contour and component of the Hunter 350 has been purposefully designed to harmonise tactile street agility with legendary Royal Enfield durability.
          </p>
        </div>

        {/* 3 Premium Oval Glassmorphism Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {hunterFeatures.map((feature) => (
            <div
              key={feature.id}
              className="group relative glass-card p-8 sm:p-10 rounded-3xl border border-white/15 hover:border-white/35 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer text-left"
            >
              <div className="space-y-6 relative z-10 text-left">
                {/* Rounded Oval Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/30 transition-all duration-300">
                  {getIcon(feature.iconName)}
                </div>

                {/* Feature Highlight Pill Badge */}
                <span className="inline-block font-cinzel text-[11px] text-white font-bold uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
                  {feature.highlight}
                </span>

                {/* Title & Subtitle */}
                <div className="text-left">
                  <h3 className="font-cinzel text-xl text-white font-bold tracking-tight mb-1 text-left">
                    {feature.title}
                  </h3>
                  <p className="font-cinzel text-xs text-[#A0A0A0] font-semibold tracking-wider uppercase mb-3 text-left">
                    {feature.subtitle}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-[#A0A0A0] leading-relaxed text-left">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="pt-8 border-t border-white/10 flex items-center justify-between text-xs font-cinzel text-white/80 tracking-widest uppercase relative z-10 group-hover:text-white transition-colors mt-6">
                <span>Learn Engineering</span>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 text-white transition-colors">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Callout Glass Banner - Left Aligned */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-white/15 bg-white/5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-left">
          <div className="space-y-2 text-left">
            <h4 className="font-cinzel text-2xl sm:text-3xl text-white font-bold uppercase tracking-tight text-left">
              TAKE THE HUNTER 350 ON YOUR OWN STREETS
            </h4>
            <p className="font-sans text-xs sm:text-sm text-[#A0A0A0] max-w-2xl text-left">
              Experience the lightweight chassis and counterbalanced J-Series torque firsthand at an authorized Royal Enfield flagship store.
            </p>
          </div>

          <button
            onClick={onOpenTestRide}
            className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-cinzel text-xs font-extrabold uppercase tracking-[0.2em] transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            BOOK PRIVATE TEST RIDE
          </button>
        </div>

      </div>
    </section>
  );
};

