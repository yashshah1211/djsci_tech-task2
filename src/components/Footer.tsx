'use client';

import React, { useState } from 'react';
import { Terminal, Code2, Globe, Share2, Send } from 'lucide-react';
import { soundFx } from '@/lib/audio';

export default function Footer({ onOpenRegister }: { onOpenRegister: () => void }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    soundFx.playSuccess();
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative z-10 border-t border-[#00f0ff]/20 bg-[#05070a] pt-16 pb-12 px-4 sm:px-6 lg:px-8 font-mono">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
        
        {/* Brand Column */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2 font-bold text-xl text-white">
            <Terminal className="w-5 h-5 text-[#00f0ff]" />
            CYBER<span className="text-[#00f0ff]">_RUNNER '26</span>
          </div>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            The premier 24-hour national college hackathon organized by DJCSI. Empowering student innovators to construct next-generation software.
          </p>

          {/* System Status Indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-[#00ff66]">
            <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
            <span>ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[#00f0ff] uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-2 text-xs text-slate-400 font-sans">
            <li><a href="#about" className="hover:text-[#00f0ff] transition-colors">About Experience</a></li>
            <li><a href="#tracks" className="hover:text-[#00f0ff] transition-colors">Hackathon Tracks</a></li>
            <li><a href="#prizes" className="hover:text-[#00f0ff] transition-colors">Prize Pool & Perks</a></li>
            <li><a href="#timeline" className="hover:text-[#00f0ff] transition-colors">24-Hour Schedule</a></li>
            <li><a href="#judges" className="hover:text-[#00f0ff] transition-colors">Judges & Mentors</a></li>
            <li><a href="#rules" className="hover:text-[#00f0ff] transition-colors">Rules & Criteria</a></li>
          </ul>
        </div>

        {/* Community & References */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[#ff0055] uppercase tracking-wider">DJCSI Links</h4>
          <ul className="space-y-2 text-xs text-slate-400 font-sans">
            <li><a href="https://djcsi.co.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">DJCSI Main Website ↗</a></li>
            <li><a href="https://codeshastra.djcsi.co.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">CodeShastra Archive ↗</a></li>
            <li><a href="https://pixel-paranoia.djcsi.co.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">Pixel Paranoia ↗</a></li>
            <li><a href="https://codeshastra-xi.djcsi.co.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">CodeShastra XI ↗</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[#ffe600] uppercase tracking-wider">Stay Updated</h4>
          <p className="text-xs text-slate-400 font-sans">
            Subscribe for problem statement drops, workshop schedules, and sponsor announcements.
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="hacker@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 focus:border-[#ffe600] text-xs text-white focus:outline-none"
                />
                <button type="submit" className="btn-cyber-primary px-3 py-2 rounded-lg text-black text-xs font-bold">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            <div className="text-xs text-[#00ff66] font-bold">✓ Subscribed to hacker updates!</div>
          )}
        </div>

      </div>

      {/* Bottom Legal & Attribution */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div>
          © 2026 CYBER_RUNNER • Designed & Built for DJCSI Recruitment.
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f0ff]"><Code2 className="w-4 h-4" /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f0ff]"><Globe className="w-4 h-4" /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055]"><Share2 className="w-4 h-4" /></a>
        </div>
      </div>
    </footer>
  );
}
