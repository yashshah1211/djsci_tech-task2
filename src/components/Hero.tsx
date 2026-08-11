'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight, Trophy, Users, Clock, Flame } from 'lucide-react';
import { EVENT_DATA } from '@/lib/data';
import CountdownTimer from './CountdownTimer';
import { soundFx } from '@/lib/audio';

interface HeroProps {
  onOpenRegister: () => void;
}

export default function Hero({ onOpenRegister }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-12 pb-16 overflow-hidden">
      
      {/* Radial Subtle Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00f0ff]/5 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        
        {/* HUD Telemetry Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 px-4 py-1.5 hud-panel border border-[#00f0ff]/30 font-mono text-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full bg-[#00ff41] opacity-75" />
            <span className="relative inline-flex h-2 w-2 bg-[#00ff41]" />
          </span>
          <span className="text-[#00f0ff] font-bold tracking-widest uppercase">
            SYS.STATUS: ONLINE • OCT 24-25, 2026
          </span>
          <span className="hidden sm:inline px-2 py-0.5 bg-slate-900 text-slate-400 border border-slate-800">
            LOC: MUMBAI // HYBRID
          </span>
        </motion.div>

        {/* Clean, Bold, Technical Cockpit Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-4"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white font-mono leading-none">
            CYBER<span className="text-[#00f0ff]">_RUNNER</span>
            <span className="block text-2xl sm:text-4xl md:text-5xl mt-3 text-slate-100 font-sans font-extrabold tracking-normal">
              24 HOURS TO CODE THE FUTURE
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-sans leading-relaxed">
            {EVENT_DATA.subtitle}
          </p>
        </motion.div>

        {/* Live Countdown Ticker HUD Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="py-2"
        >
          <div className="inline-block hud-panel p-4 border border-slate-800">
            <p className="text-[11px] font-mono tracking-widest text-[#00f0ff] uppercase mb-2 font-bold">
              // TELEMETRY COUNTDOWN TO LAUNCH
            </p>
            <CountdownTimer />
          </div>
        </motion.div>

        {/* Action Chamfered CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <button
            onClick={() => {
              soundFx.playModalOpen();
              onOpenRegister();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="w-full sm:w-auto btn-cyber-primary px-8 py-3.5 text-xs uppercase tracking-widest font-mono font-extrabold flex items-center justify-center gap-3 group"
          >
            <span>[ &gt; INIT_REGISTRATION ]</span>
            <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#tracks"
            onClick={() => soundFx.playClick()}
            onMouseEnter={() => soundFx.playHover()}
            className="w-full sm:w-auto btn-cyber-outline px-8 py-3.5 text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
          >
            <Terminal className="w-4 h-4 text-[#00f0ff]" />
            [ &gt; EXPLORE_DOMAINS ]
          </a>
        </motion.div>

        {/* Technical Telemetry Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto font-mono"
        >
          {[
            { label: 'REWARD POOL', value: EVENT_DATA.prizePool, icon: Trophy, color: 'text-white' },
            { label: 'HACKER TARGET', value: EVENT_DATA.totalHackers, icon: Users, color: 'text-[#00f0ff]' },
            { label: 'EXECUTION TIME', value: EVENT_DATA.hours, icon: Clock, color: 'text-white' },
            { label: 'COLLEGE NETWORK', value: EVENT_DATA.collegesCount, icon: Flame, color: 'text-[#00ff41]' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="hud-panel p-4 border border-slate-800 hover:border-slate-700 transition-colors text-center group"
              >
                <Icon className={`w-5 h-5 mx-auto mb-2 ${stat.color} group-hover:scale-110 transition-transform`} />
                <span className="block text-2xl font-extrabold text-white">{stat.value}</span>
                <span className="text-[10px] tracking-wider text-slate-400 uppercase">{stat.label}</span>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
