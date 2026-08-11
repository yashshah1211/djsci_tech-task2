'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Gift, CheckCircle } from 'lucide-react';
import { PRIZES, EVENT_DATA } from '@/lib/data';
import { soundFx } from '@/lib/audio';
import Interactive3DTilt from './Interactive3DTilt';

export default function PrizeSection({ onOpenRegister }: { onOpenRegister: () => void }) {
  return (
    <section id="prizes" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00f0ff] uppercase px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30">
          // REWARDS & RECOGNITION
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          PRIZE <span className="text-[#00f0ff]">POOL ({EVENT_DATA.prizePool})</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Compete for over $10,000 in total cash rewards, track bounties, cloud credits, hardware kits, and fast-tracked internship interviews.
        </p>
      </div>

      {/* Main Top 3 Trophy Podium Cards with 3D Spatial Tilt */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
        {PRIZES.slice(0, 3).map((prize, idx) => {
          const isFirst = idx === 0;
          return (
            <motion.div
              key={prize.rank}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <Interactive3DTilt className="h-full">
                <div
                  onMouseEnter={() => soundFx.playHover()}
                  className={`cyber-glass p-8 rounded-2xl border ${
                    isFirst ? 'border-[#00f0ff]/60 shadow-lg' : 'border-slate-800'
                  } transition-all duration-300 relative flex flex-col justify-between h-full`}
                >
                  {/* Badge */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full text-slate-950 bg-[#00f0ff]">
                      {prize.badge}
                    </span>
                    <Trophy className={`w-7 h-7 ${isFirst ? 'text-[#00f0ff]' : 'text-slate-400'}`} />
                  </div>

                  <div className="space-y-3">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
                      {prize.rank}
                    </span>
                    <div className="text-4xl sm:text-5xl font-black font-mono text-white">
                      {prize.amount}
                    </div>
                    <h3 className="text-xl font-bold text-[#00f0ff] font-mono">
                      {prize.title}
                    </h3>

                    <ul className="space-y-2 pt-4 border-t border-slate-800 text-sm font-sans text-slate-300">
                      {prize.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#00ff66] shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 z-30">
                    <button
                      onClick={() => {
                        soundFx.playModalOpen();
                        onOpenRegister();
                      }}
                      className={`w-full py-3 rounded-xl font-mono text-xs uppercase tracking-wider font-extrabold ${
                        isFirst ? 'btn-cyber-primary' : 'btn-cyber-outline'
                      }`}
                    >
                      Claim Victory
                    </button>
                  </div>
                </div>
              </Interactive3DTilt>
            </motion.div>
          );
        })}
      </div>

      {/* Special Category Awards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PRIZES.slice(3).map((prize) => (
          <motion.div
            key={prize.rank}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            onMouseEnter={() => soundFx.playHover()}
            className="cyber-glass p-6 rounded-xl border border-slate-800 hover:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded text-slate-950 font-bold bg-white">
                {prize.badge}
              </span>
              <h4 className="text-lg font-bold text-white font-mono mt-1">{prize.rank}</h4>
              <p className="text-xs text-slate-400">{prize.title} • {prize.perks.join(' | ')}</p>
            </div>
            <span className="text-3xl font-black font-mono text-white shrink-0">
              {prize.amount}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Additional Swag & Bounties Strip */}
      <div className="mt-10 p-6 rounded-2xl cyber-glass border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0">
            <Gift className="w-6 h-6 text-[#00f0ff]" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white font-mono">Plus $150,000+ in Swag & Credits</h4>
            <p className="text-xs text-slate-400 font-mono">
              Every participant receives free Vercel credits, Supabase Pro vouchers, GitHub Swag Kits, and certificates.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            soundFx.playModalOpen();
            onOpenRegister();
          }}
          className="btn-cyber-primary px-6 py-3 rounded-xl font-mono text-xs uppercase font-bold shrink-0"
        >
          Join The Competition
        </button>
      </div>

    </section>
  );
}
