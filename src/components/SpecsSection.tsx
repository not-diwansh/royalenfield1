import React, { useState } from 'react';
import { Gauge, Zap, Fuel, Shield, Compass, ChevronRight } from 'lucide-react';
import { hunterSpecs } from '../data/hunterData';

export const SpecsSection: React.FC = () => {
  const [activeSpecId, setActiveSpecId] = useState<string>('engine');
  const activeSpec = hunterSpecs.find((s) => s.id === activeSpecId) || hunterSpecs[0];

  const getSpecIcon = (id: string) => {
    switch (id) {
      case 'engine':
        return <Gauge className="w-6 h-6 text-white" />;
      case 'power':
      case 'torque':
        return <Zap className="w-6 h-6 text-white" />;
      case 'mileage':
      case 'fuel':
        return <Fuel className="w-6 h-6 text-white" />;
      default:
        return <Shield className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section
      id="specs"
      className="relative w-full py-28 px-6 xl:px-[120px] bg-black overflow-hidden text-left"
    >
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3">
          <span className="font-cinzel text-xs tracking-[0.3em] text-white/90 font-bold uppercase flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge border border-white/20">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            TECHNICAL SPECIFICATIONS
          </span>
          <h2 className="font-cinzel text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight text-left">
            J-SERIES PERFORMANCE POWERHOUSE
          </h2>
          <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed pt-2 text-left">
            Counterbalanced 349cc single-cylinder architecture engineered specifically for low-end torque responsiveness and signature Royal Enfield thump.
          </p>
        </div>

        {/* Interactive Specs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* Spec Cards Selector (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {hunterSpecs.map((spec) => {
              const isActive = spec.id === activeSpecId;
              return (
                <button
                  key={spec.id}
                  onClick={() => setActiveSpecId(spec.id)}
                  className={`glass-card p-6 rounded-3xl border transition-all duration-300 text-left flex flex-col justify-between cursor-pointer space-y-4 ${
                    isActive
                      ? 'bg-white/10 border-white/40 shadow-xl'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                    {getSpecIcon(spec.id)}
                  </div>
                  <div>
                    <span className="font-cinzel text-[10px] text-[#A0A0A0] font-bold uppercase tracking-widest block mb-1">
                      {spec.label}
                    </span>
                    <span className="font-cinzel text-2xl font-black text-white block">
                      {spec.value}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Spec Deep-Dive Highlight Box (5 cols) */}
          <div className="lg:col-span-5 glass-card p-8 sm:p-10 rounded-3xl border border-white/15 bg-white/5 flex flex-col justify-between text-left relative overflow-hidden">
            <div className="space-y-6 relative z-10 text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 font-cinzel text-[10px] text-white font-bold uppercase tracking-widest">
                <span>ACTIVE FEATURE FOCUS</span>
              </div>

              <div className="text-left space-y-2">
                <h3 className="font-cinzel text-3xl font-extrabold text-white uppercase text-left">
                  {activeSpec.label}
                </h3>
                <div className="font-cinzel text-5xl font-black text-white text-left">
                  {activeSpec.value}
                </div>
                <p className="font-cinzel text-xs text-[#A0A0A0] font-bold uppercase tracking-wider text-left pt-1">
                  {activeSpec.unit}
                </p>
              </div>

              <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed text-left">
                {activeSpec.description}
              </p>

              {/* Progress visual bar */}
              <div className="space-y-2 pt-4 text-left">
                <div className="flex justify-between text-xs font-cinzel text-[#A0A0A0]">
                  <span>EFFICIENCY INDEX</span>
                  <span className="text-white font-bold">OPTIMIZED</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full w-[88%] transition-all duration-500" />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
