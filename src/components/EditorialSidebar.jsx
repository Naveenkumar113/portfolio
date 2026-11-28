import React, { useState } from 'react';
import { ArrowUpRight, Download, FileText, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function EditorialSidebar({ activeSection, onResumeOpen }) {
  const [roleTitle, setRoleTitle] = useState('Full-Stack Software Developer');

  const navItems = [
    { id: 'work', label: 'Work', index: '01' },
    { id: 'stack', label: 'Stack', index: '02' },
    { id: 'contact', label: 'Contact', index: '03' },
  ];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="lg:w-[38%] lg:h-screen lg:sticky lg:top-0 lg:flex lg:flex-col lg:justify-between p-6 sm:p-10 lg:p-12 lg:border-r border-hairline bg-[#09090B] z-20">
      
      {/* Top Block: Identity & Bio */}
      <div className="space-y-6">
        
        {/* Availability Pill */}
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#111114] border border-[#222228] text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-[#f6570a] animate-pulse" />
          <span className="text-[#A1A1AA]">Available for Full-Time Roles & Projects</span>
        </div>

        {/* Portrait & Profile Frame */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-[#111114] border border-[#222228] shadow-sm group">
          <img
            src="/profile.png"
            alt="Naveenkumar S."
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/80 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Headings */}
        <div className="space-y-1.5">
          <h1 className="font-sans text-3xl sm:text-4xl font-bold tracking-tighter text-[#F4F4F5]">
            Naveenkumar S<span className="text-[#f6570a]">.</span>
          </h1>

          {/* Role with subtitle support */}
          <div className="flex items-center gap-2">
            <p className="text-base sm:text-lg font-medium text-[#F4F4F5]">
              {roleTitle}
            </p>
            <button
              onClick={() =>
                setRoleTitle(
                  roleTitle === 'Full-Stack Software Developer'
                    ? 'Software Developer'
                    : 'Full-Stack Software Developer'
                )
              }
              title="Toggle role display format"
              className="text-[10px] font-mono text-[#71717A] hover:text-[#f6570a] px-1.5 py-0.5 rounded border border-[#222228] hover:border-[#f6570a]/40 transition-colors"
            >
              swap
            </button>
          </div>
        </div>

        {/* Concise 2-line Bio (Strictly Software Engineering) */}
        <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-md font-normal">
          Software developer with 1.6+ years of experience building scalable backend services, real-time WebSocket systems, and responsive web applications using Python, FastAPI, React, and PostgreSQL.
        </p>

        {/* Quick Social & Action Links */}
        <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono">
          <a
            href="https://www.linkedin.com/in/naveenkumar-s-softwaredeveloper/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111114] border border-[#222228] text-[#F4F4F5] hover:text-[#f6570a] hover:border-[#f6570a]/50 transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 text-[#71717A]" />
          </a>

          <a
            href="https://github.com/Naveenkumar113"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111114] border border-[#222228] text-[#F4F4F5] hover:text-[#f6570a] hover:border-[#f6570a]/50 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 text-[#71717A]" />
          </a>

          <button
            onClick={onResumeOpen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111114] border border-[#222228] text-[#f6570a] hover:bg-[#f6570a]/10 hover:border-[#f6570a]/50 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

      </div>

      {/* Center Navigation Index (Desktop Only) */}
      <nav className="hidden lg:block my-8 space-y-1">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`group flex items-center justify-between py-2.5 text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'text-[#f6570a] font-semibold pl-2 border-l-2 border-[#f6570a]'
                  : 'text-[#71717A] hover:text-[#F4F4F5]'
              }`}
            >
              <span>{item.label}</span>
              <span className={`text-[11px] ${isActive ? 'text-[#f6570a]' : 'text-[#3E3E48]'}`}>
                {item.index}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Bottom Metadata */}
      <div className="hidden lg:flex items-center justify-between pt-6 border-t border-hairline text-[11px] font-mono text-[#71717A]">
        <span>Chennai, India</span>
        <span>© 2026 Naveenkumar S.</span>
      </div>

    </aside>
  );
}
