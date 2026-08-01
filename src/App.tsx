import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpecsSection } from './components/SpecsSection';
import { ColorwaysSection } from './components/ColorwaysSection';
import { FeaturesSection } from './components/FeaturesSection';
import { GallerySection } from './components/GallerySection';
import { HeritageSection } from './components/HeritageSection';
import { FaqSection } from './components/FaqSection';
import { ExperienceModal } from './components/ExperienceModal';
import { TestRideModal } from './components/TestRideModal';
import { Footer } from './components/Footer';

import { hunterColorways } from './data/hunterData';
import { ColorOption } from './types';

export default function App() {
  const [selectedColor] = useState<ColorOption>(hunterColorways[0]);
  const [activeSection, setActiveSection] = useState<string>('hero');
  
  const [isTestRideOpen, setIsTestRideOpen] = useState<boolean>(false);
  const [isExperienceOpen, setIsExperienceOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'specs', 'colorways', 'features', 'gallery', 'heritage', 'faq'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExploreBike = () => {
    const el = document.getElementById('specs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/30 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* Fixed Oval Glass Navigation Bar */}
      <Navbar
        onOpenTestRide={() => setIsTestRideOpen(true)}
        onOpenExperience={() => setIsExperienceOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Landing Page Content */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection
          selectedColor={selectedColor}
          onOpenTestRide={() => setIsTestRideOpen(true)}
          onOpenExperience={() => setIsExperienceOpen(true)}
          onExploreBike={handleExploreBike}
        />

        {/* 2. Specs & Performance Engine Section */}
        <SpecsSection />

        {/* 3. Colorways Showcase */}
        <ColorwaysSection
          onOpenTestRide={() => setIsTestRideOpen(true)}
        />

        {/* 4. Engineered Features Section */}
        <FeaturesSection
          onOpenTestRide={() => setIsTestRideOpen(true)}
        />

        {/* 5. Street Culture Lightbox Gallery */}
        <GallerySection />

        {/* 6. Heritage & 1901 Legend */}
        <HeritageSection />

        {/* 7. Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenTestRide={() => setIsTestRideOpen(true)}
        onOpenExperience={() => setIsExperienceOpen(true)}
      />

      {/* Interactive Modals */}
      <ExperienceModal
        isOpen={isExperienceOpen}
        onClose={() => setIsExperienceOpen(false)}
        onOpenTestRide={() => setIsTestRideOpen(true)}
      />

      <TestRideModal
        isOpen={isTestRideOpen}
        onClose={() => setIsTestRideOpen(false)}
      />

    </div>
  );
}

