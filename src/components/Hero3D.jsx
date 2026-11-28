import React, { useState } from 'react';
import { ArrowUpRight, Download, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import TiltCard from './TiltCard';

export default function Hero3D({ onResumeOpen }) {
  const [imgError, setImgError] = useState(false);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative min-h-[92vh] pt-32 pb-16 flex items-center justify-center overflow-hidden scroll-mt-24"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f6570a]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ========================================================
           * LEFT COLUMN (60% on desktop)
           * ======================================================== */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0A0A0A] border border-[#1F1F1F] shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f6570a] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f6570a]"></span>
              </span>
              <span className="text-xs font-mono font-medium text-[#E4E4E7] tracking-tight">
                Available for Full-Time Roles & Freelance Projects
              </span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
                Naveenkumar <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#f6570a]">S.</span>
              </h1>
              
              {/* Bold Sub-headline (Strictly Full-Stack Software Developer) */}
              <p className="mt-3 text-lg sm:text-xl lg:text-2xl font-heading font-semibold text-[#f6570a] flex items-center gap-2 flex-wrap">
                Full-Stack Software Developer
              </p>
            </div>

            {/* Value Pitch (2 crisp lines, no fluff) */}
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl font-normal">
              1.6+ years of production experience architecting scalable backends, real-time WebSocket systems, and responsive web applications with Python, FastAPI, React, and PostgreSQL.
            </p>

            {/* Action Buttons & Socials */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              {/* Primary CTA */}
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="group px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all duration-200 shadow-[0_0_25px_rgba(246,87,10,0.35)] hover:shadow-[0_0_35px_rgba(246,87,10,0.55)] flex items-center gap-2"
              >
                <span>View Live Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Secondary Download Resume Button */}
              <button
                onClick={onResumeOpen}
                className="group px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0A0A0A] hover:bg-[#121212] border border-[#1F1F1F] hover:border-[#f6570a]/60 active:scale-95 transition-all duration-200 flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4 text-[#f6570a] transition-transform group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </button>

              {/* Social Icon Links */}
              <div className="flex items-center gap-2.5 sm:pl-3 sm:border-l border-[#1F1F1F]">
                <a
                  href="https://www.linkedin.com/in/naveenkumar-s-softwaredeveloper/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0A0A0A] border border-[#1F1F1F] text-[#A1A1AA] hover:text-white hover:border-[#f6570a]/60 hover:shadow-[0_0_15px_rgba(246,87,10,0.2)] transition-all duration-200"
                  aria-label="Naveenkumar LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/Naveenkumar113"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0A0A0A] border border-[#1F1F1F] text-[#A1A1AA] hover:text-white hover:border-[#f6570a]/60 hover:shadow-[0_0_15px_rgba(246,87,10,0.2)] transition-all duration-200"
                  aria-label="Naveenkumar GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Micro Highlights */}
            <div className="pt-3 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#71717A] font-mono">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f6570a]" /> Zero Latency WebSockets
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f6570a]" /> Meta WhatsApp Automation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f6570a]" /> PostgreSQL Pooling
              </span>
            </div>

          </div>

          {/* ========================================================
           * RIGHT COLUMN (40% on desktop)
           * 3D Floating Glass/Neon-Bordered Portrait Frame
           * ======================================================== */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              
              {/* Outer Decorative Neon Glow Backdrop */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#f6570a]/40 via-transparent to-[#f6570a]/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />

              {/* 3D Tilt Card Container */}
              <TiltCard
                intensity={16}
                className="p-3 bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl shadow-2xl relative"
              >
                {/* 3D Frame Inner Matting */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#141414] to-[#0A0A0A] border border-[#27272A]/70 flex flex-col items-center justify-end min-h-[420px]">
                  
                  {/* Subtle Top Inner Spotlight Glow */}
                  <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#f6570a]/15 to-transparent pointer-events-none" />

                  {/* Dark Radial Core Rim Light Behind Photo */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-64 h-64 rounded-full bg-[#f6570a]/20 blur-[60px]" />
                  </div>

                  {/* Profile Picture with Transparent Cutout */}
                  <div className="relative z-10 w-full flex items-end justify-center pt-6 px-4">
                    {!imgError ? (
                      <img
                        src="/profile.png"
                        alt="Naveenkumar S."
                        onError={() => setImgError(true)}
                        className="w-full max-h-[380px] object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] filter contrast-105"
                      />
                    ) : (
                      <div className="w-full h-80 flex flex-col items-center justify-center text-center p-6 bg-[#121212] rounded-xl border border-dashed border-[#27272A]">
                        <span className="font-heading font-bold text-xl text-white">Naveenkumar S.</span>
                        <span className="text-xs text-[#A1A1AA] mt-1">Full-Stack Software Developer</span>
                      </div>
                    )}
                  </div>

                  {/* Subtle Bottom Vignette to blend shirt edge cleanly */}
                  <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent pointer-events-none z-10" />

                  {/* Bottom Verification Label */}
                  <div className="absolute bottom-3 inset-x-3 z-20 px-3.5 py-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#f6570a] animate-pulse" />
                      <span className="text-xs font-mono font-medium text-white">Naveenkumar S.</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#f6570a] tracking-wider uppercase font-semibold">
                      Full-Stack Dev
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Orbiting / Floating Tech Badges */}
              <div className="absolute -top-3 -left-4 sm:-left-6 z-30 animate-float-slow">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A0A0A]/95 border border-[#1F1F1F] shadow-[0_4px_20px_rgba(0,0,0,0.7)] backdrop-blur-md hover:border-[#f6570a]/60 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-[#f6570a]" />
                  <span className="text-xs font-mono font-semibold text-white">Python</span>
                </div>
              </div>

              <div className="absolute -top-4 -right-2 sm:-right-4 z-30 animate-float-reverse">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A0A0A]/95 border border-[#1F1F1F] shadow-[0_4px_20px_rgba(0,0,0,0.7)] backdrop-blur-md hover:border-[#f6570a]/60 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-mono font-semibold text-white">FastAPI</span>
                </div>
              </div>

              <div className="absolute bottom-16 -left-4 sm:-left-6 z-30 animate-float-reverse">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A0A0A]/95 border border-[#1F1F1F] shadow-[0_4px_20px_rgba(0,0,0,0.7)] backdrop-blur-md hover:border-[#f6570a]/60 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="text-xs font-mono font-semibold text-white">React.js</span>
                </div>
              </div>

              <div className="absolute bottom-12 -right-3 sm:-right-5 z-30 animate-float-slow">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A0A0A]/95 border border-[#1F1F1F] shadow-[0_4px_20px_rgba(0,0,0,0.7)] backdrop-blur-md hover:border-[#f6570a]/60 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="text-xs font-mono font-semibold text-white">PostgreSQL</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
