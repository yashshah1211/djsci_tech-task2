'use client';

import React, { useRef, useState } from 'react';

interface Interactive3DTiltProps {
  children: React.ReactNode;
  className?: string;
  maxDegree?: number;
  scaleOnHover?: number;
}

export default function Interactive3DTilt({
  children,
  className = '',
  maxDegree = 12,
  scaleOnHover = 1.03,
}: Interactive3DTiltProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse offset from card center (-1 to 1)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Calculate 3D rotations
    const rotX = -mouseY * maxDegree * 2;
    const rotY = mouseX * maxDegree * 2;

    setRotateX(rotX);
    setRotateY(rotY);

    // Calculate light reflection spotlight position
    const spotX = ((e.clientX - rect.left) / width) * 100;
    const spotY = ((e.clientY - rect.top) / height) * 100;

    setSpotlight({ x: spotX, y: spotY, opacity: 0.15 });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-200 ease-out relative ${className}`}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${
          spotlight.opacity > 0 ? scaleOnHover : 1
        }, ${spotlight.opacity > 0 ? scaleOnHover : 1}, 1)`,
      }}
    >
      {/* Light Reflection Spotlight Overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        style={{
          background: `radial-gradient(circle 250px at ${spotlight.x}% ${spotlight.y}%, rgba(0, 240, 255, ${spotlight.opacity}), transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}
