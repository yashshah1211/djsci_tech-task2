'use client';

import React from 'react';

export function SponsorLogo({ id, name }: { id: string; name: string }) {
  switch (id) {
    case 's1': // Vercel
      return (
        <div className="flex items-center gap-2 font-sans font-extrabold tracking-tight text-white group-hover:text-[#00f0ff] transition-colors text-lg">
          <svg className="w-5 h-5 fill-current text-white group-hover:text-[#00f0ff] transition-colors" viewBox="0 0 1155 1000">
            <path d="M577.5 0L1155 1000H0L577.5 0Z" />
          </svg>
          <span>Vercel</span>
        </div>
      );

    case 's2': // Supabase
      return (
        <div className="flex items-center gap-2 font-sans font-bold text-white group-hover:text-[#3ecf8e] transition-colors text-lg">
          <svg className="w-5 h-5 text-[#3ecf8e]" viewBox="0 0 100 100" fill="currentColor">
            <path d="M54.5 98.7C52.7 100.4 49.8 99.4 49.5 97L44.8 55.6H8.2C5.3 55.6 3.6 52.4 5.3 50.1L45.5 1.3C47.3 -0.4 50.2 0.6 50.5 3L55.2 44.4H91.8C94.7 44.4 96.4 47.6 94.7 49.9L54.5 98.7Z" />
          </svg>
          <span>supabase</span>
        </div>
      );

    case 's3': // GitHub
      return (
        <div className="flex items-center gap-2 font-sans font-bold text-white group-hover:text-slate-300 transition-colors text-lg">
          <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
          <span>GitHub</span>
        </div>
      );

    case 's4': // OpenAI
      return (
        <div className="flex items-center gap-2 font-sans font-semibold text-white group-hover:text-[#10a37f] transition-colors text-lg">
          <svg className="w-5 h-5 fill-current text-[#10a37f]" viewBox="0 0 24 24">
            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9 6.0651 6.0651 0 0 0-5.2661-2.01 6.0028 6.0028 0 0 0-5.69 3.931 5.9922 5.9922 0 0 0-3.9983 2.9 6.0462 6.0462 0 0 0 .736 7.07 5.98 5.98 0 0 0 .5157 4.9108 6.0462 6.0462 0 0 0 6.5098 2.9 6.0592 6.0592 0 0 0 5.2661 2.01 6.0028 6.0028 0 0 0 5.69-3.931 5.9922 5.9922 0 0 0 3.9983-2.9 6.0462 6.0462 0 0 0-.736-7.07zm-9.3514 11.536a3.6068 3.6068 0 0 1-2.4277-.9298l.1286-.0746 4.394-2.5368a.3323.3323 0 0 0 .1639-.286v-6.2036l1.8602 1.074a.317.317 0 0 1 .1639.2741v5.0487a3.626 3.626 0 0 1-4.2829 3.634zm-7.98-3.08a3.602 3.602 0 0 1-.456-2.5513l.1352.0792 4.394 2.5368a.3323.3323 0 0 0 .3278 0l5.3727-3.1022v2.148a.317.317 0 0 1-.1446.2847l-4.3708 2.5232a3.626 3.626 0 0 1-5.3583-1.9184zm-1.8493-8.544a3.6068 3.6068 0 0 1 1.9717-1.6214v.1584l.0001 5.0736a.3323.3323 0 0 0 .1639.286l5.3727 3.1022-1.8602 1.074a.317.317 0 0 1-.3085.01l-4.3708-2.5232a3.626 3.626 0 0 1-.969-5.5596zm12.6393-2.946l-5.3727 3.1022v-2.148a.317.317 0 0 1 .1446-.2847l4.3708-2.5232a3.626 3.626 0 0 1 5.3583 1.9184 3.602 3.602 0 0 1 .456 2.5513l-.1352-.0792-4.394-2.5368a.3323.3323 0 0 0-.3278 0zm3.3644 4.544a3.6068 3.6068 0 0 1-1.9717 1.6214v-.1584l-.0001-5.0736a.3323.3323 0 0 0-.1639-.286l-5.3727-3.1022 1.8602-1.074a.317.317 0 0 1 .3085-.01l4.3708 2.5232a3.626 3.626 0 0 1 .969 5.5596z" />
          </svg>
          <span>OpenAI</span>
        </div>
      );

    case 's5': // Cloudflare
      return (
        <div className="flex items-center gap-2 font-sans font-bold text-white group-hover:text-[#f38020] transition-colors text-lg">
          <svg className="w-5 h-5 text-[#f38020]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.924 10.015a5.4 5.4 0 0 0-4.996-3.375 5.385 5.385 0 0 0-5.184 3.865A4.57 4.57 0 0 0 2.25 15.01c0 2.527 2.05 4.577 4.576 4.577h10.297a4.12 4.12 0 0 0 4.127-4.12c0-2.072-1.534-3.79-3.526-4.083z"/>
          </svg>
          <span>CLOUDFLARE</span>
        </div>
      );

    case 's6': // Solana
      return (
        <div className="flex items-center gap-2 font-sans font-black tracking-wider text-white group-hover:text-[#14F195] transition-colors text-lg">
          <svg className="w-5 h-4" viewBox="0 0 397 311" fill="none">
            <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z" fill="#00FFA3"/>
            <path d="M64.6 3.8C67 1.4 70.3 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z" fill="#00FFA3"/>
            <path d="M332.4 120.8c-2.4-2.4-5.7-3.8-9.2-3.8H5.8c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" fill="#DC1FFF"/>
          </svg>
          <span>SOLANA</span>
        </div>
      );

    case 's7': // Red Bull
      return (
        <div className="flex items-center gap-2 font-sans font-black text-white group-hover:text-[#da291c] transition-colors text-lg italic tracking-tight">
          <svg className="w-5 h-5 text-[#da291c]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
          <span>Red Bull</span>
        </div>
      );

    case 's8': // Postman
      return (
        <div className="flex items-center gap-2 font-sans font-extrabold text-white group-hover:text-[#ff6c37] transition-colors text-lg">
          <svg className="w-5 h-5 text-[#ff6c37]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5l-4-3 4-3v6z"/>
          </svg>
          <span>POSTMAN</span>
        </div>
      );

    case 's9': // Resend
      return (
        <div className="flex items-center gap-2 font-sans font-bold text-white group-hover:text-slate-300 transition-colors text-lg tracking-wider">
          <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
          <span>resend</span>
        </div>
      );

    case 's10': // DJCSI
    default:
      return (
        <div className="flex items-center gap-2 font-mono font-black text-[#00f0ff] text-lg tracking-widest">
          <svg className="w-5 h-5 text-[#00f0ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
          </svg>
          <span>DJCSI TECH</span>
        </div>
      );
  }
}
