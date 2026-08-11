'use client';

import React, { useEffect, useState } from 'react';
import { EVENT_DATA } from '@/lib/data';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(EVENT_DATA.targetDate).getTime();

    const calculate = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center gap-3 sm:gap-6 py-4 font-mono">
        {['DAYS', 'HOURS', 'MINS', 'SECS'].map((label) => (
          <div key={label} className="cyber-glass px-4 py-3 rounded-lg border border-slate-800 text-center min-w-[70px]">
            <span className="text-2xl sm:text-4xl font-extrabold text-white">00</span>
            <span className="block text-[10px] sm:text-xs text-slate-400 mt-1 uppercase">{label}</span>
          </div>
        ))}
      </div>
    );
  }

  const timeBlocks = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-5 py-4 font-mono">
      {timeBlocks.map((block, idx) => (
        <React.Fragment key={block.label}>
          <div className="cyber-glass px-3 sm:px-5 py-3 sm:py-4 rounded-xl border border-slate-800 text-center min-w-[68px] sm:min-w-[90px] relative group hover:border-[#00f0ff]/50 transition-colors shadow-sm">
            <span className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-mono">
              {String(block.value).padStart(2, '0')}
            </span>
            <span className="block text-[9px] sm:text-xs font-semibold text-slate-400 mt-1 tracking-widest uppercase">
              {block.label}
            </span>
          </div>

          {idx < timeBlocks.length - 1 && (
            <span className="text-xl sm:text-3xl font-extrabold text-slate-600">
              :
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
