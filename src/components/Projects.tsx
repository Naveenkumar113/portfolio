import React from 'react';
import { Sparkles, ExternalLink, ArrowUpRight, CheckCircle2, ShieldCheck, Layers, GitFork } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/projects';
import { useAccent } from '@/context/AccentContext';

export default function Projects() {
  const { accent } = useAccent();

  return (
    <section id="work" className="relative py-28 z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#09090C] border border-[rgba(255,255,255,0.12)] font-mono text-xs uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" style={{ color: accent.hex }} />
              <span className="text-[#A1A1AA]">Engineered for Production</span>
            </div>
            <h2 className="font-poster text-4xl sm:text-6xl font-black text-white tracking-tight uppercase leading-[0.92]">
              Selected <span style={{ color: accent.hex }}>Work</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md font-sans">
            Production-grade systems, high-concurrency backends, and responsive frontends engineered for reliability and sub-second latency.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-10">
          {projects.map((project) => {
            const isFlagship = project.featured;

            return (
              <div
                key={project.id}
                className={`relative rounded-3xl p-6 sm:p-10 border transition-all duration-300 group overflow-hidden ${
                  isFlagship
                    ? 'bg-gradient-to-b from-[#111116] via-[#0A0A0E] to-[#0A0A0A] shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
                    : 'bg-[#09090C] hover:bg-[#0E0E12]'
                }`}
                style={{
                  borderColor: isFlagship ? `${accent.hex}50` : 'rgba(255, 255, 255, 0.12)',
                  boxShadow: isFlagship ? `0 0 35px ${accent.glow}` : undefined,
                }}
              >
                {/* Subtle Ambient Radial Highlight on Flagship */}
                {isFlagship && (
                  <div
                    className="absolute -top-24 right-0 w-96 h-96 rounded-full blur-[120px] opacity-20 pointer-events-none transition-colors duration-500"
                    style={{ backgroundColor: accent.hex }}
                  />
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column: Details & Tech */}
                  <div className="lg:col-span-7 space-y-6">
                    
                    {/* Badge & Tag Row */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider shadow-sm"
                        style={{
                          backgroundColor: isFlagship ? accent.hex : 'rgba(255,255,255,0.1)',
                          color: isFlagship ? accent.ink : '#ffffff',
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        {project.badge}
                      </span>
                      <span className="text-xs font-mono text-[#71717A] px-2 py-0.5 rounded bg-white/5 border border-white/5">
                        {project.tag}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="space-y-1">
                      <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-mono text-[#A1A1AA]">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {/* Metrics / Architecture highlights */}
                    {project.metrics && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-[rgba(255,255,255,0.1)]">
                        {project.metrics.map((m, idx) => (
                          <div key={idx} className="space-y-1">
                            <span className="text-[10px] font-mono text-[#71717A] uppercase font-bold block">
                              {m.label}
                            </span>
                            <span className="text-xs font-mono font-semibold text-white block leading-snug">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Stack Badges */}
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#71717A] font-bold block mb-2">
                        Technologies Deployed
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-black/60 border border-[rgba(255,255,255,0.1)] text-[#D4D4D8] hover:border-[var(--accent-color)] hover:text-white transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-2 active:scale-95 shadow-[0_0_20px_var(--accent-glow)]"
                          style={{
                            backgroundColor: accent.hex,
                            color: accent.ink,
                          }}
                        >
                          <span>Live Production App</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl text-xs font-mono font-medium text-white bg-[#141418] hover:bg-[#1E1E24] border border-[rgba(255,255,255,0.12)] hover:border-white/25 transition-colors flex items-center gap-2"
                        >
                          <GithubIcon className="w-3.5 h-3.5 text-[#A1A1AA]" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right Column: Visual Architecture Preview */}
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <div className="rounded-2xl p-5 bg-[#050507] border border-[rgba(255,255,255,0.1)] space-y-4">
                      
                      {/* Terminal-like Window Header */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-[11px] font-mono text-[#71717A]">
                          system.spec — {project.id}
                        </span>
                      </div>

                      {/* Architecture Callout Cards */}
                      <div className="space-y-2.5 text-xs font-mono">
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                          <span className="text-[10px] text-[#71717A] uppercase block">Platform Category</span>
                          <span className="text-white font-semibold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent.hex }} />
                            {project.tag}
                          </span>
                        </div>

                        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                          <span className="text-[10px] text-[#71717A] uppercase block">Operational Status</span>
                          <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {isFlagship ? 'Active Live Deployment on Vercel' : 'Modular Codebase Ready'}
                          </span>
                        </div>

                        {project.liveUrl && (
                          <div className="p-3 rounded-xl bg-black border border-white/10 flex items-center justify-between">
                            <span className="text-[#A1A1AA] truncate text-[11px]">{project.liveUrl}</span>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 text-[#A1A1AA] hover:text-white"
                              title="Visit URL"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        )}
                      </div>

                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
