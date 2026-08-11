'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Tv, MousePointer, Menu, X, Terminal, Sparkles } from 'lucide-react';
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

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Tracks', href: '#tracks' },
    { label: 'Prizes', href: '#prizes' },
    { label: 'Schedule', href: '#timeline' },
    { label: 'Judges', href: '#judges' },
    { label: 'Rules', href: '#rules' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Arcade 🎮', href: '#arcade' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-[#07090e]/80 border-b border-[#00f0ff]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a
          href="#"
          onMouseEnter={() => soundFx.playHover()}
          onClick={() => soundFx.playClick()}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00f0ff] to-[#ff0055] p-0.5 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#07090e] rounded-[7px] flex items-center justify-center">
              <Terminal className="w-5 h-5 text-[#00f0ff] group-hover:text-[#ff0055] transition-colors" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-wider text-white flex items-center gap-1 font-mono">
              CYBER<span className="text-[#00f0ff] text-glow-cyan">_RUNNER</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-[#ff0055]/20 text-[#ff0055] border border-[#ff0055]/40 font-sans">
                '26
              </span>
            </span>
            <span className="text-[10px] tracking-widest text-slate-400 font-mono uppercase">
              24H COLLEGE HACKATHON
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => soundFx.playClick()}
              className="text-sm font-medium text-slate-300 hover:text-[#00f0ff] transition-colors relative py-1 group font-mono"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00f0ff] group-hover:w-full transition-all duration-300 shadow-[0_0_8px_#00f0ff]" />
            </a>
          ))}
        </nav>

        {/* Toolbar & Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Audio Toggle */}
          <button
            onClick={() => {
              onToggleSound();
              soundFx.playClick();
            }}
            title={isMuted ? 'Unmute Cyber SFX' : 'Mute Cyber SFX'}
            className={`p-2 rounded-lg border transition-all ${
              isMuted
                ? 'bg-slate-900/60 border-slate-700 text-slate-500'
                : 'bg-[#00f0ff]/10 border-[#00f0ff]/40 text-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.2)]'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* CRT Scanlines Toggle */}
          <button
            onClick={() => {
              onToggleScanlines();
              soundFx.playClick();
            }}
            title={scanlinesEnabled ? 'Disable CRT Scanlines' : 'Enable CRT Scanlines'}
            className={`p-2 rounded-lg border transition-all ${
              scanlinesEnabled
                ? 'bg-[#ff0055]/10 border-[#ff0055]/40 text-[#ff0055] shadow-[0_0_10px_rgba(255,0,85,0.2)]'
                : 'bg-slate-900/60 border-slate-700 text-slate-500'
            }`}
          >
            <Tv className="w-4 h-4" />
          </button>

          {/* Custom Cursor Toggle */}
          <button
            onClick={() => {
              onToggleCustomCursor();
              soundFx.playClick();
            }}
            title={customCursorEnabled ? 'Disable Custom Cursor' : 'Enable Custom Cursor'}
            className={`p-2 rounded-lg border transition-all ${
              customCursorEnabled
                ? 'bg-[#ffe600]/10 border-[#ffe600]/40 text-[#ffe600] shadow-[0_0_10px_rgba(255,230,0,0.2)]'
                : 'bg-slate-900/60 border-slate-700 text-slate-500'
            }`}
          >
            <MousePointer className="w-4 h-4" />
          </button>

          {/* Register Button */}
          <button
            onClick={() => {
              soundFx.playModalOpen();
              onOpenRegister();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="btn-cyber-primary px-5 py-2.5 rounded-lg cyber-corner flex items-center gap-2 text-sm uppercase tracking-wider font-bold"
          >
            <Sparkles className="w-4 h-4 text-black animate-pulse" />
            Register Team
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => {
              onToggleSound();
              soundFx.playClick();
            }}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-[#00f0ff]"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              soundFx.playClick();
            }}
            className="p-2 rounded-lg bg-slate-900 border border-[#00f0ff]/40 text-[#00f0ff]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden cyber-glass border-b border-[#00f0ff]/30 px-6 py-6 space-y-4">
          <div className="flex flex-col gap-3 font-mono">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                  soundFx.playClick();
                }}
                className="text-slate-200 hover:text-[#00f0ff] text-lg font-medium py-1 border-b border-slate-800/60"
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
              className="w-full btn-cyber-primary py-3 rounded-lg flex items-center justify-center gap-2 font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4 text-black" />
              Register Team Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
