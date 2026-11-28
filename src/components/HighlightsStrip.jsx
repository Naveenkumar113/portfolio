import React from 'react';
import { Briefcase, Layers, Rocket } from 'lucide-react';
import TiltCard from './TiltCard';

export default function HighlightsStrip() {
  const highlights = [
    {
      icon: Briefcase,
      stat: "1.6+ Years",
      title: "Production Software Development",
      description: "Engineering resilient async backend services, REST APIs, and responsive web SPAs."
    },
    {
      icon: Layers,
      stat: "Full-Stack Engineering",
      title: "End-to-End Backend & Frontend",
      description: "Python, FastAPI, and PostgreSQL paired seamlessly with React.js and modern state pipelines."
    },
    {
      icon: Rocket,
      stat: "Live Production",
      title: "Real-Time Deployed Web Apps",
      description: "Low-latency WebSockets, Meta WhatsApp automation, and high-concurrency database pooling."
    }
  ];

  return (
    <section className="relative z-10 py-8 border-y border-[#1E1E22] bg-[#0A0A0A]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <TiltCard
                key={idx}
                intensity={8}
                className="p-6 border border-[#1E1E22] hover:border-[#f6570a]/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-black border border-[#1E1E22] text-[#f6570a] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-sans text-xl font-bold text-white tracking-tight">
                      {item.stat}
                    </div>
                    <div className="text-xs font-semibold text-[#F4F4F5]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#71717A] leading-relaxed">
                      {item.description}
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
