import React, { useEffect, useState, useRef } from 'react';
import { Folder, Globe, Calendar } from 'lucide-react';
import { useAccent } from '@/context/AccentContext';

export default function CredibilityStatCards() {
  const { accent } = useAccent();
  const [hasScrolledIn, setHasScrolledIn] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Smooth numeric counter animation
  const [expCount, setExpCount] = useState(0);
  const [focusCount, setFocusCount] = useState(0);
  const [stackCount, setStackCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasScrolledIn(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasScrolledIn) return;

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(1, elapsed / duration);
      // easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setExpCount(parseFloat((ease * 1.6).toFixed(1)));
      setFocusCount(Math.round(ease * 100));
      setStackCount(Math.round(ease * 10));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [hasScrolledIn]);

  const cards = [
    {
      icon: Folder,
      tag: 'EXPERIENCE',
      value: `${expCount}+`,
      label: 'Years Production Dev',
    },
    {
      icon: Globe,
      tag: 'FOCUS',
      value: `${focusCount}%`,
      label: 'Full-Stack Web Apps',
    },
    {
      icon: Calendar,
      tag: 'STACK',
      value: `${stackCount}+`,
      label: 'Core Technologies',
    },
  ];

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full"
    >
      {cards.map((card, idx) => {
        const Icon = card.icon;

        return (
          <div
            key={idx}
            className="group relative p-4 rounded-2xl bg-[#09090C]/90 border border-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.25)] shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
          >
            {/* Top row: Icon + Tag */}
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white group-hover:border-[var(--accent-color)] transition-colors">
                <Icon className="w-4 h-4" style={{ color: accent.hex }} />
              </div>
              <span className="text-[10px] font-mono tracking-wider uppercase text-[#71717A] font-bold">
                {card.tag}
              </span>
            </div>

            {/* Stat number */}
            <div className="font-poster text-2xl sm:text-3xl font-black text-white tracking-tight flex items-baseline gap-1 my-1">
              <span>{card.value}</span>
            </div>

            {/* Description */}
            <p className="text-xs font-mono text-[#A1A1AA] leading-tight">
              {card.label}
            </p>

            {/* Subtle bottom accent line on hover */}
            <div
              className="absolute bottom-0 inset-x-4 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ backgroundColor: accent.hex }}
            />
          </div>
        );
      })}
    </div>
  );
}
