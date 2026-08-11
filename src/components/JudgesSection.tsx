'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Share2, Briefcase } from 'lucide-react';
import { JUDGES } from '@/lib/data';
import { soundFx } from '@/lib/audio';

export default function JudgesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI', 'Cloud', 'Design', 'Web3', 'FullStack'];

  const filteredJudges = JUDGES.filter((j) => {
    if (selectedCategory === 'All') return true;
    return j.category === selectedCategory;
  });

  return (
    <section id="judges" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-bold tracking-widest text-[#ff0055] uppercase px-3 py-1 rounded-full bg-[#ff0055]/10 border border-[#ff0055]/30">
          // EXPERT EVALUATORS & MENTORS
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          JUDGES & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff0055] via-[#00f0ff] to-[#ffe600]">MENTORS</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Evaluated by industry leaders, staff researchers, open-source creators, and engineering executives from OpenAI, Vercel, Supabase, Google, and Solana.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                soundFx.playClick();
              }}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#ff0055] text-white shadow-[0_0_15px_rgba(255,0,85,0.4)]'
                  : 'cyber-glass text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Judges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredJudges.map((judge, idx) => (
          <motion.div
            key={judge.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            onMouseEnter={() => soundFx.playHover()}
            className="cyber-glass p-6 rounded-2xl border border-slate-800 hover:border-[#ff0055]/40 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-[#00f0ff]/40 shrink-0 group-hover:scale-105 transition-transform">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={judge.avatar}
                    alt={judge.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-mono group-hover:text-[#00f0ff] transition-colors">
                    {judge.name}
                  </h3>
                  <p className="text-xs text-[#00f0ff] font-mono">{judge.role}</p>
                  <div className="flex items-center gap-1 text-xs text-slate-400 font-mono mt-0.5">
                    <Briefcase className="w-3 h-3 text-[#ff0055]" />
                    <span>{judge.company}</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 text-xs leading-relaxed font-sans border-t border-slate-800/80 pt-3">
                {judge.bio}
              </p>
            </div>

            {/* Social Links */}
            <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-between">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                {judge.category}
              </span>

              <div className="flex items-center gap-3">
                {judge.github && (
                  <a
                    href={judge.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.playClick()}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                  </a>
                )}
                {judge.linkedin && (
                  <a
                    href={judge.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.playClick()}
                    className="text-slate-400 hover:text-[#00f0ff] transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
                {judge.twitter && (
                  <a
                    href={judge.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.playClick()}
                    className="text-slate-400 hover:text-[#ff0055] transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
