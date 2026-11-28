import React from 'react';
import { X, Download, FileText, Mail, Phone, ExternalLink, Briefcase, Code2, CheckCircle2 } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0A0A0A] border border-[#1F1F1F] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1F1F1F] flex items-center justify-between bg-black/80">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#f6570a]/10 text-[#f6570a]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Naveenkumar S. — Resume
              </h3>
              <p className="text-xs font-mono text-[#71717A]">
                Software Developer | +91 9123596035 | naveenkumarstalin1@gmail.com
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#71717A] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-[#A1A1AA]">
          
          {/* Quick PDF Action Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#121212] via-[#0D0D0D] to-black border border-[#27272A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-xs font-mono font-semibold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#f6570a]" />
                Official Resume PDF Available
              </span>
              <span className="text-[11px] font-mono text-[#71717A] block">
                Two-page verified document (PALMDIGITALZ Experience & Projects)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-black border border-[#27272A] text-white hover:border-[#f6570a]/50 text-xs font-mono font-medium flex items-center gap-1.5 transition-colors"
              >
                <span>Preview PDF</span>
                <ExternalLink className="w-3 h-3 text-[#71717A]" />
              </a>
              <a
                href="/resume.pdf"
                download="Naveenkumar_S_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-[#f6570a] hover:bg-[#ff6a24] text-white text-xs font-mono font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(246,87,10,0.3)] transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              Professional Experience
            </h4>
            <div className="p-4 rounded-xl bg-[#0D0D0D] border border-[#1F1F1F] space-y-3">
              <div className="flex justify-between items-baseline flex-wrap gap-2 border-b border-[#1F1F1F] pb-2">
                <div>
                  <span className="font-semibold text-sm text-white block">
                    LET US SUPPORT PVT.LTD (PALMDIGITALZ)
                  </span>
                  <span className="text-xs text-[#f6570a] font-mono">
                    Software Developer — Chennai, INDIA
                  </span>
                </div>
                <span className="text-xs font-mono text-[#71717A]">
                  June 2025 – Present
                </span>
              </div>
              <ul className="space-y-1.5 list-disc list-inside text-[#A1A1AA] leading-relaxed font-sans">
                <li>
                  <strong className="text-white">PALMALL Platform:</strong> Engineered a comprehensive legacy modernization platform processing raw COBOL/JCL codebases into modern microservices.
                </li>
                <li>
                  <strong className="text-white">PalmKey Backend:</strong> Developed backend services using Java, Spring Boot, and PostgreSQL, leveraging ANTLR4 to generate ASTs and Neo4j to model complex program dependencies.
                </li>
                <li>
                  <strong className="text-white">PalmArk Engine:</strong> Implemented logic extraction engine to automatically generate business rules, use case diagrams, and technical documentation.
                </li>
                <li>
                  <strong className="text-white">PalmRay Modernization:</strong> Facilitated safe modernization by automatically converting extracted business rules into deployable Java Spring Boot and Python microservices with built-in logic validation.
                </li>
                <li>
                  <strong className="text-white">Testing & Quality:</strong> Executed unit and functional test cases, balancing feature development with static analysis using SonarQube to resolve code smells and vulnerabilities.
                </li>
              </ul>
            </div>
          </div>

          {/* Personal Project */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              Featured Production Project
            </h4>
            <div className="p-4 rounded-xl bg-[#0D0D0D] border border-[#1F1F1F] space-y-2">
              <div className="flex justify-between items-baseline flex-wrap gap-2">
                <span className="font-semibold text-white">
                  PG & Property Management System
                </span>
                <a
                  href="https://sri-lakshmi-pg-sigma.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#f6570a] hover:underline flex items-center gap-1"
                >
                  Live Demo ↗
                </a>
              </div>
              <p className="text-xs text-[#71717A] font-mono">
                Python, FastAPI, React.js, PostgreSQL, SQLAlchemy, WebSockets, Vite, Meta WhatsApp API
              </p>
              <ul className="space-y-1 list-disc list-inside text-[#A1A1AA] font-sans">
                <li>End-to-end management portal with room/bed inventory tracking, resident onboarding, and financial records.</li>
                <li>Asynchronous background scheduler integrated with Meta WhatsApp Business API for automated overdue alerts.</li>
                <li>WebSocket notification layer for instantaneous admin dispatch of maintenance and payment requests.</li>
                <li>PostgreSQL async connection pooling and concurrency stress tests ensuring ledger integrity.</li>
              </ul>
            </div>
          </div>

          {/* Technical Skills Matrix */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold">
              Technical Competencies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="p-3 rounded-lg bg-black border border-[#1F1F1F]">
                <span className="text-[#71717A] text-[10px] uppercase block mb-1">Languages</span>
                <span className="text-white">Java, Python, JavaScript, SQL, HTML, CSS</span>
              </div>
              <div className="p-3 rounded-lg bg-black border border-[#1F1F1F]">
                <span className="text-[#71717A] text-[10px] uppercase block mb-1">Frameworks & Tools</span>
                <span className="text-white">FastAPI, React.js, Spring Boot, Django, WebSockets, SQLAlchemy, Vite, ANTLR4</span>
              </div>
              <div className="p-3 rounded-lg bg-black border border-[#1F1F1F]">
                <span className="text-[#71717A] text-[10px] uppercase block mb-1">Databases</span>
                <span className="text-white">PostgreSQL, Neo4j, MySQL, SQLite</span>
              </div>
              <div className="p-3 rounded-lg bg-black border border-[#1F1F1F]">
                <span className="text-[#71717A] text-[10px] uppercase block mb-1">Testing & Systems</span>
                <span className="text-white">SonarQube, Postman, Connection Pooling, Git, Linux</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#1F1F1F] flex items-center justify-between bg-black/80">
          <span className="text-xs text-[#71717A] font-mono">
            Document: Naveenkumar_S_Resume.pdf
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
            >
              Close
            </button>
            <a
              href="/resume.pdf"
              download="Naveenkumar_S_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#f6570a] hover:bg-[#ff6a24] transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(246,87,10,0.3)]"
            >
              <Download className="w-3.5 h-3.5" />
              Download Official PDF
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
