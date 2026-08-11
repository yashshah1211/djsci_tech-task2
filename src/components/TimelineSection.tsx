'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, User, Calendar, Utensils, Zap, Code, Award, Flame } from 'lucide-react';
import { SCHEDULE } from '@/lib/data';
import { soundFx } from '@/lib/audio';

const categoryIcons: Record<string, React.ElementType> = {
  Keynote: Zap,
  Hack: Code,
  Workshop: Flame,
  Food: Utensils,
  Deadline: Award,
};

const categoryColors: Record<string, string> = {
  Keynote: 'text-[#00f0ff] border-[#00f0ff]/40 bg-[#00f0ff]/10',
  Hack: 'text-[#ff0055] border-[#ff0055]/40 bg-[#ff0055]/10',
  Workshop: 'text-[#ffe600] border-[#ffe600]/40 bg-[#ffe600]/10',
  Food: 'text-[#00ff66] border-[#00ff66]/40 bg-[#00ff66]/10',
  Deadline: 'text-purple-400 border-purple-400/40 bg-purple-400/10',
};

export default function TimelineSection() {
  const [filterDay, setFilterDay] = useState<'All' | 'Oct 24' | 'Oct 25'>('All');

  const filteredSchedule = SCHEDULE.filter((item) => {
    if (filterDay === 'Oct 24') return item.time.includes('Oct 24');
    if (filterDay === 'Oct 25') return item.time.includes('Oct 25');
    return true;
  });

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00f0ff] uppercase px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30">
          // 24-HOUR EVENT ROADMAP
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          HACKATHON <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#ff0055] to-[#ffe600]">TIMELINE</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Track the 24-hour journey from opening keynotes and mentor check-ins to midnight snacks, code freeze, and grand awards.
        </p>

        {/* Day Filter Tabs */}
        <div className="inline-flex p-1.5 rounded-xl cyber-glass border border-slate-800 gap-2 font-mono text-xs">
          {(['All', 'Oct 24', 'Oct 25'] as const).map((day) => (
            <button
              key={day}
              onClick={() => {
                setFilterDay(day);
                soundFx.playClick();
              }}
              className={`px-5 py-2 rounded-lg font-bold transition-all ${
                filterDay === day
                  ? 'bg-[#00f0ff] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {day === 'All' ? 'FULL 24H SCHEDULE' : `DAY 1 (${day})` === `DAY 1 (${day})` && day === 'Oct 24' ? 'DAY 1 (OCT 24)' : 'DAY 2 (OCT 25)'}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="relative border-l-2 border-[#00f0ff]/30 ml-4 sm:ml-32 space-y-8">
        {filteredSchedule.map((item, idx) => {
          const Icon = categoryIcons[item.category] || Clock;
          const badgeStyle = categoryColors[item.category] || 'text-slate-300 border-slate-700 bg-slate-900';

          return (
            <motion.div
              key={item.title + item.time}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onMouseEnter={() => soundFx.playHover()}
              className="relative pl-6 sm:pl-10 group"
            >
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#07090e] border-2 border-[#00f0ff] group-hover:scale-125 group-hover:border-[#ff0055] transition-all shadow-[0_0_10px_#00f0ff]" />

              {/* Time pill for desktop */}
              <div className="hidden sm:block absolute -left-36 top-1 text-right w-28 font-mono text-xs text-[#00f0ff] font-bold">
                {item.time}
              </div>

              {/* Card Container */}
              <div className="cyber-glass p-6 rounded-xl border border-slate-800 hover:border-[#00f0ff]/40 transition-all space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="sm:hidden font-mono text-xs text-[#00f0ff] font-bold">
                    {item.time}
                  </div>
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded border uppercase font-bold ${badgeStyle}`}>
                    {item.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white font-mono group-hover:text-[#00f0ff] transition-colors flex items-center gap-2">
                  <Icon className="w-5 h-5 text-[#00f0ff]" />
                  {item.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>

                <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                  {item.stage && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#ff0055]" />
                      {item.stage}
                    </span>
                  )}
                  {item.speaker && (
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#ffe600]" />
                      {item.speaker}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
