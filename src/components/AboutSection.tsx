'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap, Cpu, Award, Network, Code2, CheckCircle2 } from 'lucide-react';
import { soundFx } from '@/lib/audio';

export default function AboutSection() {
  const highlights = [
    {
      icon: Zap,
      title: '24-Hour Non-Stop Sprint',
      desc: 'Form teams, prototype solutions, and present working demos under 24 high-voltage hours.',
      color: 'text-[#00f0ff]',
      border: 'hover:border-[#00f0ff]/60',
    },
    {
      icon: Cpu,
      title: 'Cutting-Edge Tracks',
      desc: 'AI Agents, Web3 Protocols, Smart Campus IoT, and WebGL Game Arcade challenges.',
      color: 'text-[#ff0055]',
      border: 'hover:border-[#ff0055]/60',
    },
    {
      icon: Award,
      title: '$10,000+ Prize Pool',
      desc: 'Cash rewards, track bounties, cloud credits, swag kits, and direct corporate interviews.',
      color: 'text-[#ffe600]',
      border: 'hover:border-[#ffe600]/60',
    },
    {
      icon: Network,
      title: '1-on-1 Expert Mentorship',
      desc: 'Round-the-clock guidance from staff engineers, open-source maintainers, and tech leaders.',
      color: 'text-[#00ff66]',
      border: 'hover:border-[#00ff66]/60',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00f0ff] uppercase px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30">
          // ABOUT THE EXPERIENCE
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          ENTER THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ff0055]">MATRIX</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          CYBER_RUNNER 2026 brings together the brightest student developers, designers, and innovators across the country to craft revolutionary software solutions in an intense 24-hour sprint.
        </p>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => soundFx.playHover()}
              className={`cyber-glass p-6 rounded-2xl border border-slate-800 ${item.border} transition-all duration-300 hover:-translate-y-2 group shadow-lg relative overflow-hidden`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white font-mono mb-2 group-hover:text-[#00f0ff] transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-8 h-8 opacity-20 group-hover:opacity-100 transition-opacity">
                <div className={`w-full h-full border-t-2 border-r-2 ${item.color.replace('text-', 'border-')}`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Story Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16 cyber-glass-pink p-8 sm:p-10 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-[#ff0055]/30"
      >
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-2 text-[#ff0055] font-mono text-sm font-bold">
            <Code2 className="w-5 h-5" />
            <span>BUILD • INNOVATE • DISRUPT</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            Why Attend CYBER_RUNNER '26?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Whether you are a seasoned full-stack engineer or building your first web application, CYBER_RUNNER provides the ideal ecosystem: free meals, infinite caffeine, top industry mentors, and hands-on workshops.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs text-slate-300">
            {['100% Free Registration', 'Free Meals & Drinks', '24/7 Mentor Support', 'Exclusive Swag Kits'].map((feat) => (
              <div key={feat} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00ff66]" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cyber-glass p-6 rounded-xl border border-[#00f0ff]/30 text-center min-w-[240px] space-y-3">
          <span className="text-xs font-mono text-slate-400 uppercase block">HOSTED BY</span>
          <span className="text-2xl font-black text-white font-mono tracking-wider block">DJCSI TECH</span>
          <span className="text-xs text-[#00f0ff] font-mono block">D.J. Sanghvi College of Engineering</span>
          <a
            href="https://djcsi.co.in"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => soundFx.playHover()}
            className="inline-block text-xs font-mono text-slate-300 hover:text-[#00f0ff] underline"
          >
            Visit djcsi.co.in ↗
          </a>
        </div>
      </motion.div>

    </section>
  );
}
