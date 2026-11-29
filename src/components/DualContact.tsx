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
  UserCheck,
  Loader2,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Download
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAccent } from '@/context/AccentContext';

interface DualContactProps {
  onResumeOpen?: () => void;
}

export default function DualContact({ onResumeOpen }: DualContactProps) {
  const { accent } = useAccent();
  // Mode toggle: 'hr' (Job Opportunities) or 'freelance' (Business Projects)
  const [activeTab, setActiveTab] = useState<'hr' | 'freelance'>('hr');
  
  // Feedback states
  const [toastMsg, setToastMsg] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<{ mode: string; recipient: string; message: string } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Configurable Webhook / API URL from environment
  const WEBHOOK_URL = import.meta.env.VITE_INQUIRY_WEBHOOK_URL;

  // HR Form state
  const [hrForm, setHrForm] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    message: '',
  });

  // Freelance Form state
  const [freelanceForm, setFreelanceForm] = useState({
    name: '',
    email: '',
    phoneOrCompany: '',
    projectType: 'Full-Stack Web App',
    budget: 'Flexible / Discuss',
    message: '',
  });

  const fireCelebration = () => {
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.7 },
      colors: [accent.hex, '#ffffff', '#10b981', '#38bdf8'],
    });
  };

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setToastMsg(`Copied "${text}" to clipboard!`);
    setTimeout(() => {
      setCopiedField(null);
      setToastMsg('');
    }, 3000);
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  /**
   * Unified Inquiry Dispatch Pipeline:
   * 1. Attempts configured webhook if VITE_INQUIRY_WEBHOOK_URL is set.
   * 2. Defaults to FormSubmit AJAX endpoint for zero-config direct inbox delivery.
   */
  const sendInquiryPayload = async (payload: any) => {
    const endpoint = WEBHOOK_URL || `https://formsubmit.co/ajax/${payload.targetInbox}`;
    
    let body: string;
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (WEBHOOK_URL) {
      body = JSON.stringify(payload);
    } else {
      body = JSON.stringify({
        ...payload,
        name: payload.senderName,
        email: payload.senderEmail,
        company: payload.phoneOrCompany,
        _subject: payload.subject,
        _template: 'table',
      });
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Delivery service responded with status ${response.status}`);
    }

    return await response.json().catch(() => ({ status: 'success' }));
  };

  // 1. HR EMAIL DISPATCH
  const handleHrEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    if (!hrForm.name.trim()) {
      setSubmitError('Please enter your name.');
      return;
    }
    if (!hrForm.email.trim() || !validateEmail(hrForm.email.trim())) {
      setSubmitError('Please enter a valid email address so Naveenkumar can reply.');
      return;
    }
    if (!hrForm.message.trim()) {
      setSubmitError('Please enter your message or role requirements.');
      return;
    }

    const targetInbox = 'naveenkumarstalin1@gmail.com';
    const payload = {
      mode: 'HR',
      senderName: hrForm.name.trim(),
      senderEmail: hrForm.email.trim(),
      phoneOrCompany: hrForm.company.trim() || 'N/A',
      subject: `[HR INQUIRY] ${hrForm.name.trim()} - ${hrForm.role.trim() || 'Software Developer'}`,
      message: hrForm.message.trim(),
      targetInbox,
      timestamp: new Date().toISOString(),
    };

    setIsSubmitting(true);

    try {
      await sendInquiryPayload(payload);
      fireCelebration();
      setSubmitSuccess({
        mode: 'hr',
        recipient: targetInbox,
        message: 'Sent to Inbox! Your inquiry was dispatched directly to Naveenkumar\'s Gmail.',
      });
      setHrForm({ name: '', email: '', company: '', role: '', message: '' });
    } catch (err: any) {
      console.error('HR inquiry dispatch error:', err);
      setSubmitError(
        'Direct automated dispatch encountered a network block. Use WhatsApp or the one-click Gmail compose link below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // 2. HR WHATSAPP DISPATCH
  const handleHrWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!hrForm.name.trim()) {
      setSubmitError('Please enter your name before sending via WhatsApp.');
      return;
    }

    const hrPhone = '9123596035';
    const text = encodeURIComponent(
      `Hello Naveenkumar,\n\nName: ${hrForm.name.trim()}\nEmail: ${hrForm.email.trim() || 'N/A'}\nCompany: ${hrForm.company.trim() || 'N/A'}\nRole / Requirement: ${hrForm.role.trim() || 'Full-Stack Software Developer'}\n\nMessage:\n${hrForm.message.trim() || 'I would like to schedule a discussion regarding a software engineering position.'}`
    );

    window.open(`https://wa.me/91${hrPhone}?text=${text}`, '_blank');
    fireCelebration();
    setToastMsg('Launching WhatsApp conversation (+91 9123596035)...');
    setTimeout(() => setToastMsg(''), 4000);
  };

  // 3. FREELANCE EMAIL DISPATCH
  const handleFreelanceEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    if (!freelanceForm.name.trim()) {
      setSubmitError('Please enter your name or company name.');
      return;
    }
    if (!freelanceForm.email.trim() || !validateEmail(freelanceForm.email.trim())) {
      setSubmitError('Please enter a valid email address so Naveenkumar can provide an estimate.');
      return;
    }
    if (!freelanceForm.message.trim()) {
      setSubmitError('Please briefly describe your project scope.');
      return;
    }

    const targetInbox = 'naveenkumars.work@gmail.com';
    const payload = {
      mode: 'FREELANCE',
      senderName: freelanceForm.name.trim(),
      senderEmail: freelanceForm.email.trim(),
      phoneOrCompany: freelanceForm.phoneOrCompany.trim() || 'N/A',
      subject: `[FREELANCE LEAD] ${freelanceForm.name.trim()} - ${freelanceForm.projectType}`,
      message: freelanceForm.message.trim(),
      targetInbox,
      timestamp: new Date().toISOString(),
    };

    setIsSubmitting(true);

    try {
      await sendInquiryPayload(payload);
      fireCelebration();
      setSubmitSuccess({
        mode: 'freelance',
        recipient: targetInbox,
        message: 'Sent to Inbox! Your project brief was dispatched directly to Naveenkumar\'s business inbox.',
      });
      setFreelanceForm({
        name: '',
        email: '',
        phoneOrCompany: '',
        projectType: 'Full-Stack Web App',
        budget: 'Flexible / Discuss',
        message: '',
      });
    } catch (err: any) {
      console.error('Freelance inquiry dispatch error:', err);
      setSubmitError(
        'Direct automated dispatch encountered a network block. Use WhatsApp or the one-click Gmail compose link below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4. FREELANCE WHATSAPP DISPATCH
  const handleFreelanceWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!freelanceForm.name.trim()) {
      setSubmitError('Please enter your name or business name before launching WhatsApp.');
      return;
    }

    const clientPhone = '9123596035';
    const text = encodeURIComponent(
      `Hello Naveenkumar,\n\nName / Client: ${freelanceForm.name.trim()}\nEmail: ${freelanceForm.email.trim() || 'N/A'}\nPhone/Company: ${freelanceForm.phoneOrCompany.trim() || 'N/A'}\nProject Type: ${freelanceForm.projectType}\nBudget Target: ${freelanceForm.budget}\n\nProject Scope:\n${freelanceForm.message.trim() || 'I would like to discuss a custom web application project.'}`
    );

    window.open(`https://wa.me/91${clientPhone}?text=${text}`, '_blank');
    fireCelebration();
    setToastMsg('Launching WhatsApp inquiry (+91 9123596035)...');
    setTimeout(() => setToastMsg(''), 4000);
  };

  return (
    <section id="contact" className="relative py-28 z-10 border-t border-[rgba(255,255,255,0.08)] scroll-mt-20">
      
      {/* Toast notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-black border border-[rgba(255,255,255,0.2)] text-white shadow-2xl backdrop-blur-xl text-xs font-mono flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#09090C] border border-[rgba(255,255,255,0.12)] font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" style={{ color: accent.hex }} />
            <span>Dual-Channel Inquiry Dispatch</span>
          </div>
          <h2 className="font-poster text-4xl sm:text-6xl font-black text-white tracking-tight uppercase leading-[0.92]">
            Let's <span style={{ color: accent.hex }}>Connect</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto font-sans">
            Choose your inquiry type below to route directly to Naveenkumar's priority email inbox or start an instant WhatsApp conversation.
          </p>

          {/* Mode Switch Tabs */}
          <div className="pt-4 flex justify-center">
            <div className="inline-flex p-1.5 rounded-2xl bg-[#09090C] border border-[rgba(255,255,255,0.12)] gap-1 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('hr');
                  setSubmitError(null);
                  setSubmitSuccess(null);
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all duration-200 flex items-center gap-2 ${
                  activeTab === 'hr'
                    ? 'text-[var(--accent-ink,#090401)] font-bold shadow-md'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`}
                style={{
                  backgroundColor: activeTab === 'hr' ? accent.hex : 'transparent',
                }}
              >
                <UserCheck className="w-4 h-4" />
                <span>For HR & Tech Recruiters</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('freelance');
                  setSubmitError(null);
                  setSubmitSuccess(null);
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all duration-200 flex items-center gap-2 ${
                  activeTab === 'freelance'
                    ? 'text-[var(--accent-ink,#090401)] font-bold shadow-md'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`}
                style={{
                  backgroundColor: activeTab === 'freelance' ? accent.hex : 'transparent',
                }}
              >
                <Briefcase className="w-4 h-4" />
                <span>For Freelance & Business Clients</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Profile & Quick Connect Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Contact Card */}
            <div className="p-6 rounded-3xl bg-[#09090C] border border-[rgba(255,255,255,0.12)] shadow-xl space-y-5">
              <div className="flex items-center gap-3 border-b border-[rgba(255,255,255,0.08)] pb-4">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center font-poster text-base font-black shadow-md"
                  style={{ backgroundColor: accent.hex, color: accent.ink }}
                >
                  NS
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-white">
                    Naveenkumar S.
                  </h3>
                  <p className="text-xs font-mono text-[#A1A1AA]">
                    Full-Stack Software Developer
                  </p>
                </div>
              </div>

              {/* Direct Channels */}
              <div className="space-y-3">
                {/* Phone */}
                <div className="p-3 rounded-2xl bg-black/60 border border-[rgba(255,255,255,0.08)] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono text-white">+91 9123596035</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard('+919123596035', 'phone')}
                    className="p-1.5 rounded-lg text-[#71717A] hover:text-white hover:bg-white/10 transition-colors"
                    title="Copy phone"
                  >
                    {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Email */}
                <div className="p-3 rounded-2xl bg-black/60 border border-[rgba(255,255,255,0.08)] flex items-center justify-between">
                  <div className="flex items-center gap-2.5 truncate mr-2">
                    <Mail className="w-4 h-4 text-[var(--accent-color)]" />
                    <span className="text-xs font-mono text-white truncate">
                      {activeTab === 'hr' ? 'naveenkumarstalin1@gmail.com' : 'naveenkumars.work@gmail.com'}
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(
                      activeTab === 'hr' ? 'naveenkumarstalin1@gmail.com' : 'naveenkumars.work@gmail.com',
                      'email'
                    )}
                    className="p-1.5 rounded-lg text-[#71717A] hover:text-white hover:bg-white/10 transition-colors"
                    title="Copy email"
                  >
                    {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Verified Links */}
              <div className="pt-2 border-t border-[rgba(255,255,255,0.08)] space-y-2">
                <span className="text-[10px] font-mono text-[#71717A] uppercase tracking-wider block">
                  Verified Profiles & App
                </span>
                <div className="flex flex-col gap-1.5 text-xs font-mono">
                  <a
                    href="https://github.com/Naveenkumar113"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-white/[0.02] hover:bg-white/5 border border-white/5 text-[#D4D4D8] hover:text-white flex items-center justify-between transition-colors"
                  >
                    <span>GitHub: /Naveenkumar113</span>
                    <ExternalLink className="w-3 h-3 text-[#71717A]" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/naveenkumar-s-softwaredeveloper/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-white/[0.02] hover:bg-white/5 border border-white/5 text-[#D4D4D8] hover:text-white flex items-center justify-between transition-colors"
                  >
                    <span>LinkedIn: /in/naveenkumar-s</span>
                    <ExternalLink className="w-3 h-3 text-[#71717A]" />
                  </a>

                  <a
                    href="https://sri-lakshmi-pg-sigma.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-white/[0.02] hover:bg-white/5 border border-white/5 text-[#D4D4D8] hover:text-white flex items-center justify-between transition-colors"
                  >
                    <span>Live App: Sri Lakshmi PG Platform</span>
                    <ExternalLink className="w-3 h-3 text-[#71717A]" />
                  </a>
                </div>
              </div>

              {/* Resume Quick Trigger */}
              {onResumeOpen && (
                <div className="pt-2">
                  <button
                    onClick={onResumeOpen}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-semibold text-white flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" style={{ color: accent.hex }} />
                    <span>Download Full Resume PDF</span>
                  </button>
                </div>
              )}

            </div>

          </div>

          {/* Right Column: Form Card (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#09090C] border border-[rgba(255,255,255,0.12)] shadow-2xl">
              
              {/* Feedback Banners */}
              {submitSuccess && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white mb-0.5">Dispatched Successfully!</span>
                    <span>{submitSuccess.message}</span>
                  </div>
                </div>
              )}

              {submitError && (
                <div className="mb-6 p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white mb-0.5">Notice</span>
                    <span>{submitError}</span>
                  </div>
                </div>
              )}

              {/* MODE A: HR & RECRUITER FORM */}
              {activeTab === 'hr' ? (
                <form onSubmit={handleHrEmailSubmit} className="space-y-4">
                  <div className="border-b border-[rgba(255,255,255,0.08)] pb-3 mb-2">
                    <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                      <UserCheck className="w-4 h-4" style={{ color: accent.hex }} />
                      Full-Time SDE & Engineering Roles
                    </span>
                    <span className="text-[11px] font-mono text-[#71717A]">
                      Direct to Naveenkumar's primary inbox • Immediate response within 12h
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Sarah Johnson"
                        value={hrForm.name}
                        onChange={(e) => setHrForm({ ...hrForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Work Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@company.com"
                        value={hrForm.email}
                        onChange={(e) => setHrForm({ ...hrForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Company / Org</label>
                      <input
                        type="text"
                        placeholder="Company name"
                        value={hrForm.company}
                        onChange={(e) => setHrForm({ ...hrForm, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Role Position</label>
                      <input
                        type="text"
                        placeholder="e.g. SDE 1 / Full-Stack Developer"
                        value={hrForm.role}
                        onChange={(e) => setHrForm({ ...hrForm, role: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Message & Requirements *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share details about the role, stack requirements, or interview schedule..."
                      value={hrForm.message}
                      onChange={(e) => setHrForm({ ...hrForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                    />
                  </div>

                  {/* Dual Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 py-3 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_var(--accent-glow)] active:scale-95 disabled:opacity-50"
                      style={{
                        backgroundColor: accent.hex,
                        color: accent.ink,
                      }}
                    >
                      {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      <span>Send to Inbox</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleHrWhatsApp}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Instant WhatsApp</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* MODE B: FREELANCE & CLIENT FORM */
                <form onSubmit={handleFreelanceEmailSubmit} className="space-y-4">
                  <div className="border-b border-[rgba(255,255,255,0.08)] pb-3 mb-2">
                    <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                      <Briefcase className="w-4 h-4" style={{ color: accent.hex }} />
                      Custom Websites, Management Systems & Scalable APIs
                    </span>
                    <span className="text-[11px] font-mono text-[#71717A]">
                      Fast turnaround • Direct engineering without middlemen
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Your Name / Business *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Rivera or Studio Inc."
                        value={freelanceForm.name}
                        onChange={(e) => setFreelanceForm({ ...freelanceForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@business.com"
                        value={freelanceForm.email}
                        onChange={(e) => setFreelanceForm({ ...freelanceForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Project Scope</label>
                      <select
                        value={freelanceForm.projectType}
                        onChange={(e) => setFreelanceForm({ ...freelanceForm, projectType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      >
                        <option value="Business Website">Business Website</option>
                        <option value="Custom Web App / Management System">Custom Web App / Management System</option>
                        <option value="Backend APIs & System Architecture">Backend APIs & System Architecture</option>
                        <option value="WhatsApp Business Bot & Billing">WhatsApp Business Bot & Billing</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Phone / WhatsApp</label>
                      <input
                        type="text"
                        placeholder="+91 9876543210"
                        value={freelanceForm.phoneOrCompany}
                        onChange={(e) => setFreelanceForm({ ...freelanceForm, phoneOrCompany: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase text-[#A1A1AA] font-semibold">Project Description *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe what you want built, desired timeline, or any reference websites..."
                      value={freelanceForm.message}
                      onChange={(e) => setFreelanceForm({ ...freelanceForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[rgba(255,255,255,0.1)] text-white text-xs font-mono focus:outline-none focus:border-[var(--accent-color)]"
                    />
                  </div>

                  {/* Dual Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 py-3 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_var(--accent-glow)] active:scale-95 disabled:opacity-50"
                      style={{
                        backgroundColor: accent.hex,
                        color: accent.ink,
                      }}
                    >
                      {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      <span>Submit Inquiry</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleFreelanceWhatsApp}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Direct</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
