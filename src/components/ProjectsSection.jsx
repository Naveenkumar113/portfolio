import React from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/projects';
import TiltCard from './TiltCard';

export default function ProjectsSection() {
  return (
    <section id="work" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 border-b border-[#1E1E22] pb-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#f6570a] font-semibold">
              Featured Work
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Production Projects
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md font-sans">
            Engineered with modern architecture patterns, real-time protocols, and automated client workflows.
          </p>
        </div>

        {/* Project Cards List */}
        <div className="space-y-10">
          {projects.map((project) => {
            const isFlagship = project.featured;

            return (
              <TiltCard
                key={project.id}
                intensity={isFlagship ? 8 : 10}
                className={`p-6 sm:p-10 border ${
                  isFlagship
                    ? 'border-[#f6570a]/40 bg-gradient-to-b from-[#121215] to-[#0A0A0A]'
                    : 'border-[#1E1E22] bg-[#0A0A0A]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Details */}
                  <div className={isFlagship ? 'lg:col-span-7 space-y-6' : 'lg:col-span-8 space-y-5'}>
                    
                    {/* Badge */}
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

                    {/* Title */}
                    <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Metrics / Highlights Grid */}
                    {project.metrics && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-[#1E1E22]">
                        {project.metrics.map((m, idx) => (
                          <div key={idx} className="space-y-1">
                            <span className="text-[10px] font-mono text-[#71717A] uppercase block">
                              {m.label}
                            </span>
                            <span className="text-xs font-mono font-semibold text-[#F4F4F5] block">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Stack Pills */}
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] block mb-2">
                        Technologies Deployed
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-black border border-[#1E1E22] text-[#E4E4E7]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions Row */}
                    <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_20px_rgba(246,87,10,0.3)] flex items-center gap-2"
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
                          className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] hover:text-white bg-black hover:bg-[#121215] border border-[#1E1E22] hover:border-[#f6570a]/40 active:scale-95 transition-all flex items-center gap-2"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right Column: Code/Architecture Visual Box */}
                  <div className={isFlagship ? 'lg:col-span-5' : 'lg:col-span-4'}>
                    <div className="rounded-2xl p-6 bg-black border border-[#1E1E22] space-y-4">
                      <div className="flex items-center justify-between border-b border-[#1E1E22] pb-3 text-xs font-mono">
                        <span className="text-[#f6570a] font-semibold flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4" />
                          Production Architecture
                        </span>
                        <span className="text-[#71717A]">
                          Vercel + FastAPI
                        </span>
                      </div>

                      {/* Code Preview */}
                      <div className="rounded-xl bg-[#070709] p-4 border border-[#18181C] font-mono text-[11px] leading-relaxed text-[#A1A1AA] space-y-1.5">
                        <div className="text-[#f6570a]"># Real-Time Operational Pipeline</div>
                        <div className="text-[#71717A]">// Concurrent tenant allocation engine</div>
                        <div className="text-white">class <span className="text-[#f6570a]">PGOperationsEngine</span>:</div>
                        <div className="pl-3 text-[#A1A1AA]">async def broadcast_room_state(room_id):</div>
                        <div className="pl-6 text-emerald-400">await ws_manager.emit(event="ROOM_UPDATE")</div>
                        <div className="pl-3 text-[#A1A1AA]">async def dispatch_whatsapp_reminder(phone):</div>
                        <div className="pl-6 text-cyan-400">await meta_whatsapp.send_payment_notice(phone)</div>
                      </div>

                      <div className="pt-1 flex items-center justify-between text-xs text-[#71717A] font-mono">
                        <span>Status: Active</span>
                        <span className="text-emerald-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live & Verified
                        </span>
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
