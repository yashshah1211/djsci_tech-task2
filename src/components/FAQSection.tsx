'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';
import { FAQS } from '@/lib/data';
import { soundFx } from '@/lib/audio';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>('f1');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'General', 'Team', 'Hacks', 'Logistics'];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00f0ff] uppercase px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30">
          // FREQUENTLY ASKED QUESTIONS
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          GOT <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#ff0055] to-[#ffe600]">QUESTIONS?</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Everything you need to know about eligibility, venue logistics, teams, and project submissions.
        </p>

        {/* Search & Category Filter Controls */}
        <div className="pt-4 space-y-4 max-w-xl mx-auto">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search questions or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl cyber-glass border border-slate-800 focus:border-[#00f0ff] text-slate-200 placeholder-slate-500 font-mono text-sm focus:outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  soundFx.playClick();
                }}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#00f0ff] text-black shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                    : 'cyber-glass text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAQs Accordion */}
      <div className="max-w-3xl mx-auto space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 cyber-glass rounded-xl border border-slate-800">
            <HelpCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="font-mono text-sm text-slate-400">No matching questions found.</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="cyber-glass rounded-xl border border-slate-800 hover:border-[#00f0ff]/30 transition-colors overflow-hidden"
              >
                <button
                  onClick={() => {
                    setOpenId(isOpen ? null : faq.id);
                    soundFx.playClick();
                  }}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-mono font-bold text-white hover:text-[#00f0ff] transition-colors"
                >
                  <span className="text-base sm:text-lg flex items-center gap-3">
                    <span className="text-xs text-[#00f0ff] font-normal font-mono px-2 py-0.5 rounded bg-[#00f0ff]/10">
                      {faq.category}
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#00f0ff] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#ff0055]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-5 text-slate-300 text-sm leading-relaxed border-t border-slate-800/80 pt-3 font-sans"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>

    </section>
  );
}
