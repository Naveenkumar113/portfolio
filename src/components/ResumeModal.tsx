import React from 'react';
import { X, Download, FileText, Mail, Phone, ExternalLink, Briefcase, Code2, CheckCircle2 } from 'lucide-react';
import { useAccent } from '@/context/AccentContext';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { accent } = useAccent();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#09090C] border border-[rgba(255,255,255,0.15)] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.1)] flex items-center justify-between bg-black/90">
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-xl text-white shadow-sm"
              style={{ backgroundColor: `${accent.hex}25` }}
            >
              <FileText className="w-5 h-5" style={{ color: accent.hex }} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Naveenkumar S. — Verified Resume
              </h3>
              <p className="text-xs font-mono text-[#71717A]">
                Software Developer | +91 9123596035 | naveenkumarstalin1@gmail.com
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#71717A] hover:text-white rounded-xl hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-[#A1A1AA] font-sans">
          
          {/* Quick PDF Action Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#121216] via-[#0E0E12] to-black border border-[rgba(255,255,255,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-xs font-mono font-semibold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Official Resume PDF Available
              </span>
              <span className="text-[11px] font-mono text-[#71717A] block">
                Two-page verified document (PALMDIGITALZ Experience & Systems)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-black border border-white/10 text-white hover:border-white/30 text-xs font-mono font-medium flex items-center gap-1.5 transition-colors"
              >
                <span>Preview PDF</span>
                <ExternalLink className="w-3 h-3 text-[#71717A]" />
              </a>
              <a
                href="/resume.pdf"
                download="Naveenkumar_S_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-md transition-all active:scale-95"
                style={{
                  backgroundColor: accent.hex,
                  color: accent.ink,
                }}
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-3">
            <h4
              className="text-xs font-mono uppercase tracking-wider font-bold flex items-center gap-1.5"
              style={{ color: accent.hex }}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Professional Experience
            </h4>
            <div className="p-4 rounded-2xl bg-[#050508] border border-[rgba(255,255,255,0.08)] space-y-3">
              <div className="flex justify-between items-baseline flex-wrap gap-2 border-b border-white/5 pb-2">
                <div>
                  <span className="font-semibold text-sm text-white block">
                    LET US SUPPORT PVT.LTD (PALMDIGITALZ)
                  </span>
                  <span className="text-xs font-mono" style={{ color: accent.hex }}>
                    Software Developer — Chennai, INDIA
                  </span>
                </div>
                <span className="text-xs font-mono text-[#71717A]">
                  June 2025 – Present
                </span>
              </div>
              <ul className="space-y-1.5 list-disc list-inside text-[#A1A1AA] leading-relaxed">
                <li>
                  <strong className="text-white">PALMALL Platform:</strong> Engineered comprehensive legacy modernization engine processing COBOL/JCL codebases into microservices.
                </li>
                <li>
                  <strong className="text-white">PalmKey Backend:</strong> Developed backend services using Java, Spring Boot, and PostgreSQL, leveraging ANTLR4 to generate ASTs and Neo4j to model complex program dependencies.
                </li>
                <li>
                  <strong className="text-white">PalmArk Engine:</strong> Implemented logic extraction engine to automatically generate business rules, use case diagrams, and technical documentation.
                </li>
              </ul>
            </div>
          </div>

          {/* Technical Projects */}
          <div className="space-y-3">
            <h4
              className="text-xs font-mono uppercase tracking-wider font-bold flex items-center gap-1.5"
              style={{ color: accent.hex }}
            >
              <Code2 className="w-3.5 h-3.5" />
              Flagship Technical Projects
            </h4>
            <div className="p-4 rounded-2xl bg-[#050508] border border-[rgba(255,255,255,0.08)] space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-white">Sri Lakshmi PG & Property Management</span>
                <span className="text-emerald-400 font-mono text-[10px]">LIVE PRODUCTION</span>
              </div>
              <p className="text-[#A1A1AA] leading-relaxed">
                Full-stack operations platform featuring granular room & bed inventory tracking, automated overdue rent reminders via Meta WhatsApp Business API, real-time WebSocket notifications, and PostgreSQL connection pooling.
              </p>
              <span className="text-[11px] font-mono text-[#71717A] block">
                Tech: Python, FastAPI, React.js, PostgreSQL, SQLAlchemy, WebSockets, Meta WhatsApp API
              </span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[rgba(255,255,255,0.08)] bg-black/90 flex items-center justify-between">
          <span className="text-[11px] font-mono text-[#71717A]">
            Chennai, Tamil Nadu, India
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-mono font-medium text-white bg-white/10 hover:bg-white/15 transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
