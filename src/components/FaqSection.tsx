import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is the seat height and riding ergonomics of the Hunter 350?',
      a: 'The Hunter 350 features a rider-friendly low seat height of 790mm, paired with an accessible wide handlebar setup and centrally positioned footpegs for effortless flat-foot ground touch and commanding street visibility.'
    },
    {
      q: 'How does the J-Series engine differ from legacy engine platforms?',
      a: 'The 349cc J-Series engine utilizes a primary internal balancer shaft, DOHC architecture, and optimized fuel injection. This counterbalances high-frequency engine vibration while preserving the deep, authoritative Royal Enfield exhaust beat.'
    },
    {
      q: 'Is the Tripper Turn-by-Turn navigation module available?',
      a: 'Yes, the Hunter 350 instrument cluster is equipped to support the Royal Enfield Tripper pod, providing step-by-step Bluetooth direction guidance powered by Google Maps.'
    },
    {
      q: 'What is the fuel economy and tank capacity?',
      a: 'The teardrop fuel tank holds 13.0 Litres of fuel, offering an estimated mileage of 36.2 km/l, providing over 400+ kilometers of continuous urban and highway range.'
    },
    {
      q: 'What braking and safety systems are fitted as standard?',
      a: 'The Hunter 350 comes equipped with dual-channel ABS, featuring a 300mm front disc brake with twin-piston floating calipers and a 270mm rear disc brake for responsive stopping power.'
    }
  ];

  return (
    <section
      id="faq"
      className="relative w-full py-28 px-6 xl:px-[120px] bg-black overflow-hidden text-left"
    >
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3">
          <span className="font-cinzel text-xs tracking-[0.3em] text-white/90 font-bold uppercase flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge border border-white/20">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-cinzel text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight text-left">
            EVERYTHING YOU NEED TO KNOW
          </h2>
          <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed pt-2 text-left">
            Explore key details on licensing, seat height ergonomics, maintenance intervals, and J-Series engine technology.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-4xl text-left">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-card rounded-3xl border border-white/15 bg-white/5 overflow-hidden transition-all text-left"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 sm:p-8 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-cinzel text-lg font-bold text-white uppercase text-left">
                    {faq.q}
                  </span>
                  <div className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 transition-transform ${isOpen ? 'rotate-180 bg-white/20' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0 text-left border-t border-white/10">
                    <p className="font-sans text-sm text-[#A0A0A0] leading-relaxed pt-4 text-left">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
