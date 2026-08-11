'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldAlert, Zap, Gamepad2, ArrowUpRight, Check, Trophy } from 'lucide-react';
import { TRACKS } from '@/lib/data';
import { Track } from '@/lib/types';
import { soundFx } from '@/lib/audio';

const iconMap: Record<string, React.ElementType> = {
  Cpu: Cpu,
  ShieldZap: ShieldAlert,
  Zap: Zap,
  Gamepad2: Gamepad2,
};

export default function TracksSection({ onSelectTrack }: { onSelectTrack: (trackId: string) => void }) {
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  return (
    <section id="tracks" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-bold tracking-widest text-[#ff0055] uppercase px-3 py-1 rounded-full bg-[#ff0055]/10 border border-[#ff0055]/30">
          // CHOOSE YOUR MATRIX DOMAIN
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          HACKATHON <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#ff0055] to-[#ffe600]">TRACKS</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Select your battlefield. Whether you're building autonomous synthetic agents or retro WebGL arcade games, there's a specialized track for your team.
        </p>
      </div>

      {/* Track Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TRACKS.map((track, idx) => {
          const Icon = iconMap[track.icon] || Cpu;
          return (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => soundFx.playHover()}
              className="cyber-glass p-8 rounded-2xl border border-slate-800 hover:border-[#00f0ff]/60 transition-all duration-300 relative group flex flex-col justify-between"
              style={{
                boxShadow: `0 10px 30px -10px ${track.bgGlow}`,
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: `${track.color}15`,
                      borderColor: `${track.color}40`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: track.color }} />
                  </div>

                  <span
                    className="text-xs font-mono px-3 py-1 rounded-full font-bold border"
                    style={{
                      color: track.color,
                      borderColor: `${track.color}40`,
                      backgroundColor: `${track.color}10`,
                    }}
                  >
                    {track.prizes}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white font-mono group-hover:text-[#00f0ff] transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-1 uppercase tracking-wider">
                    {track.tagline}
                  </p>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {track.description}
                </p>

                {/* Topics Tag Cloud */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {track.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-300 border border-slate-800"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => {
                    setSelectedTrack(track);
                    soundFx.playClick();
                  }}
                  className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  View Track Brief <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    onSelectTrack(track.id);
                    soundFx.playModalOpen();
                  }}
                  className="btn-cyber-primary px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-bold"
                >
                  Register For Track
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal for Track Details */}
      {selectedTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="cyber-glass max-w-xl w-full p-6 sm:p-8 rounded-2xl border border-[#00f0ff]/40 relative space-y-6">
            <button
              onClick={() => setSelectedTrack(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white font-mono text-sm"
            >
              ✕ CLOSE
            </button>

            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-[#ffe600]" />
              <div>
                <h3 className="text-2xl font-bold text-white font-mono">{selectedTrack.title}</h3>
                <span className="text-xs font-mono text-[#00f0ff]">{selectedTrack.prizes}</span>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">{selectedTrack.description}</p>

            <div className="space-y-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase">Suggested Tech Stack & Focus:</h4>
              <div className="space-y-1">
                {selectedTrack.topics.map((topic) => (
                  <div key={topic} className="flex items-center gap-2 text-sm text-slate-200 font-mono">
                    <Check className="w-4 h-4 text-[#00ff66]" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <button
                onClick={() => setSelectedTrack(null)}
                className="px-4 py-2 rounded-lg text-xs font-mono text-slate-400 hover:text-white"
              >
                Dismiss
              </button>
              <button
                onClick={() => {
                  const id = selectedTrack.id;
                  setSelectedTrack(null);
                  onSelectTrack(id);
                  soundFx.playModalOpen();
                }}
                className="btn-cyber-primary px-6 py-2 rounded-lg text-xs uppercase font-bold"
              >
                Register In This Track
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
