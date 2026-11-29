import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import CanvasGrid from './CanvasGrid';
import HeroPosterHeadline from './HeroPosterHeadline';
import HeroFocalVisual from './HeroFocalVisual';
import CredibilityStatCards from './CredibilityStatCards';
import { useAccent } from '@/context/AccentContext';

interface HeroCanvasProps {
  onContactClick?: () => void;
  onResumeClick?: () => void;
}

export default function HeroCanvas({ onContactClick }: HeroCanvasProps) {
  const { accent } = useAccent();

  // Rotating disciplines (strictly software engineering domains)
  const disciplines = [
    'Full-Stack Web Apps',
    'Scalable APIs',
    'Real-Time Systems',
    'Modern UI Systems',
  ];
  const [disciplineIdx, setDisciplineIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisciplineIdx((prev) => (prev + 1) % disciplines.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [disciplines.length]);

  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onContactClick) onContactClick();
    else {
      const target = document.querySelector('#contact');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="relative min-h-[90vh] pt-32 pb-20 overflow-hidden flex flex-col justify-between">
      
      {/* 1. Cursor-Lit Hairline Architectural Grid */}
      <CanvasGrid />

      {/* 2. Ambient Room & Floor Lighting */}
      <div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-25 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: accent.hex }}
      />
      <div
        className="absolute bottom-0 inset-x-0 h-32 opacity-20 pointer-events-none transition-colors duration-700"
        style={{
          background: `linear-gradient(to top, ${accent.hex}40, transparent)`,
        }}
      />

      {/* 3. Main Stage Layout (Full Width, Clean & Balanced) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ========================================================
           * LEFT EDITORIAL COPY COLUMN (7 Cols on desktop)
           * ======================================================== */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Rotating Craft Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#09090C] border border-[rgba(255,255,255,0.12)] shadow-sm">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: accent.hex }}
              />
              <span className="text-xs font-mono text-[#A1A1AA] flex items-center gap-1.5">
                <span>I engineer</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={disciplineIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="font-bold text-white tracking-tight"
                  >
                    {disciplines[disciplineIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            {/* Static Crisp Poster Headline */}
            <div>
              <HeroPosterHeadline />
            </div>

            {/* Professional Role Title */}
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#E4E4E7]">
                Full-Stack Software Developer
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#A1A1AA]">
                1.6+ Yrs Exp
              </span>
            </div>

            {/* Impactful Bio Description */}
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl font-normal font-sans">
              Full-Stack Software Developer with 1.6+ years of production experience. I build scalable web applications, real-time systems, and custom business software for startups and growing businesses.
            </p>

            {/* Dual CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              {/* Primary Filled CTA */}
              <a
                href="#work"
                onClick={scrollToWork}
                className="group px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-[0_0_25px_var(--accent-glow)] hover:shadow-[0_0_40px_var(--accent-glow)] flex items-center gap-2.5"
                style={{
                  backgroundColor: accent.hex,
                  color: accent.ink,
                }}
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              {/* Secondary Outlined CTA */}
              <a
                href="#contact"
                onClick={scrollToContact}
                className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-white bg-[#09090C] hover:bg-[#141418] border border-[rgba(255,255,255,0.15)] hover:border-white/30 active:scale-95 transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" style={{ color: accent.hex }} />
                <span>Let's Talk</span>
              </a>
            </div>

          </div>

          {/* ========================================================
           * RIGHT FOCAL ELEMENT (5 Cols on desktop)
           * ======================================================== */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center gap-8">
            {/* 3D Developer Card with Portrait Cutout */}
            <HeroFocalVisual />
          </div>

        </div>

        {/* ========================================================
         * BOTTOM FLOATING CREDIBILITY STAT CARDS (3 Glass Cards)
         * ======================================================== */}
        <div className="mt-14 pt-8 border-t border-[rgba(255,255,255,0.08)]">
          <CredibilityStatCards />
        </div>

      </div>

    </section>
  );
}
