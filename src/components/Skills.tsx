import React from 'react';
import { Server, Layout, Database, Cpu, Sparkles, Check, Briefcase, GraduationCap, Calendar, ArrowRight } from 'lucide-react';
import { skillCategories, timelineData } from '../data/skills';
import { useAccent } from '@/context/AccentContext';

export default function Skills() {
  const { accent } = useAccent();

  const iconMap: Record<string, React.ElementType> = {
    Server: Server,
    Layout: Layout,
    Database: Database,
    Cpu: Cpu,
  };

  return (
    <section id="stack" className="relative py-28 z-10 border-t border-[rgba(255,255,255,0.08)] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================
         * 1. CATEGORIZED BENTO GRID
         * ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#09090C] border border-[rgba(255,255,255,0.12)] font-mono text-xs uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" style={{ color: accent.hex }} />
              <span className="text-[#A1A1AA]">Core Engineering Competencies</span>
            </div>
            <h2 className="font-poster text-4xl sm:text-6xl font-black text-white tracking-tight uppercase leading-[0.92]">
              Technical <span style={{ color: accent.hex }}>Stack</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md font-sans">
            Disciplined software engineering toolchains applied across high-throughput production services and responsive applications.
          </p>
        </div>

        {/* 3-Column Categorized Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {skillCategories.map((category) => {
            const IconComponent = iconMap[category.icon] || Server;

            return (
              <div
                key={category.id}
                className="group relative rounded-3xl p-6 sm:p-8 bg-[#09090C] border border-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.25)] shadow-xl backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-black border border-white/10 shadow-inner">
                        <IconComponent className="w-6 h-6" style={{ color: accent.hex }} />
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  {/* Category Description */}
                  <p className="text-xs sm:text-sm text-[#A1A1AA] mb-6 leading-relaxed font-sans">
                    {category.description}
                  </p>

                  {/* Skills Tag Cloud */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                          skill.highlight
                            ? 'bg-black text-white border font-semibold shadow-sm'
                            : 'bg-black/40 text-[#A1A1AA] border border-white/5 hover:text-white'
                        }`}
                        style={{
                          borderColor: skill.highlight ? `${accent.hex}60` : undefined,
                          boxShadow: skill.highlight ? `0 0 12px ${accent.glow}` : undefined,
                        }}
                      >
                        {skill.highlight && (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: accent.hex }}
                          />
                        )}
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Core Highlight Bar */}
                <div className="pt-4 border-t border-[rgba(255,255,255,0.08)] flex items-start gap-2 text-xs font-mono text-[#71717A]">
                  <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accent.hex }} />
                  <span className="text-[#A1A1AA] leading-snug">{category.coreHighlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================
         * 2. EXPERIENCE & EDUCATION TIMELINE
         * ======================================================== */}
        <div id="experience" className="pt-8 border-t border-[rgba(255,255,255,0.08)] scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#09090C] border border-[rgba(255,255,255,0.12)] font-mono text-xs uppercase tracking-wider mb-3">
                <Briefcase className="w-3.5 h-3.5" style={{ color: accent.hex }} />
                <span className="text-[#A1A1AA]">Career Trajectory</span>
              </div>
              <h2 className="font-poster text-4xl sm:text-6xl font-black text-white tracking-tight uppercase leading-[0.92]">
                Professional <span style={{ color: accent.hex }}>Experience</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md font-sans">
              1.6+ years of commercial and startup experience translating business problems into high-reliability software architectures.
            </p>
          </div>

          {/* Timeline Cards */}
          <div className="space-y-6">
            {timelineData.map((item, idx) => {
              return (
                <div
                  key={item.id}
                  className="group relative rounded-3xl p-6 sm:p-8 bg-[#09090C] border border-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.25)] shadow-xl transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[rgba(255,255,255,0.08)] pb-4 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${accent.hex}20`,
                            color: accent.hex,
                            border: `1px solid ${accent.hex}40`,
                          }}
                        >
                          {item.type}
                        </span>
                        <span className="text-xs font-mono text-[#71717A] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-xs sm:text-sm font-mono text-[#A1A1AA] mt-0.5">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#D4D4D8] mb-4 font-sans leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#A1A1AA] font-sans">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: accent.hex }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
