'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileText, CheckCircle2, AlertTriangle, Scale } from 'lucide-react';
import { RULES } from '@/lib/data';
import { soundFx } from '@/lib/audio';

export default function RulesSection() {
  const [activeTab, setActiveTab] = useState<'rules' | 'judging' | 'conduct'>('rules');

  const judgingCriteria = [
    { title: 'Innovation & Originality (25%)', desc: 'Is the solution unique, novel, or creative in its approach to solving the problem?' },
    { title: 'Technical Complexity & Execution (25%)', desc: 'Is the code robust, efficient, and well-architected? Are advanced APIs/frameworks utilized?' },
    { title: 'UI/UX & User Experience (25%)', desc: 'Is the interface intuitive, responsive, visually polished, and accessible?' },
    { title: 'Real-World Impact & Feasibility (25%)', desc: 'How practical and scalable is the prototype for real-world deployment?' },
  ];

  return (
    <section id="rules" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00f0ff] uppercase px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30">
          // PROTOCOLS & GUIDELINES
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          RULES & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#ff0055] to-[#ffe600]">CRITERIA</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Fairness, innovation, and ethical coding are the core pillars of CYBER_RUNNER 2026.
        </p>

        {/* Tab Buttons */}
        <div className="inline-flex p-1.5 rounded-xl cyber-glass border border-slate-800 gap-2 font-mono text-xs">
          {[
            { id: 'rules', label: 'ELIGIBILITY & RULES' },
            { id: 'judging', label: 'JUDGING CRITERIA' },
            { id: 'conduct', label: 'CODE OF CONDUCT' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as 'rules' | 'judging' | 'conduct');
                soundFx.playClick();
              }}
              className={`px-5 py-2.5 rounded-lg font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#00f0ff] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="cyber-glass p-6 sm:p-10 rounded-2xl border border-slate-800 max-w-4xl mx-auto">
        {activeTab === 'rules' && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white font-mono flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#00f0ff]" />
              Official Hackathon Protocols
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RULES.map((rule, idx) => (
                <div key={rule.title} className="cyber-glass p-5 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-[#00f0ff] font-mono text-sm font-bold">
                    <span>0{idx + 1}.</span>
                    <span>{rule.title}</span>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed font-sans">{rule.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'judging' && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white font-mono flex items-center gap-2">
              <Scale className="w-6 h-6 text-[#ffe600]" />
              How Projects Are Evaluated
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {judgingCriteria.map((c) => (
                <div key={c.title} className="cyber-glass p-5 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-sm font-bold text-[#ffe600] font-mono">{c.title}</h4>
                  <p className="text-slate-300 text-xs leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'conduct' && (
          <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
            <h3 className="text-2xl font-bold text-white font-mono flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#ff0055]" />
              Anti-Harassment & Inclusion Policy
            </h3>
            <p>
              CYBER_RUNNER is dedicated to providing a safe, welcoming, and inclusive hackathon experience for everyone regardless of gender, sexual orientation, disability, physical appearance, race, ethnicity, or religion.
            </p>
            <p>
              Harassment in any form, including offensive comments, intimidation, persistent disruption of talks, or unwelcome sexual attention, will not be tolerated and will result in immediate disqualification and removal from the venue.
            </p>
          </div>
        )}
      </div>

    </section>
  );
}
