'use client';

import React from 'react';

export default function ScanlineOverlay({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40 scanline-overlay opacity-40 mix-blend-overlay" />
  );
}
