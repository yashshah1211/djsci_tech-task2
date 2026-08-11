'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number;
  label?: string;
  value?: string;
}

export default function CyberMatrix3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeStat, setActiveStat] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = 380);
    let height = (canvas.height = 380);
    const radius = 130;

    let angleX = 0.005;
    let angleY = 0.005;

    // Generate 3D sphere vertices with key stats
    const nodes: Node3D[] = [];
    const count = 48;
    const stats = [
      { label: 'PRIZE POOL', value: '$10,000+' },
      { label: 'ATTENDEES', value: '500+ Hackers' },
      { label: 'DURATION', value: '24 Hours' },
      { label: 'SPECIAL DOMAINS', value: '4 Tracks' },
    ];

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      nodes.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        label: i < stats.length ? stats[i].label : undefined,
        value: i < stats.length ? stats[i].value : undefined,
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left - width / 2;
      const my = e.clientY - rect.top - height / 2;

      angleY = (mx / width) * 0.03;
      angleX = (-my / height) * 0.03;
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    const rotateXMatrix = (node: Node3D, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y = node.y * cos - node.z * sin;
      const z = node.y * sin + node.z * cos;
      node.y = y;
      node.z = z;
    };

    const rotateYMatrix = (node: Node3D, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x = node.x * cos + node.z * sin;
      const z = -node.x * sin + node.z * cos;
      node.x = x;
      node.z = z;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const fov = 300;
      const cx = width / 2;
      const cy = height / 2;

      let hoverText: string | null = null;

      // Project & Draw 3D Nodes & Connecting Wireframe Lines
      const projectedNodes = nodes.map((node) => {
        rotateXMatrix(node, angleX);
        rotateYMatrix(node, angleY);

        const scale = fov / (fov + node.z);
        const x2d = node.x * scale + cx;
        const y2d = node.y * scale + cy;

        return { x: x2d, y: y2d, z: node.z, scale, raw: node };
      });

      // Draw wireframe connections
      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const n1 = projectedNodes[i];
          const n2 = projectedNodes[j];

          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 65 && n1.z > -50 && n2.z > -50) {
            const alpha = (1 - dist / 65) * 0.25 * ((n1.z + radius) / (2 * radius));
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // Sort by depth (Z-buffer)
      projectedNodes.sort((a, b) => a.z - b.z);

      // Render 3D node points
      projectedNodes.forEach((pn) => {
        const alpha = Math.max(0.1, (pn.z + radius) / (2 * radius));
        const r = Math.max(1, 2.5 * pn.scale);

        ctx.fillStyle = pn.raw.label ? '#00f0ff' : `rgba(255, 255, 255, ${alpha})`;
        ctx.shadowBlur = pn.raw.label ? 12 : 0;
        ctx.shadowColor = '#00f0ff';

        ctx.beginPath();
        ctx.arc(pn.x, pn.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (pn.raw.label && pn.z > 0) {
          hoverText = `${pn.raw.label}: ${pn.raw.value}`;
        }
      });

      if (hoverText !== activeStat) {
        setActiveStat(hoverText);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative border border-[#00f0ff]/30 rounded-2xl cyber-glass p-2 shadow-[0_0_25px_rgba(0,240,255,0.1)]">
        <canvas ref={canvasRef} className="cursor-grab active:cursor-grabbing" />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center pointer-events-none">
          <span className="text-[11px] font-mono font-bold text-[#00f0ff] uppercase tracking-widest bg-slate-950/80 px-3 py-1 rounded-full border border-slate-800">
            {activeStat || 'INTERACTIVE 3D MATRIX SPHERE (HOVER / DRAG)'}
          </span>
        </div>
      </div>
    </div>
  );
}
