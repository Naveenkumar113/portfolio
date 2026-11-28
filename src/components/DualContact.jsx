import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Copy, 
  Check, 
  Send, 
  MessageSquare, 
  Sparkles, 
  Briefcase, 
  Building2, 
  UserCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import TiltCard from './TiltCard';

export default function DualContact() {
  // Mode toggle: 'hr' (Job Opportunities) or 'freelance' (Business Projects)
  const [activeTab, setActiveTab] = useState('hr');
  
  // Toast state
  const [toastMsg, setToastMsg] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  // HR Form state
  const [hrForm, setHrForm] = useState({
    name: '',
    company: '',
    role: '',
    message: '',
  });

  // Freelance Form state
  const [freelanceForm, setFreelanceForm] = useState({
    name: '',
    projectType: 'Web Application',
    budget: 'Flexible / Discuss',
    message: '',
  });

  const fireConfetti = () => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#f6570a', '#ffffff', '#ff874d'],
    });
  };

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setToastMsg(`Copied "${text}" to clipboard!`);
    setTimeout(() => {
      setCopiedField(null);
      setToastMsg('');
    }, 3000);
  };

  // Submit HR Form
  const handleHrSubmit = (e) => {
    e.preventDefault();
    if (!hrForm.name || !hrForm.message) {
      alert('Please fill in your name and message.');
      return;
    }

    const hrEmail = 'naveenkumarstalin1@gmail.com';
    const subject = encodeURIComponent(`Software Developer Role Inquiry from ${hrForm.name} (${hrForm.company || 'Direct'})`);
    const body = encodeURIComponent(
      `Hello Naveenkumar,\n\nMy name is ${hrForm.name}.\nCompany: ${hrForm.company || 'N/A'}\nRole / Requirement: ${hrForm.role || 'Full-Stack Developer'}\n\nMessage:\n${hrForm.message}\n\nLooking forward to speaking with you!`
    );

    window.open(`mailto:${hrEmail}?subject=${subject}&body=${body}`, '_blank');
    fireConfetti();
    setToastMsg('Opening email client! You can also click the WhatsApp button for direct chat.');
    setTimeout(() => setToastMsg(''), 5000);
  };

  // Submit Freelance Form
  const handleFreelanceSubmit = (e) => {
    e.preventDefault();
    if (!freelanceForm.name || !freelanceForm.message) {
      alert('Please enter your name and project details.');
      return;
    }

    const businessPhone = '9344896035';
    const waText = encodeURIComponent(
      `Hi Naveenkumar, I'm ${freelanceForm.name}. I'm interested in a ${freelanceForm.projectType} project. Details: ${freelanceForm.message}`
    );

    window.open(`https://wa.me/91${businessPhone}?text=${waText}`, '_blank');
    fireConfetti();
    setToastMsg('Launching WhatsApp dispatch! Form dispatched successfully.');
    setTimeout(() => setToastMsg(''), 5000);
  };

  return (
    <section id="contact" className="relative py-24 z-10 border-t border-[#1F1F1F]">
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0A0A0A] border border-[#f6570a] text-white px-5 py-3 rounded-xl shadow-2xl shadow-orange-500/20 text-xs font-mono flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
          <span className="w-2 h-2 rounded-full bg-[#f6570a] animate-ping" />
          {toastMsg}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0A0A0A] border border-[#1F1F1F] text-[#f6570a] font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Direct Communications
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get In <span className="text-[#f6570a]">Touch</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-lg mx-auto">
            Choose your requirement below to route directly to my personal line or dedicated business channel.
          </p>
        </div>

        {/* AUDIENCE SWITCHER TOGGLE */}
        <div className="flex justify-center mb-12">
          <div className="p-1.5 rounded-2xl bg-[#0A0A0A] border border-[#1F1F1F] inline-flex items-center gap-1.5 shadow-2xl">
            {/* Tab 1: HR & Job Opportunities */}
            <button
              onClick={() => setActiveTab('hr')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'hr'
                  ? 'bg-[#f6570a] text-white shadow-[0_0_20px_rgba(246,87,10,0.4)]'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              For HR & Job Opportunities
            </button>

            {/* Tab 2: Freelance & Business */}
            <button
              onClick={() => setActiveTab('freelance')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'freelance'
                  ? 'bg-[#f6570a] text-white shadow-[0_0_20px_rgba(246,87,10,0.4)]'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              For Freelance & Business
            </button>
          </div>
        </div>

        {/* Dynamic Mode Content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'hr' ? (
            /* ========================================================
             * TOGGLE TAB 1: FOR HR & JOB OPPORTUNITIES
             * Phone: +91 9123596035 | Email: naveenkumarstalin1@gmail.com
             * ======================================================== */
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* Context Banner */}
              <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-[#1F1F1F] text-center space-y-2">
                <h3 className="font-heading text-2xl font-bold text-white">
                  Hiring for Software Developer / Full-Stack Roles?
                </h3>
                <p className="text-sm text-[#A1A1AA] max-w-xl mx-auto">
                  Reach out directly on my personal line or email for interviews, resume details, and full-time roles.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Card: Direct Contact Channels */}
                <TiltCard intensity={10} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A] space-y-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold">
                    Direct HR Coordinates
                  </h4>

                  {/* Phone / WhatsApp */}
                  <div className="space-y-2">
                    <span className="text-xs text-[#71717A] block font-mono">Personal Phone & WhatsApp</span>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1F1F1F]">
                      <div className="flex items-center gap-2 text-sm font-mono text-white font-semibold">
                        <Phone className="w-4 h-4 text-[#f6570a]" />
                        +91 9123596035
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => copyToClipboard('+919123596035', 'hr-phone')}
                          className="p-1.5 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                          title="Copy phone"
                        >
                          {copiedField === 'hr-phone' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a
                          href="https://wa.me/919123596035"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 transition-colors"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email with One-Click Copy */}
                  <div className="space-y-2">
                    <span className="text-xs text-[#71717A] block font-mono">Direct Email</span>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1F1F1F]">
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-white font-semibold truncate pr-2">
                        <Mail className="w-4 h-4 text-[#f6570a] shrink-0" />
                        <span className="truncate">naveenkumarstalin1@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => copyToClipboard('naveenkumarstalin1@gmail.com', 'hr-email')}
                          className="p-1.5 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                          title="Copy email"
                        >
                          {copiedField === 'hr-email' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a
                          href="mailto:naveenkumarstalin1@gmail.com"
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f6570a]/20 text-[#f6570a] border border-[#f6570a]/30 hover:bg-[#f6570a]/30 transition-colors"
                        >
                          Mail
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Notice Period */}
                  <div className="p-4 rounded-xl bg-[#0D0D0D] border border-[#1F1F1F] space-y-1 text-xs">
                    <span className="text-white font-semibold block">Notice Period & Joining:</span>
                    <span className="text-[#A1A1AA]">
                      Immediate / Flexible. Available for full-time on-site, hybrid, or remote positions.
                    </span>
                  </div>
                </TiltCard>

                {/* Right Card: Quick HR Message Dispatch */}
                <TiltCard intensity={10} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold mb-4 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Quick Role Inquiry Dispatch
                  </h4>

                  <form onSubmit={handleHrSubmit} className="space-y-4 text-xs font-mono">
                    <div>
                      <label className="text-[#A1A1AA] block mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={hrForm.name}
                        onChange={(e) => setHrForm({ ...hrForm, name: e.target.value })}
                        placeholder="e.g. Technical Recruiter"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[#A1A1AA] block mb-1">Company</label>
                        <input
                          type="text"
                          value={hrForm.company}
                          onChange={(e) => setHrForm({ ...hrForm, company: e.target.value })}
                          placeholder="e.g. Acme Tech"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-[#A1A1AA] block mb-1">Role Title</label>
                        <input
                          type="text"
                          value={hrForm.role}
                          onChange={(e) => setHrForm({ ...hrForm, role: e.target.value })}
                          placeholder="e.g. Software Developer"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[#A1A1AA] block mb-1">Message / Job Description *</label>
                      <textarea
                        required
                        rows={3}
                        value={hrForm.message}
                        onChange={(e) => setHrForm({ ...hrForm, message: e.target.value })}
                        placeholder="We'd like to schedule a conversation regarding a Full-Stack Software Developer role..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_20px_rgba(246,87,10,0.3)] flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Send to Naveenkumar (Email / WA)
                    </button>
                  </form>
                </TiltCard>

              </div>
            </div>
          ) : (
            /* ========================================================
             * TOGGLE TAB 2: FOR FREELANCE & BUSINESS PROJECTS
             * Phone: +91 9344896035 | Email: naveenkumars.work@gmail.com
             * ======================================================== */
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* Context Banner */}
              <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-[#1F1F1F] text-center space-y-2">
                <h3 className="font-heading text-2xl font-bold text-white">
                  Need a Custom Website, Web App, or Business Automation?
                </h3>
                <p className="text-sm text-[#A1A1AA] max-w-xl mx-auto">
                  Automated business operations via WhatsApp API & real-time web systems.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Card: Business Direct Channels */}
                <TiltCard intensity={10} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A] space-y-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold">
                    Business Inquiries
                  </h4>

                  {/* Business Phone / WhatsApp */}
                  <div className="space-y-2">
                    <span className="text-xs text-[#71717A] block font-mono">Business Phone & WhatsApp</span>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1F1F1F]">
                      <div className="flex items-center gap-2 text-sm font-mono text-white font-semibold">
                        <Phone className="w-4 h-4 text-[#f6570a]" />
                        +91 9344896035
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => copyToClipboard('+919344896035', 'biz-phone')}
                          className="p-1.5 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                          title="Copy phone"
                        >
                          {copiedField === 'biz-phone' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a
                          href="https://wa.me/919344896035"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 transition-colors"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Work Email with One-Click Copy */}
                  <div className="space-y-2">
                    <span className="text-xs text-[#71717A] block font-mono">Work & Project Inquiries Email</span>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1F1F1F]">
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-white font-semibold truncate pr-2">
                        <Mail className="w-4 h-4 text-[#f6570a] shrink-0" />
                        <span className="truncate">naveenkumars.work@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => copyToClipboard('naveenkumars.work@gmail.com', 'biz-email')}
                          className="p-1.5 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                          title="Copy email"
                        >
                          {copiedField === 'biz-email' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a
                          href="mailto:naveenkumars.work@gmail.com"
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f6570a]/20 text-[#f6570a] border border-[#f6570a]/30 hover:bg-[#f6570a]/30 transition-colors"
                        >
                          Mail
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Turnaround Commitment */}
                  <div className="p-4 rounded-xl bg-[#0D0D0D] border border-[#1F1F1F] space-y-1 text-xs">
                    <span className="text-white font-semibold block">Turnaround & SLA:</span>
                    <span className="text-[#A1A1AA]">
                      Fast estimation and modern full-stack development with guaranteed delivery.
                    </span>
                  </div>
                </TiltCard>

                {/* Right Card: Interactive Project Inquiry Form */}
                <TiltCard intensity={10} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold mb-4 flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    Interactive Project Inquiry Form
                  </h4>

                  <form onSubmit={handleFreelanceSubmit} className="space-y-4 text-xs font-mono">
                    <div>
                      <label className="text-[#A1A1AA] block mb-1">Your Name / Company *</label>
                      <input
                        type="text"
                        required
                        value={freelanceForm.name}
                        onChange={(e) => setFreelanceForm({ ...freelanceForm, name: e.target.value })}
                        placeholder="e.g. Alex Vance"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[#A1A1AA] block mb-1">Project Type</label>
                        <select
                          value={freelanceForm.projectType}
                          onChange={(e) => setFreelanceForm({ ...freelanceForm, projectType: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                        >
                          <option>Modern Website</option>
                          <option>Full-Stack Web App</option>
                          <option>WhatsApp Automation</option>
                          <option>API / Backend System</option>
                          <option>Custom SaaS Platform</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[#A1A1AA] block mb-1">Budget</label>
                        <select
                          value={freelanceForm.budget}
                          onChange={(e) => setFreelanceForm({ ...freelanceForm, budget: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                        >
                          <option>Flexible / Discuss</option>
                          <option>&lt; ₹25,000 / $300</option>
                          <option>₹25,000 - ₹75,000</option>
                          <option>₹75,000+ / $1,000+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[#A1A1AA] block mb-1">Project Scope & Deliverables *</label>
                      <textarea
                        required
                        rows={3}
                        value={freelanceForm.message}
                        onChange={(e) => setFreelanceForm({ ...freelanceForm, message: e.target.value })}
                        placeholder="Briefly describe what you'd like to build (e.g. e-commerce portal, automated tenant billing, dashboard)..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_20px_rgba(246,87,10,0.3)] flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Dispatch to Business Line (+91 9344896035)
                    </button>
                  </form>
                </TiltCard>

              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
