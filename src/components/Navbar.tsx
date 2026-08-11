'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Tv, MousePointer, Menu, X, Terminal, ArrowRight, Settings2 } from 'lucide-react';
import { soundFx } from '@/lib/audio';

interface NavbarProps {
  onOpenRegister: () => void;
  isMuted: boolean;
  onToggleSound: () => void;
  scanlinesEnabled: boolean;
  onToggleScanlines: () => void;
  customCursorEnabled: boolean;
  onToggleCustomCursor: () => void;
}

export default function Navbar({
  onOpenRegister,
  isMuted,
  onToggleSound,
  scanlinesEnabled,
  onToggleScanlines,
  customCursorEnabled,
  onToggleCustomCursor,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSettingsPopover, setShowSettingsPopover] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Tracks', href: '#tracks' },
    { label: 'Prizes', href: '#prizes' },
    { label: 'Schedule', href: '#timeline' },
    { label: 'Judges', href: '#judges' },
    { label: 'Rules', href: '#rules' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Arcade', href: '#arcade' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#07090e]/85 border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Clean Modern Logo */}
        <a
          href="#"
          onMouseEnter={() => soundFx.playHover()}
          onClick={() => soundFx.playClick()}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-[#00f0ff] transition-all">
            <Terminal className="w-4 h-4 text-[#00f0ff] group-hover:scale-105 transition-transform" />
          </div>
          <span className="font-mono font-bold text-base text-white tracking-tight">
            CYBER<span className="text-[#00f0ff]">_RUNNER</span>
            <span className="text-[10px] text-slate-500 font-mono ml-1.5">v2.6</span>
          </span>
        </a>

        {/* Floating Pill Nav Bar for Desktop */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/70 border border-slate-800 rounded-full px-3 py-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => soundFx.playClick()}
              className="text-xs font-mono text-slate-400 hover:text-white hover:bg-slate-800/80 px-3 py-1.5 rounded-full transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Toolbar Settings & Primary CTA */}
        <div className="hidden sm:flex items-center gap-3">
          
          {/* Integrated Settings Popover Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowSettingsPopover(!showSettingsPopover);
                soundFx.playClick();
              }}
              title="Display & Audio Preferences"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all flex items-center gap-1.5 text-xs font-mono"
            >
              <Settings2 className="w-4 h-4" />
            </button>

            {showSettingsPopover && (
              <div className="absolute right-0 mt-2 w-52 p-3 rounded-xl cyber-glass border border-slate-800 shadow-2xl space-y-2 font-mono text-xs z-50">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1">Preferences</div>
                
                <button
                  onClick={() => {
                    onToggleSound();
                    soundFx.playClick();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-500" /> : <Volume2 className="w-3.5 h-3.5 text-[#00f0ff]" />}
                    Audio SFX
                  </span>
                  <span className={isMuted ? 'text-slate-500' : 'text-[#00f0ff] font-bold'}>{isMuted ? 'OFF' : 'ON'}</span>
                </button>

                <button
                  onClick={() => {
                    onToggleScanlines();
                    soundFx.playClick();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Tv className={`w-3.5 h-3.5 ${scanlinesEnabled ? 'text-[#00f0ff]' : 'text-slate-500'}`} />
                    CRT Scanlines
                  </span>
                  <span className={scanlinesEnabled ? 'text-[#00f0ff] font-bold' : 'text-slate-500'}>{scanlinesEnabled ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  onClick={() => {
                    onToggleCustomCursor();
                    soundFx.playClick();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MousePointer className={`w-3.5 h-3.5 ${customCursorEnabled ? 'text-[#00f0ff]' : 'text-slate-500'}`} />
                    Custom Cursor
                  </span>
                  <span className={customCursorEnabled ? 'text-[#00f0ff] font-bold' : 'text-slate-500'}>{customCursorEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Primary CTA */}
          <button
            onClick={() => {
              soundFx.playModalOpen();
              onOpenRegister();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="btn-cyber-primary px-4 py-2 rounded-lg text-xs uppercase font-mono font-extrabold tracking-wider flex items-center gap-2 group"
          >
            REGISTER TEAM
            <ArrowRight className="w-3.5 h-3.5 text-slate-950 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              soundFx.playClick();
            }}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden cyber-glass border-b border-slate-800 px-6 py-6 space-y-4 font-mono text-sm">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                  soundFx.playClick();
                }}
                className="text-slate-300 hover:text-white py-2 border-b border-slate-800/60"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                soundFx.playModalOpen();
                onOpenRegister();
              }}
              className="w-full btn-cyber-primary py-3 rounded-lg flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider"
            >
              REGISTER TEAM NOW
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
