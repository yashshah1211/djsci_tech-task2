'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { SPONSORS } from '@/lib/data';
import { soundFx } from '@/lib/audio';

export default function SponsorsSection() {
  const tiers = ['Titanium', 'Gold', 'Silver', 'Community'] as const;

  return (
    <section id="sponsors" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00ff66] uppercase px-3 py-1 rounded-full bg-[#00ff66]/10 border border-[#00ff66]/30">
          // POWERED BY INDUSTRY GIANTS
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          SPONSORS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff66] via-[#00f0ff] to-[#ffe600]">PARTNERS</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Supported by leading global infrastructure providers, developer tooling platforms, and student tech communities.
        </p>
      </div>

      {/* Tiered Sponsor Centered Layout */}
      <div className="space-y-12 max-w-5xl mx-auto">
        {tiers.map((tier) => {
          const tierSponsors = SPONSORS.filter((s) => s.tier === tier);
          if (tierSponsors.length === 0) return null;

          return (
            <div key={tier} className="space-y-6 text-center">
              {/* Centered Tier Title Divider */}
              <div className="flex items-center justify-center gap-4">
                <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-slate-700" />
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-slate-400">
                  {tier} SPONSORS
                </span>
                <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-slate-700" />
              </div>

              {/* Flex Centered Cards */}
              <div className="flex flex-wrap justify-center items-center gap-4">
                {tierSponsors.map((sponsor) => (
                  <motion.a
                    key={sponsor.id}
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    onMouseEnter={() => soundFx.playHover()}
                    onClick={() => soundFx.playClick()}
                    className="cyber-glass px-6 py-5 rounded-xl border border-slate-800 hover:border-[#00f0ff]/50 flex items-center justify-center text-center font-mono font-bold text-lg text-slate-200 hover:text-[#00f0ff] transition-all group shadow-md min-w-[170px] sm:min-w-[200px]"
                  >
                    <span className="group-hover:scale-110 transition-transform flex items-center gap-1.5">
                      {sponsor.logo}
                      <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#00f0ff]" />
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
