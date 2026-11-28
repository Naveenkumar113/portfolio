import React from 'react';
import { Sparkles, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/projects';
import TiltCard from './TiltCard';

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 z-10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1F1F1F] text-[#f6570a] font-mono text-xs uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Production & Featured Works
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Featured <span className="text-[#f6570a]">Projects</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md">
            Architected for real-world reliability, sub-second latency, and immediate business ROI.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project) => {
            const isFlagship = project.featured;

            return (
              <TiltCard
                key={project.id}
                intensity={isFlagship ? 8 : 10}
                className={`p-6 sm:p-8 border ${
                  isFlagship
                    ? 'border-[#f6570a]/40 bg-gradient-to-b from-[#0F0F0F] via-[#0A0A0A] to-[#0A0A0A] shadow-[0_0_40px_rgba(246,87,10,0.12)]'
                    : 'border-[#1F1F1F] bg-[#0A0A0A]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Details & Tech */}
                  <div className={isFlagship ? 'lg:col-span-7 space-y-6' : 'lg:col-span-8 space-y-5'}>
                    
                    {/* Badge & Subtitle */}
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase ${
                          isFlagship
                            ? 'bg-[#f6570a] text-white shadow-[0_0_15px_rgba(246,87,10,0.4)]'
                            : 'bg-white/10 text-white/90 border border-white/10'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        {project.badge}
                      </span>
                      <span className="text-xs font-mono text-[#71717A]">
                        {project.subtitle}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Metrics / Key highlights */}
                    {project.metrics && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 border-y border-[#1F1F1F]">
                        {project.metrics.map((m, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <span className="text-[10px] font-mono text-[#71717A] uppercase block">
                              {m.label}
                            </span>
                            <span className="text-xs font-mono font-semibold text-white">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Stack Tags */}
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] block mb-2">
                        Technologies Deployed
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-black/60 border border-[#1F1F1F] text-[#E4E4E7] hover:border-[#f6570a]/40 hover:text-white transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_20px_rgba(246,87,10,0.3)] hover:shadow-[0_0_30px_rgba(246,87,10,0.5)] flex items-center gap-2"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] hover:text-white bg-[#0A0A0A] hover:bg-[#121212] border border-[#1F1F1F] hover:border-[#f6570a]/50 active:scale-95 transition-all flex items-center gap-2"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right Column: Visual Architecture Box */}
                  <div className={isFlagship ? 'lg:col-span-5' : 'lg:col-span-4'}>
                    <div className="relative rounded-2xl p-6 bg-black/80 border border-[#1F1F1F] overflow-hidden group">
                      
                      {/* Subtle Ambient Radial */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#f6570a]/20 rounded-full blur-3xl pointer-events-none" />

                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-3">
                          <span className="text-xs font-mono text-[#f6570a] font-semibold flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4" />
                            Production Verified
                          </span>
                          <span className="text-[11px] font-mono text-[#71717A]">
                            60fps Web UI
                          </span>
                        </div>

                        {/* Interactive Code / Architecture Preview Snippet */}
                        <div className="rounded-xl bg-[#080808] p-4 border border-[#181818] font-mono text-[11px] leading-relaxed text-[#A1A1AA] space-y-1">
                          <div className="text-[#f6570a]"># Architecture Highlights</div>
                          <div className="text-[#71717A]">// Real-time bed allocation engine</div>
                          <div className="text-white">class <span className="text-[#f6570a]">PropertyManager</span>:</div>
                          <div className="pl-3 text-[#A1A1AA]">async def notify_admin(event):</div>
                          <div className="pl-6 text-emerald-400">await ws.broadcast(event)</div>
                          <div className="pl-3 text-[#A1A1AA]">async def send_whatsapp_alert(phone):</div>
                          <div className="pl-6 text-cyan-400">await meta_api.dispatch_template(phone)</div>
                        </div>

                        {/* Quick Status Bar */}
                        <div className="pt-2 flex items-center justify-between text-xs text-[#71717A] font-mono">
                          <span>Status: Deployed</span>
                          <span className="text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            100% Uptime
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
