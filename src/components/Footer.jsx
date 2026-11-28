import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#1E1E22] bg-[#0A0A0A] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            <span className="font-sans font-bold text-xl tracking-tighter text-white">
              NS<span className="text-[#f6570a]">.</span>
            </span>
            <span className="text-xs font-mono text-[#71717A] pl-3 border-l border-[#1E1E22]">
              © 2026 Naveenkumar S. All rights reserved.
            </span>
          </div>

          {/* Center: Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Naveenkumar113"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-black border border-[#1E1E22] text-[#A1A1AA] hover:text-white hover:border-[#f6570a]/40 transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/naveenkumar-s-softwaredeveloper/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-black border border-[#1E1E22] text-[#A1A1AA] hover:text-white hover:border-[#f6570a]/40 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Back to Top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-black border border-[#1E1E22] text-xs font-mono text-[#A1A1AA] hover:text-white hover:border-[#f6570a]/40 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#f6570a] transition-transform group-hover:-translate-y-0.5" />
          </button>

        </div>
      </div>
    </footer>
  );
}
