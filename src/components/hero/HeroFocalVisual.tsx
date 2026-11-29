import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useAccent } from '@/context/AccentContext';
import { Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroFocalVisualProps {
  displayName?: string;
}

export default function HeroFocalVisual({ displayName = 'Naveen' }: HeroFocalVisualProps) {
  const { accent } = useAccent();
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Tilt Physics using Framer Motion springs
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  // Capitalize first name for tooltip greeting
  const formattedName = displayName
    ? displayName.charAt(0).toUpperCase() + displayName.slice(1).toLowerCase()
    : 'Naveen';

  return (
    <div className="relative w-full max-w-[360px] sm:max-w-[420px] mx-auto select-none perspective-[1200px]">
      
      {/* Ambient Room Lighting Glow */}
      <div
        className="absolute -inset-4 rounded-[2.5rem] blur-3xl opacity-50 transition-colors duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${accent.hex}35 0%, transparent 70%)`,
        }}
      />

      {/* Floating Dynamic Tooltip Badge on Hover */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={isHovered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 rounded-full bg-black/90 border border-white/20 text-white shadow-2xl backdrop-blur-xl flex items-center gap-2 pointer-events-none whitespace-nowrap"
      >
        <span className="text-sm">👋</span>
        <span className="text-xs font-mono font-semibold">
          Hi, I'm <span style={{ color: accent.hex }}>{formattedName}</span>
        </span>
      </motion.div>

      {/* 3D Interactive Card Frame */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-3xl p-3 bg-[#0A0A0C] border border-[rgba(255,255,255,0.12)] shadow-[0_25px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-shadow duration-300 group hover:border-[rgba(255,255,255,0.25)]"
      >
        {/* Inner Card Screen */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#141418] via-[#0E0E12] to-[#0A0A0A] border border-[rgba(255,255,255,0.08)] flex flex-col items-center justify-end min-h-[420px]">
          
          {/* Subtle Top Spotlight Glow */}
          <div
            className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b to-transparent pointer-events-none transition-colors duration-500"
            style={{
              backgroundImage: `linear-gradient(to bottom, ${accent.hex}22, transparent)`,
            }}
          />

          {/* Core Rim Light Bulb */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="w-64 h-64 rounded-full blur-[70px] opacity-40 transition-colors duration-700"
              style={{ backgroundColor: accent.hex }}
            />
          </div>

          {/* Top Frame Window Pill */}
          <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between px-3 py-1.5 rounded-xl bg-black/70 border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#A1A1AA]">
              <Terminal className="w-3 h-3 text-[var(--accent-color)]" />
              <span>naveen.dev/visual</span>
            </div>
          </div>

          {/* Real Cutout Portrait Image */}
          <div className="relative z-10 w-full flex items-end justify-center pt-8 px-4">
            {!imgError ? (
              <img
                src="/profile.png"
                alt="Naveenkumar S."
                onError={() => setImgError(true)}
                className="w-full max-h-[380px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] filter contrast-105 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-80 flex flex-col items-center justify-center text-center p-6 bg-[#0E0E12] rounded-xl border border-dashed border-white/10">
                <span className="font-heading font-bold text-xl text-white">Naveenkumar S.</span>
                <span className="text-xs text-[#A1A1AA] mt-1 font-mono">Full-Stack Software Developer</span>
              </div>
            )}
          </div>

          {/* Bottom Vignette */}
          <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/85 to-transparent pointer-events-none z-10" />

          {/* Bottom Verification Label */}
          <div className="absolute bottom-3 inset-x-3 z-20 px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 flex items-center justify-between shadow-xl">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: accent.hex }}
              />
              <span className="text-xs font-mono font-medium text-white flex items-center gap-1">
                {displayName || 'Naveenkumar S'}
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </span>
            </div>
            <span
              className="text-[11px] font-mono font-bold"
              style={{ color: accent.hex }}
            >
              Full-Stack Dev
            </span>
          </div>

        </div>

        {/* Clean Minimal Tech Pills (Edge-Anchored) */}
        <div className="absolute -top-3 -left-3 z-30">
          <div className="px-3 py-1 rounded-full bg-[#0A0A0C] border border-[rgba(255,255,255,0.15)] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5 hover:border-[var(--accent-color)] transition-colors">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent.hex }} />
            Python
          </div>
        </div>

        <div className="absolute -top-3 -right-3 z-30">
          <div className="px-3 py-1 rounded-full bg-[#0A0A0C] border border-[rgba(255,255,255,0.15)] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5 hover:border-emerald-400 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            FastAPI
          </div>
        </div>

        <div className="absolute bottom-16 -left-4 z-30">
          <div className="px-3 py-1 rounded-full bg-[#0A0A0C] border border-[rgba(255,255,255,0.15)] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5 hover:border-cyan-400 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            React.js
          </div>
        </div>

        <div className="absolute bottom-14 -right-4 z-30">
          <div className="px-3 py-1 rounded-full bg-[#0A0A0C] border border-[rgba(255,255,255,0.15)] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5 hover:border-blue-400 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            PostgreSQL
          </div>
        </div>

      </motion.div>
    </div>
  );
}
