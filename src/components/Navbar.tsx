import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles, FileText } from 'lucide-react';
import { useAccent } from '@/context/AccentContext';

interface NavbarProps {
  onContactClick?: () => void;
  onResumeClick?: () => void;
}

export default function Navbar({ onContactClick, onResumeClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const { accent } = useAccent();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Stack', href: '#stack' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/85 backdrop-blur-xl border-b border-[rgba(255,255,255,0.1)] py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left Brand Lock-up */}
          <a
            href="#"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Naveenkumar S."
          >
            {/* Square Accent Badge */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-poster text-base font-black tracking-tighter transition-transform duration-300 group-hover:scale-105 shadow-[0_0_15px_var(--accent-glow)]"
              style={{
                backgroundColor: accent.hex,
                color: accent.ink,
              }}
            >
              NS
            </div>
            {/* Wordmark */}
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-base tracking-tight text-white flex items-center gap-0.5">
                NAVEEN<span style={{ color: accent.hex }}>.DEV</span>
              </span>
              <span className="text-[10px] font-mono text-[#71717A] tracking-wider uppercase hidden sm:block">
                Full-Stack Engineer
              </span>
            </div>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0A0A0A]/90 px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.12)] shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative px-4 py-1.5 text-xs font-mono font-medium text-[#A1A1AA] hover:text-white transition-colors duration-200"
              >
                {hoveredLink === link.name && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  />
                )}
                <span>{link.name}</span>
                {hoveredLink === link.name && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                    style={{ backgroundColor: accent.hex }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Right Action: Availability Pill + Resume/Contact */}
          <div className="hidden md:flex items-center gap-3">
            {/* Live Availability Pill */}
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A] border border-[rgba(255,255,255,0.12)] hover:border-emerald-500/40 transition-all duration-200 text-xs font-mono text-[#E4E4E7]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-medium text-[#A1A1AA] group-hover:text-white transition-colors">
                Available for Freelance & SDE Roles
              </span>
            </a>

            {/* Resume Button */}
            {onResumeClick && (
              <button
                onClick={onResumeClick}
                className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold text-white bg-[#141416] hover:bg-[#1C1C20] border border-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.25)] transition-all flex items-center gap-1.5"
                title="View Verified Resume"
              >
                <FileText className="w-3.5 h-3.5 text-[#A1A1AA]" />
                <span className="hidden xl:inline">Resume</span>
              </button>
            )}

            {/* Primary Hire CTA */}
            <button
              onClick={onContactClick || ((e) => handleScrollTo(e as any, '#contact'))}
              className="relative group px-4 py-1.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-1.5 shadow-[0_0_15px_var(--accent-glow)] active:scale-95"
              style={{
                backgroundColor: accent.hex,
                color: accent.ink,
              }}
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="px-2.5 py-1 rounded-full bg-[#0A0A0A] border border-emerald-500/30 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#A1A1AA] hover:text-white rounded-xl bg-[#0A0A0A] border border-[rgba(255,255,255,0.12)] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-[rgba(255,255,255,0.12)] bg-black/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-mono text-[#D4D4D8] hover:text-white hover:bg-white/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                {onResumeClick && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onResumeClick();
                    }}
                    className="w-full py-2.5 rounded-xl text-xs font-mono font-semibold text-white bg-[#141416] border border-white/10 flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Resume</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onContactClick) onContactClick();
                    else {
                      const el = document.querySelector('#contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: accent.hex,
                    color: accent.ink,
                  }}
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
