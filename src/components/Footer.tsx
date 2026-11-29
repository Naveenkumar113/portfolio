import React from 'react';
import { ArrowUp, ExternalLink, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { useAccent } from '@/context/AccentContext';

export default function Footer() {
  const { accent } = useAccent();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[rgba(255,255,255,0.08)] bg-black py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left: Brand Lock-up */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-poster text-xs font-black shadow-sm"
              style={{ backgroundColor: accent.hex, color: accent.ink }}
            >
              NS
            </div>
            <div>
              <span className="font-heading font-extrabold text-base tracking-tight text-white block">
                NAVEEN<span style={{ color: accent.hex }}>.DEV</span>
              </span>
              <span className="text-[11px] font-mono text-[#71717A]">
                Full-Stack Software Developer • 1.6+ Yrs Exp
              </span>
            </div>
          </div>

          {/* Center: Social & App Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Naveenkumar113"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#09090C] border border-[rgba(255,255,255,0.12)] text-[#A1A1AA] hover:text-white transition-colors"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/naveenkumar-s-softwaredeveloper/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#09090C] border border-[rgba(255,255,255,0.12)] text-[#A1A1AA] hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href="https://sri-lakshmi-pg-sigma.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-[#09090C] border border-[rgba(255,255,255,0.12)] text-xs font-mono text-[#A1A1AA] hover:text-white flex items-center gap-1.5 transition-colors"
              title="Sri Lakshmi PG Live App"
            >
              <span>Live App</span>
              <ExternalLink className="w-3 h-3 text-[#71717A]" />
            </a>
          </div>

          {/* Right: Copyright & Back to Top */}
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-mono text-[#71717A] hidden sm:block">
              © {new Date().getFullYear()} Naveenkumar S.
            </span>

            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-[#09090C] border border-[rgba(255,255,255,0.12)] text-xs font-mono text-[#A1A1AA] hover:text-white transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" style={{ color: accent.hex }} />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
