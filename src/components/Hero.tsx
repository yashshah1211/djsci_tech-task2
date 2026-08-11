'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, ArrowRight, ShieldCheck, Trophy, Users, Clock, Flame } from 'lucide-react';
import { EVENT_DATA } from '@/lib/data';
import CountdownTimer from './CountdownTimer';
import { soundFx } from '@/lib/audio';

interface HeroProps {
  onOpenRegister: () => void;
}

export default function Hero({ onOpenRegister }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-12 pb-16 overflow-hidden">
      
      {/* Radial Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00f0ff]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-[#ff0055]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full cyber-glass border border-[#00f0ff]/40 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff66] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00ff66]" />
          </span>
          <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-[#00f0ff] uppercase">
            REGISTRATIONS LIVE • OCT 24-25, 2026
          </span>
          <span className="hidden sm:inline text-xs px-2 py-0.5 rounded bg-[#ff0055]/20 text-[#ff0055] font-mono border border-[#ff0055]/30">
            HYBRID
          </span>
        </motion.div>

        {/* Glitch & Neon Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white font-mono leading-none">
            CYBER<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#ff0055] to-[#ffe600] text-glow-cyan">_RUNNER</span>
            <span className="block text-3xl sm:text-5xl md:text-6xl mt-2 text-slate-100 font-sans font-extrabold tracking-normal">
              24 HOURS TO CODE THE FUTURE
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-300 font-sans font-normal leading-relaxed">
            {EVENT_DATA.subtitle}
          </p>
        </motion.div>

        {/* Live Countdown Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="py-2"
        >
          <p className="text-xs font-mono tracking-widest text-[#00f0ff] uppercase mb-2">
            ⚡ HACKATHON LAUNCH COUNTDOWN
          </p>
          <CountdownTimer />
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <button
            onClick={() => {
              soundFx.playModalOpen();
              onOpenRegister();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="w-full sm:w-auto btn-cyber-primary px-8 py-4 rounded-xl cyber-corner text-base uppercase tracking-widest font-extrabold flex items-center justify-center gap-3 group"
          >
            <Sparkles className="w-5 h-5 text-black group-hover:rotate-12 transition-transform" />
            REGISTER YOUR TEAM
            <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#tracks"
            onClick={() => soundFx.playClick()}
            onMouseEnter={() => soundFx.playHover()}
            className="w-full sm:w-auto px-8 py-4 rounded-xl cyber-glass border border-[#00f0ff]/30 text-white hover:text-[#00f0ff] hover:border-[#00f0ff] font-mono text-base font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,240,255,0.1)]"
          >
            <Terminal className="w-5 h-5 text-[#00f0ff]" />
            EXPLORE TRACKS
          </a>
        </motion.div>

        {/* Quick Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {[
            { label: 'PRIZE POOL', value: EVENT_DATA.prizePool, icon: Trophy, color: 'text-[#ffe600]' },
            { label: 'HACKERS', value: EVENT_DATA.totalHackers, icon: Users, color: 'text-[#00f0ff]' },
            { label: 'DURATION', value: EVENT_DATA.hours, icon: Clock, color: 'text-[#ff0055]' },
            { label: 'COLLEGES', value: EVENT_DATA.collegesCount, icon: Flame, color: 'text-[#00ff66]' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="cyber-glass p-4 rounded-xl border border-slate-800 hover:border-[#00f0ff]/40 transition-colors text-center group"
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${stat.color} group-hover:scale-110 transition-transform`} />
                <span className="block text-2xl font-black text-white font-mono">{stat.value}</span>
                <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">{stat.label}</span>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
