import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar({ onContactClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Tech Stack', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e, href) => {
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
          ? 'bg-black/85 backdrop-blur-md border-b border-[#1F1F1F] py-3.5 shadow-lg shadow-black/50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left: Minimalist Monogram Logo */}
          <a
            href="#"
            className="group flex items-center gap-1.5 focus:outline-none"
            aria-label="Naveenkumar S."
          >
            <span className="font-heading font-extrabold text-2xl tracking-tighter text-white">
              NS<span className="text-[#f6570a] inline-block transition-transform duration-300 group-hover:scale-125">.</span>
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono text-[#71717A] tracking-wider uppercase pl-2.5 ml-2.5 border-l border-[#27272A]">
              FULL-STACK DEVELOPER
            </span>
          </a>

          {/* Desktop Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0A0A0A]/90 px-4 py-1.5 rounded-full border border-[#1F1F1F] shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onContactClick || ((e) => handleScrollTo(e, '#contact'))}
              className="relative group px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all duration-200 shadow-[0_0_20px_rgba(246,87,10,0.35)] hover:shadow-[0_0_30px_rgba(246,87,10,0.55)] flex items-center gap-1.5 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Hire / Contact
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onContactClick || ((e) => handleScrollTo(e, '#contact'))}
              className="px-3 py-1.5 rounded-full text-[11px] font-semibold text-white bg-[#f6570a] hover:bg-[#ff6a24] transition-colors"
            >
              Hire Me
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#A1A1AA] hover:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#f6570a]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A]/95 border-b border-[#1F1F1F] backdrop-blur-xl px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={onContactClick || ((e) => handleScrollTo(e, '#contact'))}
              className="w-full py-3 rounded-xl text-center text-xs font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] transition-colors flex items-center justify-center gap-2"
            >
              <span>Hire / Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
