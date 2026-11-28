import React from 'react';
import { Server, Layout, Database, Check } from 'lucide-react';
import { technicalCategories } from '../data/skills';
import TiltCard from './TiltCard';

export default function TechStackSection() {
  const iconMap = {
    'backend-realtime': Server,
    'frontend-ui': Layout,
    'databases-tools': Database,
  };

  return (
    <section id="stack" className="py-24 relative z-10 border-t border-[#1E1E22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 border-b border-[#1E1E22] pb-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#f6570a] font-semibold">
              Capabilities
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Tech Stack & Systems
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md font-sans">
            Disciplined software engineering toolchains applied across high-throughput production services.
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {technicalCategories.map((cat) => {
            const Icon = iconMap[cat.id] || Server;

            return (
              <TiltCard
                key={cat.id}
                intensity={10}
                className="p-6 sm:p-8 border border-[#1E1E22] bg-[#0A0A0A] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Category Header */}
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-black border border-[#1E1E22] text-[#f6570a]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-sans text-lg font-bold text-white tracking-tight">
                      {cat.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {cat.subtitle}
                  </p>

                  {/* Skills Tag Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono bg-black border border-[#1E1E22] text-[#E4E4E7] hover:border-[#f6570a]/40 hover:text-white transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1E1E22] flex items-center gap-2 text-xs font-mono text-[#71717A]">
                  <Check className="w-3.5 h-3.5 text-[#f6570a]" />
                  <span>Production Tested</span>
                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
