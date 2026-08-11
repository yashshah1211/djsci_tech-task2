'use client';

import React, { useEffect, useState } from 'react';

export default function CustomCursor({ enabled }: { enabled: boolean }) {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.getAttribute('role') === 'button'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer Reticle Ring */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full transition-transform duration-100 ease-out border border-[#00f0ff] ${
          isHovered ? 'w-10 h-10 -mt-5 -ml-5 bg-[#00f0ff]/10 border-2 scale-125' : 'w-7 h-7 -mt-3.5 -ml-3.5'
        } ${isMouseDown ? 'scale-75 border-[#ff0055]' : ''}`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          boxShadow: isHovered ? '0 0 15px #00f0ff' : '0 0 8px rgba(0, 240, 255, 0.4)',
        }}
      />
      {/* Inner Dot */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full w-2 h-2 -mt-1 -ml-1 ${
          isHovered ? 'bg-[#ff0055]' : 'bg-[#00f0ff]'
        }`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
      />
    </>
  );
}
