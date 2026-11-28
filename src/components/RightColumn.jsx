import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Phone, 
  Mail, 
  Copy, 
  Check, 
  Send, 
  Layers, 
  Server, 
  Code2, 
  Database 
} from 'lucide-react';
import { projects } from '../data/projects';
import { technicalCategories } from '../data/skills';
import { GithubIcon } from './Icons';

export default function RightColumn({ activeSection, onSectionChange }) {
  const [contactMode, setContactMode] = useState('hr'); // 'hr' or 'freelance'
  const [copiedKey, setCopiedKey] = useState(null);
  const [feedbackToast, setFeedbackToast] = useState('');

  // Form states
  const [hrForm, setHrForm] = useState({ name: '', company: '', role: '', message: '' });
  const [freelanceForm, setFreelanceForm] = useState({ name: '', projectScope: '', timeline: '1-3 Weeks', message: '' });

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setFeedbackToast(`Copied: ${text}`);
    setTimeout(() => {
      setCopiedKey(null);
      setFeedbackToast('');
    }, 2500);
  };

  const handleHrDispatch = (e) => {
    e.preventDefault();
    if (!hrForm.name || !hrForm.message) return;

    const email = 'naveenkumarstalin1@gmail.com';
    const subject = encodeURIComponent(`Software Developer Role Inquiry — ${hrForm.name} (${hrForm.company || 'Direct'})`);
    const body = encodeURIComponent(
      `Hello Naveenkumar,\n\nName: ${hrForm.name}\nCompany: ${hrForm.company || 'N/A'}\nRole / Requirement: ${hrForm.role || 'Full-Stack Developer'}\n\nMessage:\n${hrForm.message}\n\nBest regards,\n${hrForm.name}`
    );

    window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
    setFeedbackToast('Opening email dispatch...');
    setTimeout(() => setFeedbackToast(''), 3500);
  };

  const handleFreelanceDispatch = (e) => {
    e.preventDefault();
    if (!freelanceForm.name || !freelanceForm.message) return;

    const phone = '9344896035';
    const text = encodeURIComponent(
      `Hi Naveenkumar, my name is ${freelanceForm.name}. I'm reaching out regarding a project (${freelanceForm.projectScope || 'Web Application'}). Timeline: ${freelanceForm.timeline}. Details: ${freelanceForm.message}`
    );

    window.open(`https://wa.me/91${phone}?text=${text}`, '_blank');
    setFeedbackToast('Launching direct WhatsApp message...');
    setTimeout(() => setFeedbackToast(''), 3500);
  };

  return (
    <div className="lg:w-[62%] min-h-screen px-6 sm:px-10 lg:px-16 py-8 sm:py-12 space-y-24">
      
      {/* Toast Feedback */}
      {feedbackToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-[#111114] border border-[#f6570a] text-xs font-mono text-[#F4F4F5] shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f6570a]" />
          {feedbackToast}
        </div>
      )}

      {/* Mobile Sticky Tab Navigation */}
      <div className="lg:hidden sticky top-0 z-30 -mx-6 sm:-mx-10 px-6 sm:px-10 py-3 bg-[#09090B]/95 backdrop-blur-md border-b border-hairline flex items-center justify-between font-mono text-xs">
        <a href="#work" className="text-[#F4F4F5] hover:text-[#f6570a]">01 / Work</a>
        <a href="#stack" className="text-[#F4F4F5] hover:text-[#f6570a]">02 / Stack</a>
        <a href="#contact" className="text-[#F4F4F5] hover:text-[#f6570a]">03 / Contact</a>
      </div>

      {/* ========================================================
       * SECTION 1: WORK (CASE STUDIES)
       * ======================================================== */}
      <section id="work" className="scroll-mt-12 space-y-12">
        <div className="flex items-baseline justify-between border-b border-hairline pb-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
            01 / Selected Production Systems
          </h2>
          <span className="text-xs font-mono text-[#71717A]">
            2024 — Present
          </span>
        </div>

        <div className="space-y-16">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className="group space-y-6 rounded-2xl p-6 sm:p-8 bg-[#111114] border border-hairline hover:border-[#33333D] transition-colors duration-300"
            >
              {/* Header meta */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#f6570a]">
                  Case {String(idx + 1).padStart(2, '0')} — {project.status}
                </span>
                <span className="text-xs font-mono text-[#71717A]">
                  {project.category}
                </span>
              </div>

              {/* Title */}
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F4F5] group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Problem / Architecture Breakdown */}
              <div className="space-y-3 pt-2 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#09090B] border border-hairline space-y-2">
                  <div className="text-[#71717A] uppercase text-[10px] tracking-wider">
                    Core Technical Implementations:
                  </div>
                  <ul className="space-y-1.5 list-disc list-inside text-[#A1A1AA]">
                    {project.architecturePoints.map((pt, i) => (
                      <li key={i} className="leading-relaxed font-sans text-xs">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#09090B] border border-hairline text-[#F4F4F5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#f6570a] hover:bg-[#ff6a24] text-white font-semibold transition-colors"
                  >
                    <span>Live Application</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#09090B] hover:bg-[#18181D] border border-hairline text-[#F4F4F5] transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Source Repository</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ========================================================
       * SECTION 2: TECHNICAL STACK
       * ======================================================== */}
      <section id="stack" className="scroll-mt-12 space-y-10">
        <div className="flex items-baseline justify-between border-b border-hairline pb-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
            02 / Technical Competencies
          </h2>
          <span className="text-xs font-mono text-[#71717A]">
            Core Disciplines
          </span>
        </div>

        <div className="space-y-6">
          {technicalCategories.map((cat) => (
            <div
              key={cat.id}
              className="p-6 rounded-2xl bg-[#111114] border border-hairline space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-sans text-lg font-bold text-[#F4F4F5]">
                  {cat.title}
                </h3>
                <span className="text-xs font-mono text-[#f6570a]">
                  {cat.role}
                </span>
              </div>

              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                {cat.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#09090B] border border-hairline text-[#F4F4F5]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
       * SECTION 3: DUAL-MODE CONTACT
       * ======================================================== */}
      <section id="contact" className="scroll-mt-12 space-y-10">
        <div className="flex items-baseline justify-between border-b border-hairline pb-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
            03 / Direct Communications
          </h2>
          <span className="text-xs font-mono text-[#71717A]">
            Dual Routing
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="flex justify-start">
          <div className="p-1 rounded-xl bg-[#111114] border border-hairline inline-flex items-center gap-1 font-mono text-xs">
            <button
              onClick={() => setContactMode('hr')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                contactMode === 'hr'
                  ? 'bg-[#f6570a] text-white font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              HR & Hiring
            </button>
            <button
              onClick={() => setContactMode('freelance')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                contactMode === 'freelance'
                  ? 'bg-[#f6570a] text-white font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              Freelance Projects
            </button>
          </div>
        </div>

        {/* Dynamic Mode Content */}
        {contactMode === 'hr' ? (
          /* ==================== HR MODE ==================== */
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#111114] border border-hairline space-y-6">
              <div>
                <h3 className="font-sans text-xl font-bold text-[#F4F4F5]">
                  Full-Time Software Engineering Roles
                </h3>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  Reach out for developer positions, technical interviews, and resume inquiries.
                </p>
              </div>

              {/* Direct HR Coordinates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                {/* Phone */}
                <div className="p-4 rounded-xl bg-[#09090B] border border-hairline space-y-2">
                  <span className="text-[10px] text-[#71717A] uppercase block">
                    Personal Phone / WhatsApp
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-[#F4F4F5] font-semibold">+91 9123596035</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => copyText('+919123596035', 'hr-p')}
                        className="p-1 hover:text-[#f6570a] transition-colors"
                        title="Copy phone"
                      >
                        {copiedKey === 'hr-p' ? <Check className="w-3.5 h-3.5 text-[#f6570a]" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <a
                        href="https://wa.me/919123596035"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-[#f6570a] hover:underline"
                      >
                        WA
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="p-4 rounded-xl bg-[#09090B] border border-hairline space-y-2">
                  <span className="text-[10px] text-[#71717A] uppercase block">
                    Direct Email
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-[#F4F4F5] font-semibold truncate pr-2">
                      naveenkumarstalin1@gmail.com
                    </span>
                    <button
                      onClick={() => copyText('naveenkumarstalin1@gmail.com', 'hr-e')}
                      className="p-1 hover:text-[#f6570a] transition-colors shrink-0"
                      title="Copy email"
                    >
                      {copiedKey === 'hr-e' ? <Check className="w-3.5 h-3.5 text-[#f6570a]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Fast Message Dispatch */}
              <form onSubmit={handleHrDispatch} className="space-y-4 pt-2 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#71717A] mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={hrForm.name}
                      onChange={(e) => setHrForm({ ...hrForm, name: e.target.value })}
                      placeholder="e.g. Recruit Director"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-hairline text-[#F4F4F5] focus:outline-none focus:border-[#f6570a]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#71717A] mb-1">Company / Organization</label>
                    <input
                      type="text"
                      value={hrForm.company}
                      onChange={(e) => setHrForm({ ...hrForm, company: e.target.value })}
                      placeholder="e.g. Acme Systems"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-hairline text-[#F4F4F5] focus:outline-none focus:border-[#f6570a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#71717A] mb-1">Role / Job Requirement *</label>
                  <textarea
                    required
                    rows={3}
                    value={hrForm.message}
                    onChange={(e) => setHrForm({ ...hrForm, message: e.target.value })}
                    placeholder="We'd like to schedule a technical conversation regarding a Full-Stack Software Developer opening..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-hairline text-[#F4F4F5] focus:outline-none focus:border-[#f6570a] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#f6570a] hover:bg-[#ff6a24] text-white font-semibold transition-colors flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Direct Email</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* ==================== FREELANCE MODE ==================== */
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#111114] border border-hairline space-y-6">
              <div>
                <h3 className="font-sans text-xl font-bold text-[#F4F4F5]">
                  Freelance & Custom Software Engineering
                </h3>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  Available for websites, web applications, and backend automation builds.
                </p>
              </div>

              {/* Direct Freelance Coordinates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                {/* Phone */}
                <div className="p-4 rounded-xl bg-[#09090B] border border-hairline space-y-2">
                  <span className="text-[10px] text-[#71717A] uppercase block">
                    Business Phone / WhatsApp
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-[#F4F4F5] font-semibold">+91 9344896035</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => copyText('+919344896035', 'biz-p')}
                        className="p-1 hover:text-[#f6570a] transition-colors"
                        title="Copy phone"
                      >
                        {copiedKey === 'biz-p' ? <Check className="w-3.5 h-3.5 text-[#f6570a]" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <a
                        href="https://wa.me/919344896035"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-[#f6570a] hover:underline"
                      >
                        WA
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="p-4 rounded-xl bg-[#09090B] border border-hairline space-y-2">
                  <span className="text-[10px] text-[#71717A] uppercase block">
                    Work Email
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-[#F4F4F5] font-semibold truncate pr-2">
                      naveenkumars.work@gmail.com
                    </span>
                    <button
                      onClick={() => copyText('naveenkumars.work@gmail.com', 'biz-e')}
                      className="p-1 hover:text-[#f6570a] transition-colors shrink-0"
                      title="Copy email"
                    >
                      {copiedKey === 'biz-e' ? <Check className="w-3.5 h-3.5 text-[#f6570a]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Freelance Project Brief Form */}
              <form onSubmit={handleFreelanceDispatch} className="space-y-4 pt-2 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#71717A] mb-1">Your Name / Business *</label>
                    <input
                      type="text"
                      required
                      value={freelanceForm.name}
                      onChange={(e) => setFreelanceForm({ ...freelanceForm, name: e.target.value })}
                      placeholder="e.g. Marcus Vance"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-hairline text-[#F4F4F5] focus:outline-none focus:border-[#f6570a]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#71717A] mb-1">Project Type</label>
                    <input
                      type="text"
                      value={freelanceForm.projectScope}
                      onChange={(e) => setFreelanceForm({ ...freelanceForm, projectScope: e.target.value })}
                      placeholder="e.g. Web App / Dashboard"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-hairline text-[#F4F4F5] focus:outline-none focus:border-[#f6570a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#71717A] mb-1">Project Summary & Timeline *</label>
                  <textarea
                    required
                    rows={3}
                    value={freelanceForm.message}
                    onChange={(e) => setFreelanceForm({ ...freelanceForm, message: e.target.value })}
                    placeholder="We need a custom full-stack web application with responsive UI and backend APIs..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-hairline text-[#F4F4F5] focus:outline-none focus:border-[#f6570a] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#f6570a] hover:bg-[#ff6a24] text-white font-semibold transition-colors flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Dispatch via WhatsApp (+91 9344896035)</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </section>

      {/* Editorial Footer */}
      <footer className="pt-12 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#71717A]">
        <span>Designed & Engineered by Naveenkumar S.</span>
        <span>Built with React, Vite & Tailwind CSS</span>
      </footer>

    </div>
  );
}
