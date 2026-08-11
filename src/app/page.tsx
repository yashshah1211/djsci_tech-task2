'use client';

import React, { useState, useEffect } from 'react';
import BackgroundCanvas from '@/components/BackgroundCanvas';
import CustomCursor from '@/components/CustomCursor';
import ScanlineOverlay from '@/components/ScanlineOverlay';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import TracksSection from '@/components/TracksSection';
import PrizeSection from '@/components/PrizeSection';
import TimelineSection from '@/components/TimelineSection';
import JudgesSection from '@/components/JudgesSection';
import SponsorsSection from '@/components/SponsorsSection';
import RulesSection from '@/components/RulesSection';
import FAQSection from '@/components/FAQSection';
import ArcadeEasterEgg from '@/components/ArcadeEasterEgg';
import RegisterModal from '@/components/RegisterModal';
import Footer from '@/components/Footer';
import { soundFx } from '@/lib/audio';

export default function Home() {
  const [registerModalOpen, setRegisterModalOpen] = useState<boolean>(false);
  const [preselectedTrackId, setPreselectedTrackId] = useState<string | undefined>(undefined);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [scanlinesEnabled, setScanlinesEnabled] = useState<boolean>(true);
  const [customCursorEnabled, setCustomCursorEnabled] = useState<boolean>(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [theme]);

  const handleToggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenRegisterWithTrack = (trackId: string) => {
    setPreselectedTrackId(trackId);
    setRegisterModalOpen(true);
  };

  return (
    <main className="relative min-h-screen bg-[#07090e] text-slate-100 overflow-x-hidden selection:bg-[#00f0ff] selection:text-[#07090e] transition-colors duration-300">
      
      {/* Background Interactive Matrix Particle Physics Canvas */}
      <BackgroundCanvas theme={theme} />

      {/* Retro CRT Scanline Overlay */}
      <ScanlineOverlay enabled={scanlinesEnabled} />

      {/* Futuristic Reticle Custom Cursor */}
      <CustomCursor enabled={customCursorEnabled} />

      {/* Sticky Navigation Header */}
      <Navbar
        onOpenRegister={() => {
          setPreselectedTrackId(undefined);
          setRegisterModalOpen(true);
        }}
        isMuted={isMuted}
        onToggleSound={handleToggleSound}
        scanlinesEnabled={scanlinesEnabled}
        onToggleScanlines={() => setScanlinesEnabled(!scanlinesEnabled)}
        customCursorEnabled={customCursorEnabled}
        onToggleCustomCursor={() => setCustomCursorEnabled(!customCursorEnabled)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Sections */}
      <div className="relative z-10">
        <Hero
          onOpenRegister={() => {
            setPreselectedTrackId(undefined);
            setRegisterModalOpen(true);
          }}
        />

        <AboutSection />

        <TracksSection onSelectTrack={handleOpenRegisterWithTrack} />

        <PrizeSection
          onOpenRegister={() => {
            setPreselectedTrackId(undefined);
            setRegisterModalOpen(true);
          }}
        />

        <TimelineSection />

        <JudgesSection />

        <SponsorsSection />

        <RulesSection />

        <FAQSection />

        <ArcadeEasterEgg />
      </div>

      {/* Team Registration Multi-step Modal */}
      <RegisterModal
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
        preselectedTrackId={preselectedTrackId}
      />

      {/* Footer */}
      <Footer
        onOpenRegister={() => {
          setPreselectedTrackId(undefined);
          setRegisterModalOpen(true);
        }}
      />

    </main>
  );
}
