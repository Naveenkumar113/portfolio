import React from 'react';
import { Server, Layout, Database, Cpu, Sparkles, Check } from 'lucide-react';
import { skillCategories } from '../data/skills';
import TiltCard from './TiltCard';

export default function Skills() {
  const iconMap = {
    Server: Server,
    Layout: Layout,
    Database: Database,
    Cpu: Cpu,
  };

  return (
    <section id="skills" className="relative py-24 z-10 border-t border-[#1F1F1F] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0A0A0A] border border-[#1F1F1F] text-[#f6570a] font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Core Competencies & Stack
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-[#f6570a]">Proficiency</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto">
            Disciplined software engineering toolchains applied across high-throughput production services and responsive applications.
          </p>
        </div>

        {/* 4 Categorized Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const IconComponent = iconMap[category.icon] || Server;

            return (
              <TiltCard
                key={category.id}
                intensity={8}
                className="p-6 sm:p-8 border border-[#1F1F1F] bg-[#0A0A0A] flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-black border border-[#1F1F1F] text-[#f6570a] shadow-inner">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  {/* Category Description */}
                  <p className="text-xs sm:text-sm text-[#A1A1AA] mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skills Tag Cloud */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                          skill.highlight
                            ? 'bg-black text-white border border-[#f6570a]/50 shadow-[0_0_12px_rgba(246,87,10,0.15)] font-semibold'
                            : 'bg-black/40 text-[#A1A1AA] border border-[#1F1F1F] hover:text-white'
                        }`}
                      >
                        {skill.highlight && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f6570a]" />
                        )}
                        {skill.name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Core Highlight Bar */}
                <div className="pt-4 border-t border-[#1F1F1F] flex items-center gap-2 text-xs font-mono text-[#71717A]">
                  <Check className="w-3.5 h-3.5 text-[#f6570a] shrink-0" />
                  <span className="text-[#A1A1AA]">{category.coreHighlight}</span>
                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
