'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Gamepad2, ShieldCheck, RefreshCw, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundFx } from '@/lib/audio';

export default function ArcadeEasterEgg() {
  const [level, setLevel] = useState<number>(1);
  const [inputAnswer, setInputAnswer] = useState<string>('');
  const [feedback, setFeedback] = useState<{ msg: string; success: boolean } | null>(null);
  const [gameCompleted, setGameCompleted] = useState<boolean>(false);

  const puzzles = [
    {
      level: 1,
      title: 'BINARY CYBER DECODER',
      prompt: 'Decode binary string to text: 01001000 01000001 01000011 01001011',
      hint: '4 capital letters (H _ _ _)',
      answer: 'HACK',
    },
    {
      level: 2,
      title: 'ROT13 MATRIX CIPHER',
      prompt: 'Decrypt ROT13 cipher string: "NTRAG_ZP"',
      hint: 'Shift each letter back 13 steps (A _ _ _ _ _ X P)',
      answer: 'AGENT_XP',
    },
    {
      level: 3,
      title: 'QUANTUM LOGIC GATE',
      prompt: 'Complete sequence: 2, 4, 8, 16, 32, ?',
      hint: 'Power of 2 next step',
      answer: '64',
    },
  ];

  const currentPuzzle = puzzles[level - 1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputAnswer.trim()) return;

    if (inputAnswer.trim().toUpperCase() === currentPuzzle.answer) {
      soundFx.playSuccess();
      setFeedback({ msg: 'ACCESS GRANTED! LEVEL CLEARED ⚡', success: true });
      setInputAnswer('');

      setTimeout(() => {
        setFeedback(null);
        if (level < puzzles.length) {
          setLevel(level + 1);
        } else {
          setGameCompleted(true);
        }
      }, 1200);
    } else {
      soundFx.playGlitch();
      setFeedback({ msg: 'ACCESS DENIED! INCORRECT DECRYPT CODE.', success: false });
    }
  };

  const handleReset = () => {
    setLevel(1);
    setInputAnswer('');
    setFeedback(null);
    setGameCompleted(false);
    soundFx.playClick();
  };

  return (
    <section id="arcade" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
        <span className="text-xs font-mono font-bold tracking-widest text-[#ffe600] uppercase px-3 py-1 rounded-full bg-[#ffe600]/10 border border-[#ffe600]/30 flex items-center justify-center gap-1.5 w-fit mx-auto">
          <Gamepad2 className="w-4 h-4" />
          INTERACTIVE RETRO ARCADE
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-mono">
          CYBER_TERMINAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffe600] via-[#00f0ff] to-[#ff0055]">MINI-GAME</span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg font-sans">
          Test your hacker skills! Solve 3 mini terminal puzzles to earn the secret <span className="text-[#ffe600] font-mono">"1337 CYBER BADGE"</span>.
        </p>
      </div>

      {/* Terminal Screen */}
      <div className="max-w-2xl mx-auto cyber-glass rounded-2xl border border-[#00f0ff]/40 shadow-[0_0_30px_rgba(0,240,255,0.15)] overflow-hidden font-mono">
        
        {/* Terminal Header Bar */}
        <div className="bg-[#07090e] px-4 py-3 border-b border-[#00f0ff]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff0055]" />
            <div className="w-3 h-3 rounded-full bg-[#ffe600]" />
            <div className="w-3 h-3 rounded-full bg-[#00ff66]" />
            <span className="text-xs text-slate-400 ml-2">cyber_terminal_os_v2.6.exe</span>
          </div>

          <button
            onClick={handleReset}
            className="text-xs text-slate-400 hover:text-[#00f0ff] flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Reset
          </button>
        </div>

        {/* Terminal Screen Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {!gameCompleted ? (
            <>
              {/* Level Indicator */}
              <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-3">
                <span>SYSTEM STATUS: <span className="text-[#00ff66]">ONLINE</span></span>
                <span>PUZZLE {level} / {puzzles.length}</span>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#00f0ff] flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-[#ff0055]" />
                  {currentPuzzle.title}
                </h3>
                <p className="text-slate-200 text-sm bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                  {currentPuzzle.prompt}
                </p>
                <p className="text-xs text-slate-400">💡 Hint: {currentPuzzle.hint}</p>
              </div>

              {/* Form Input */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex gap-2">
                  <span className="text-[#00f0ff] font-bold self-center text-lg">&gt;</span>
                  <input
                    type="text"
                    placeholder="Enter decrypted answer..."
                    value={inputAnswer}
                    onChange={(e) => setInputAnswer(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white font-mono text-sm focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-cyber-primary px-6 py-3 rounded-lg text-xs uppercase font-bold"
                  >
                    DECRYPT
                  </button>
                </div>
              </form>

              {/* Feedback Message */}
              {feedback && (
                <div
                  className={`p-3 rounded-lg text-xs font-mono font-bold flex items-center gap-2 ${
                    feedback.success
                      ? 'bg-[#00ff66]/10 text-[#00ff66] border border-[#00ff66]/40'
                      : 'bg-[#ff0055]/10 text-[#ff0055] border border-[#ff0055]/40 animate-shake'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  {feedback.msg}
                </div>
              )}
            </>
          ) : (
            /* Game Completed Celebration View */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#ffe600]/20 border-2 border-[#ffe600] flex items-center justify-center mx-auto shadow-[0_0_25px_#ffe600]">
                <Trophy className="w-8 h-8 text-[#ffe600]" />
              </div>

              <h3 className="text-2xl font-bold text-white font-mono text-glow-yellow">
                🏆 1337 CYBER-HACKER BADGE UNLOCKED!
              </h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                Congratulations! You successfully decrypted all 3 security gates. Show this badge during check-in for an exclusive secret swag perk!
              </p>

              <button
                onClick={handleReset}
                className="btn-cyber-primary px-6 py-3 rounded-xl text-xs uppercase font-bold"
              >
                Play Again 🎮
              </button>
            </div>
          )}
        </div>

      </div>

    </section>
  );
}
