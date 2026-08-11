'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Tv, MousePointer, Menu, X, Terminal, ArrowRight, Settings2, Sun, Moon } from 'lucide-react';
import { soundFx } from '@/lib/audio';

interface NavbarProps {
  onOpenRegister: () => void;
  isMuted: boolean;
  onToggleSound: () => void;
  scanlinesEnabled: boolean;
  onToggleScanlines: () => void;
  customCursorEnabled: boolean;
  onToggleCustomCursor: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({
  onOpenRegister,
  isMuted,
  onToggleSound,
  scanlinesEnabled,
  onToggleScanlines,
  customCursorEnabled,
  onToggleCustomCursor,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSettingsPopover, setShowSettingsPopover] = useState(false);

  const navLinks = [
    { num: '01', label: 'ABOUT', href: '#about' },
    { num: '02', label: 'TRACKS', href: '#tracks' },
    { num: '03', label: 'PRIZES', href: '#prizes' },
    { num: '04', label: 'TIMELINE', href: '#timeline' },
    { num: '05', label: 'JUDGES', href: '#judges' },
    { num: '06', label: 'RULES', href: '#rules' },
    { num: '07', label: 'FAQS', href: '#faq' },
    { num: '08', label: 'ARCADE 🎮', href: '#arcade' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#07090e]/90 border-b border-slate-800 font-mono transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Hacker Cockpit Brand Mark */}
        <a
          href="#"
          onMouseEnter={() => soundFx.playHover()}
          onClick={() => soundFx.playClick()}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 bg-slate-900 border border-[#00f0ff]/40 flex items-center justify-center group-hover:border-[#00f0ff] transition-all">
            <Terminal className="w-4 h-4 text-[#00f0ff] group-hover:scale-105 transition-transform" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono font-bold text-sm text-white tracking-wider flex items-center gap-1.5">
              CYBER<span className="text-[#00f0ff]">_RUNNER</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-slate-900 text-[#00f0ff] border border-[#00f0ff]/30">
                // 2026
              </span>
            </span>
          </div>
        </a>

        {/* HUD Numbered Nav Bar for Desktop */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0c0e13] border border-slate-800 px-3 py-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => soundFx.playClick()}
              className="text-xs font-mono text-slate-400 hover:text-white hover:bg-slate-800/80 px-2.5 py-1 transition-all flex items-center gap-1"
            >
              <span className="text-[#00f0ff]/60 text-[10px]">{link.num}.</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Toolbar Settings & Theme Toggle */}
        <div className="hidden sm:flex items-center gap-2.5">
          
          {/* Quick Light/Dark Theme Switcher */}
          <button
            onClick={() => {
              onToggleTheme();
              soundFx.playClick();
            }}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#00f0ff] hover:border-[#00f0ff]/40 transition-all flex items-center gap-1 text-xs font-mono"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#ffe600]" /> : <Moon className="w-4 h-4 text-[#0077b6]" />}
          </button>

          {/* Integrated Settings Popover Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowSettingsPopover(!showSettingsPopover);
                soundFx.playClick();
              }}
              title="Display & Audio HUD Controls"
              className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-[#00f0ff]/40 transition-all flex items-center gap-1.5 text-xs font-mono"
            >
              <Settings2 className="w-4 h-4" />
            </button>

            {showSettingsPopover && (
              <div className="absolute right-0 mt-2 w-56 p-3 hud-panel border border-[#00f0ff]/30 shadow-2xl space-y-2 font-mono text-xs z-50">
                <div className="text-[10px] text-[#00f0ff] uppercase tracking-wider font-bold mb-1">// HUD CONTROLS</div>
                
                <button
                  onClick={() => {
                    onToggleTheme();
                    soundFx.playClick();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#ffe600]" /> : <Moon className="w-3.5 h-3.5 text-[#0077b6]" />}
                    Theme Mode
                  </span>
                  <span className="text-[#00f0ff] font-bold uppercase">{theme}</span>
                </button>

                <button
                  onClick={() => {
                    onToggleSound();
                    soundFx.playClick();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800"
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
                  className="w-full flex items-center justify-between px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800"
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
                  className="w-full flex items-center justify-between px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800"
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

          {/* Chamfered Dog-Eared CTA Button */}
          <button
            onClick={() => {
              soundFx.playModalOpen();
              onOpenRegister();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="btn-cyber-primary px-4 py-2 text-xs uppercase font-mono font-extrabold tracking-wider flex items-center gap-2 group"
          >
            [ REGISTER_TEAM ]
            <ArrowRight className="w-3.5 h-3.5 text-slate-950 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => {
              onToggleTheme();
              soundFx.playClick();
            }}
            className="p-2 bg-slate-900 border border-slate-800 text-white"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#ffe600]" /> : <Moon className="w-4 h-4 text-[#0077b6]" />}
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              soundFx.playClick();
            }}
            className="p-2 bg-slate-900 border border-slate-800 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden hud-panel border-b border-slate-800 px-6 py-6 space-y-4 font-mono text-sm">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                  soundFx.playClick();
                }}
                className="text-slate-300 hover:text-[#00f0ff] py-2 border-b border-slate-800/80 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#00f0ff]">{link.num}</span>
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
              className="w-full btn-cyber-primary py-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider"
            >
              [ REGISTER_TEAM_NOW ]
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
