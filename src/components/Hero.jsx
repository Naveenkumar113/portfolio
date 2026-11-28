import React, { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import TiltCard from './TiltCard';

export default function Hero({ onResumeOpen }) {
  const [imgError, setImgError] = useState(false);

  const scrollToWork = (e) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      
      {/* Understated Dot Grid & Subtle Glow */}
      <div className="absolute inset-0 hero-dot-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-[#f6570a]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ========================================================
           * LEFT COLUMN (60% on desktop)
           * ======================================================== */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1E1E22]">
              <span className="w-2 h-2 rounded-full bg-[#f6570a] animate-pulse" />
              <span className="text-xs font-mono text-[#F4F4F5] tracking-tight">
                Available for Full-Time Roles & Freelance Projects
              </span>
            </div>

            {/* Headline & Role */}
            <div className="space-y-2">
              <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FFFFFF]">
                Naveenkumar S<span className="text-[#f6570a]">.</span>
              </h1>
              <p className="font-sans text-xl sm:text-2xl font-semibold text-[#f6570a]">
                Full-Stack Software Developer
              </p>
            </div>

            {/* 2 Crisp Impactful Bio Lines */}
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl font-normal">
              1.6+ years of production experience architecting scalable backends, real-time WebSocket systems, and responsive web applications with Python, FastAPI, React, and PostgreSQL.
            </p>

            {/* Action Buttons Row */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              {/* Primary CTA */}
              <a
                href="#work"
                onClick={scrollToWork}
                className="group px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_20px_rgba(246,87,10,0.3)] hover:shadow-[0_0_30px_rgba(246,87,10,0.45)] flex items-center gap-2"
              >
                <span>View Live Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Secondary Download Resume */}
              <button
                onClick={onResumeOpen}
                className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFFFFF] bg-[#0A0A0A] hover:bg-[#121215] border border-[#1E1E22] hover:border-[#f6570a]/40 active:scale-95 transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#f6570a]" />
                <span>Download Resume</span>
              </button>

              {/* Clean Social Icon Buttons */}
              <div className="flex items-center gap-2 sm:pl-3 sm:border-l border-[#1E1E22]">
                <a
                  href="https://www.linkedin.com/in/naveenkumar-s-softwaredeveloper/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0A0A0A] border border-[#1E1E22] text-[#A1A1AA] hover:text-[#FFFFFF] hover:border-[#f6570a]/40 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/Naveenkumar113"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0A0A0A] border border-[#1E1E22] text-[#A1A1AA] hover:text-[#FFFFFF] hover:border-[#f6570a]/40 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* ========================================================
           * RIGHT COLUMN (40% on desktop)
           * 3D Interactive Portrait Card with Clean Edge Anchored Pills
           * ======================================================== */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              
              {/* Soft Rim Glow Backdrop */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#f6570a]/20 via-transparent to-[#f6570a]/10 blur-xl opacity-60" />

              {/* 3D Tilt Portrait Card */}
              <TiltCard
                intensity={12}
                className="p-3 bg-[#0A0A0A] border border-[#1E1E22] rounded-3xl shadow-elevated relative"
              >
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#141418] to-[#0A0A0A] border border-[#1E1E22] flex flex-col items-center justify-end min-h-[400px]">
                  
                  {/* Subtle Top Inner Spotlight */}
                  <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#f6570a]/10 to-transparent pointer-events-none" />

                  {/* Soft Orange Core Rim Light */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-56 h-56 rounded-full bg-[#f6570a]/15 blur-[50px]" />
                  </div>

                  {/* Portrait Cutout */}
                  <div className="relative z-10 w-full flex items-end justify-center pt-6 px-4">
                    {!imgError ? (
                      <img
                        src="/profile.png"
                        alt="Naveenkumar S."
                        onError={() => setImgError(true)}
                        className="w-full max-h-[360px] object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] filter contrast-105"
                      />
                    ) : (
                      <div className="w-full h-72 flex flex-col items-center justify-center text-center p-6 bg-[#0A0A0A]">
                        <span className="font-bold text-lg text-white">Naveenkumar S.</span>
                        <span className="text-xs text-[#A1A1AA] mt-1">Full-Stack Software Developer</span>
                      </div>
                    )}
                  </div>

                  {/* Bottom Vignette */}
                  <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent pointer-events-none z-10" />

                  {/* Bottom Verification Label */}
                  <div className="absolute bottom-3 inset-x-3 z-20 px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-[#1E1E22] flex items-center justify-between">
                    <span className="text-xs font-mono font-medium text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f6570a]" />
                      Naveenkumar S.
                    </span>
                    <span className="text-[11px] font-mono text-[#f6570a] font-semibold">
                      Full-Stack Dev
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Clean Minimal Tech Pills (Edge-Anchored without covering face) */}
              <div className="absolute -top-3 -left-3 z-30">
                <div className="px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1E1E22] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f6570a]" />
                  Python
                </div>
              </div>

              <div className="absolute -top-3 -right-3 z-30">
                <div className="px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1E1E22] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  FastAPI
                </div>
              </div>

              <div className="absolute bottom-16 -left-3 z-30">
                <div className="px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1E1E22] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  React.js
                </div>
              </div>

              <div className="absolute bottom-14 -right-3 z-30">
                <div className="px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1E1E22] shadow-lg backdrop-blur-md text-xs font-mono font-medium text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  PostgreSQL
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
