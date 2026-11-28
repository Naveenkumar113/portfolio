import React, { useState } from 'react';
import { Phone, Mail, Copy, Check, Send, UserCheck, Briefcase } from 'lucide-react';
import TiltCard from './TiltCard';

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState('hr'); // 'hr' or 'freelance'
  const [copiedKey, setCopiedKey] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Form states
  const [hrForm, setHrForm] = useState({ name: '', company: '', role: '', message: '' });
  const [freelanceForm, setFreelanceForm] = useState({ name: '', projectType: 'Modern Website / Web App', message: '' });

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setToastMessage(`Copied: ${text}`);
    setTimeout(() => {
      setCopiedKey(null);
      setToastMessage('');
    }, 2500);
  };

  const handleHrSubmit = (e) => {
    e.preventDefault();
    if (!hrForm.name || !hrForm.message) return;

    const email = 'naveenkumarstalin1@gmail.com';
    const subject = encodeURIComponent(`Software Developer Inquiry — ${hrForm.name} (${hrForm.company || 'Direct'})`);
    const body = encodeURIComponent(
      `Hello Naveenkumar,\n\nName: ${hrForm.name}\nCompany: ${hrForm.company || 'N/A'}\nRole / Requirement: ${hrForm.role || 'Full-Stack Developer'}\n\nMessage:\n${hrForm.message}\n\nBest regards,\n${hrForm.name}`
    );

    window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
    setToastMessage('Opening email client for dispatch...');
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleFreelanceSubmit = (e) => {
    e.preventDefault();
    if (!freelanceForm.name || !freelanceForm.message) return;

    const phone = '9344896035';
    const text = encodeURIComponent(
      `Hi Naveenkumar, my name is ${freelanceForm.name}. I'm reaching out regarding a ${freelanceForm.projectType} project. Details: ${freelanceForm.message}`
    );

    window.open(`https://wa.me/91${phone}?text=${text}`, '_blank');
    setToastMessage('Opening WhatsApp to send inquiry...');
    setTimeout(() => setToastMessage(''), 4000);
  };

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-[#1E1E22]">
      
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#f6570a] text-xs font-mono text-white shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <span className="w-2 h-2 rounded-full bg-[#f6570a] animate-ping" />
          {toastMessage}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#f6570a] font-semibold">
            Get In Touch
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Direct Communication Channels
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-lg mx-auto">
            Choose your requirement below to route directly to dedicated contact coordinates.
          </p>
        </div>

        {/* 2-Tab Interactive Toggle Switcher */}
        <div className="flex justify-center mb-10">
          <div className="p-1.5 rounded-2xl bg-[#0A0A0A] border border-[#1E1E22] inline-flex items-center gap-1.5 shadow-lg">
            <button
              onClick={() => setActiveTab('hr')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'hr'
                  ? 'bg-[#f6570a] text-white shadow-[0_0_15px_rgba(246,87,10,0.35)]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              For HR & Job Opportunities
            </button>

            <button
              onClick={() => setActiveTab('freelance')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'freelance'
                  ? 'bg-[#f6570a] text-white shadow-[0_0_15px_rgba(246,87,10,0.35)]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              For Freelance Projects
            </button>
          </div>
        </div>

        {/* Dynamic Mode Hub */}
        {activeTab === 'hr' ? (
          /* ========================================================
           * TAB 1: HR & JOB OPPORTUNITIES
           * Phone: +91 9123506035 | Email: naveenkumarstalin1@gmail.com
           * ======================================================== */
          <div className="space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0A0A0A] border border-[#1E1E22] text-center space-y-2">
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-white">
                Hiring for Full-Stack / Software Developer Roles?
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-xl mx-auto">
                Reach out directly via phone, WhatsApp, or email for interviews and full-time opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Direct Coordinates */}
              <TiltCard intensity={8} className="p-6 border border-[#1E1E22] bg-[#0A0A0A] space-y-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold">
                  HR Contact Information
                </h4>

                {/* Phone / WA */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#71717A] block">Phone & WhatsApp</span>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1E1E22]">
                    <div className="flex items-center gap-2 text-sm font-mono text-white font-semibold">
                      <Phone className="w-4 h-4 text-[#f6570a]" />
                      +91 9123506035
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => copyToClipboard('+919123506035', 'hr-phone')}
                        className="p-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                        title="Copy phone"
                      >
                        {copiedKey === 'hr-phone' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <a
                        href="https://wa.me/919123506035"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 transition-colors"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email with One-Click Copy */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#71717A] block">Personal Email</span>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1E1E22]">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-white font-semibold truncate pr-2">
                      <Mail className="w-4 h-4 text-[#f6570a] shrink-0" />
                      <span className="truncate">naveenkumarstalin1@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => copyToClipboard('naveenkumarstalin1@gmail.com', 'hr-email')}
                        className="p-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                        title="Copy email"
                      >
                        {copiedKey === 'hr-email' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <a
                        href="mailto:naveenkumarstalin1@gmail.com"
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#f6570a]/20 text-[#f6570a] border border-[#f6570a]/30 hover:bg-[#f6570a]/30 transition-colors"
                      >
                        Mail
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#121215] border border-[#1E1E22] text-xs text-[#A1A1AA] space-y-1">
                  <span className="text-white font-semibold block">Notice & Relocation:</span>
                  <span>Immediate / Flexible. Available for full-time on-site, hybrid, or remote positions.</span>
                </div>
              </TiltCard>

              {/* Quick Message Form */}
              <TiltCard intensity={8} className="p-6 border border-[#1E1E22] bg-[#0A0A0A]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold mb-4">
                  Quick Interview / Role Inquiry
                </h4>

                <form onSubmit={handleHrSubmit} className="space-y-3.5 text-xs font-mono">
                  <div>
                    <label className="text-[#A1A1AA] block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={hrForm.name}
                      onChange={(e) => setHrForm({ ...hrForm, name: e.target.value })}
                      placeholder="e.g. Hiring Manager"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1E1E22] text-white focus:outline-none focus:border-[#f6570a]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[#A1A1AA] block mb-1">Company</label>
                      <input
                        type="text"
                        value={hrForm.company}
                        onChange={(e) => setHrForm({ ...hrForm, company: e.target.value })}
                        placeholder="e.g. Acme Corp"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1E1E22] text-white focus:outline-none focus:border-[#f6570a]"
                      />
                    </div>
                    <div>
                      <label className="text-[#A1A1AA] block mb-1">Role Title</label>
                      <input
                        type="text"
                        value={hrForm.role}
                        onChange={(e) => setHrForm({ ...hrForm, role: e.target.value })}
                        placeholder="e.g. Software Dev"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1E1E22] text-white focus:outline-none focus:border-[#f6570a]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[#A1A1AA] block mb-1">Message *</label>
                    <textarea
                      required
                      rows={3}
                      value={hrForm.message}
                      onChange={(e) => setHrForm({ ...hrForm, message: e.target.value })}
                      placeholder="We'd like to discuss a Software Developer opportunity with you..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1E1E22] text-white focus:outline-none focus:border-[#f6570a] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_15px_rgba(246,87,10,0.3)] flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </TiltCard>

            </div>
          </div>
        ) : (
          /* ========================================================
           * TAB 2: FREELANCE PROJECTS
           * Phone: +91 9344896035 | Email: naveenkumars.work@gmail.com
           * ======================================================== */
          <div className="space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0A0A0A] border border-[#1E1E22] text-center space-y-2">
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-white">
                Need a Custom Website or Web Application?
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-xl mx-auto">
                Let's build fast, responsive websites and custom business software tailored to your needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Business Coordinates */}
              <TiltCard intensity={8} className="p-6 border border-[#1E1E22] bg-[#0A0A0A] space-y-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold">
                  Business Contact Information
                </h4>

                {/* Phone / WA */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#71717A] block">Business Phone & WhatsApp</span>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1E1E22]">
                    <div className="flex items-center gap-2 text-sm font-mono text-white font-semibold">
                      <Phone className="w-4 h-4 text-[#f6570a]" />
                      +91 9344896035
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => copyToClipboard('+919344896035', 'biz-phone')}
                        className="p-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                        title="Copy phone"
                      >
                        {copiedKey === 'biz-phone' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <a
                        href="https://wa.me/919344896035"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 transition-colors"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email with One-Click Copy */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#71717A] block">Work Email</span>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1E1E22]">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-white font-semibold truncate pr-2">
                      <Mail className="w-4 h-4 text-[#f6570a] shrink-0" />
                      <span className="truncate">naveenkumars.work@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => copyToClipboard('naveenkumars.work@gmail.com', 'biz-email')}
                        className="p-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                        title="Copy email"
                      >
                        {copiedKey === 'biz-email' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <a
                        href="mailto:naveenkumars.work@gmail.com"
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#f6570a]/20 text-[#f6570a] border border-[#f6570a]/30 hover:bg-[#f6570a]/30 transition-colors"
                      >
                        Mail
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#121215] border border-[#1E1E22] text-xs text-[#A1A1AA] space-y-1">
                  <span className="text-white font-semibold block">Turnaround Commitment:</span>
                  <span>Fast estimation and clear architectural deliverables.</span>
                </div>
              </TiltCard>

              {/* Freelance Project Inquiry Form */}
              <TiltCard intensity={8} className="p-6 border border-[#1E1E22] bg-[#0A0A0A]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold mb-4">
                  Project Inquiry Form
                </h4>

                <form onSubmit={handleFreelanceSubmit} className="space-y-3.5 text-xs font-mono">
                  <div>
                    <label className="text-[#A1A1AA] block mb-1">Your Name / Company *</label>
                    <input
                      type="text"
                      required
                      value={freelanceForm.name}
                      onChange={(e) => setFreelanceForm({ ...freelanceForm, name: e.target.value })}
                      placeholder="e.g. Alex Vance"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1E1E22] text-white focus:outline-none focus:border-[#f6570a]"
                    />
                  </div>

                  <div>
                    <label className="text-[#A1A1AA] block mb-1">Project Type</label>
                    <input
                      type="text"
                      value={freelanceForm.projectType}
                      onChange={(e) => setFreelanceForm({ ...freelanceForm, projectType: e.target.value })}
                      placeholder="e.g. E-Commerce / Full-Stack Web App"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1E1E22] text-white focus:outline-none focus:border-[#f6570a]"
                    />
                  </div>

                  <div>
                    <label className="text-[#A1A1AA] block mb-1">Project Details *</label>
                    <textarea
                      required
                      rows={3}
                      value={freelanceForm.message}
                      onChange={(e) => setFreelanceForm({ ...freelanceForm, message: e.target.value })}
                      placeholder="Describe what you want to build (features, pages, or timeline)..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1E1E22] text-white focus:outline-none focus:border-[#f6570a] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_15px_rgba(246,87,10,0.3)] flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry to WhatsApp (+91 9344896035)</span>
                  </button>
                </form>
              </TiltCard>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
