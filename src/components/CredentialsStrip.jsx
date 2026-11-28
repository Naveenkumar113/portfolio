import React from 'react';
import { Briefcase, Layers, Cpu, Rocket } from 'lucide-react';
import TiltCard from './TiltCard';

export default function CredentialsStrip() {
  const credentials = [
    {
      icon: Briefcase,
      stat: '1.6+ Years',
      label: 'Production Software Dev',
      desc: 'Scalable backends, async architectures & REST APIs',
    },
    {
      icon: Layers,
      stat: 'Full-Stack Architecture',
      label: 'End-to-End Engineering',
      desc: 'FastAPI, React.js & optimized data flow pipelines',
    },
    {
      icon: Cpu,
      stat: 'Real-Time Systems',
      label: 'Bidirectional State Sync',
      desc: 'Zero-latency WebSockets & concurrent multi-user sync',
    },
    {
      icon: Rocket,
      stat: 'Live Production',
      label: 'Deployed SaaS & Operations',
      desc: 'Automated WhatsApp workflows & connection pooling',
    },
  ];

  return (
    <section className="relative z-10 py-8 border-y border-[#1F1F1F] bg-[#0A0A0A]/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {credentials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <TiltCard
                key={idx}
                intensity={8}
                className="p-5 border border-[#1F1F1F] hover:border-[#f6570a]/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-black border border-[#1F1F1F] text-[#f6570a] shadow-inner shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-1.5">
                      {item.stat}
                    </div>
                    <div className="text-xs font-semibold text-white/90 mt-0.5">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[#71717A] mt-1 leading-normal font-sans">
                      {item.desc}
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
