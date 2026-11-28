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
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import TiltCard from './TiltCard';

export default function DualContact() {
  // Mode toggle: 'hr' (Job Opportunities) or 'freelance' (Business Projects)
  const [activeTab, setActiveTab] = useState('hr');
  
  // Feedback states
  const [toastMsg, setToastMsg] = useState('');
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null); // { mode, message }
  const [submitError, setSubmitError] = useState(null);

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
    contact: '', // email or phone
    projectType: 'Full-Stack Web App',
    budget: 'Flexible / Discuss',
    message: '',
  });

  const fireCelebration = () => {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#f6570a', '#ffffff', '#ff874d', '#10b981'],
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

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // 1. HR EMAIL DISPATCH (FormSubmit AJAX with Gmail / Mailto Fallback)
  const handleHrEmailSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    // Validation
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

    const targetEmail = 'naveenkumarstalin1@gmail.com';
    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: hrForm.name.trim(),
          email: hrForm.email.trim(),
          company: hrForm.company.trim() || 'N/A',
          role: hrForm.role.trim() || 'Full-Stack Software Developer',
          message: hrForm.message.trim(),
          _subject: `New HR Role Inquiry from ${hrForm.name.trim()} (${hrForm.company.trim() || 'Direct'})`,
          _template: 'table',
        }),
      });

      const data = await response.json();

      if (response.ok) {
        fireCelebration();
        setSubmitSuccess({
          mode: 'hr',
          recipient: targetEmail,
          message: 'Your inquiry was sent directly to Naveenkumar\'s Gmail inbox!',
        });
        setHrForm({ name: '', email: '', company: '', role: '', message: '' });
      } else {
        throw new Error(data.message || 'Form submission failed');
      }
    } catch (err) {
      console.error('Email dispatch error:', err);
      setSubmitError(
        'Automated dispatch encountered a network block. Use the fallback links below to send directly via Gmail or your mail app.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // 2. HR WHATSAPP DISPATCH
  const handleHrWhatsApp = (e) => {
    e.preventDefault();
    if (!hrForm.name.trim()) {
      setSubmitError('Please enter your name before sending via WhatsApp.');
      return;
    }

    const hrPhone = '9123596035';
    const text = encodeURIComponent(
      `Hello Naveenkumar,\n\nName: ${hrForm.name.trim()}\nEmail: ${hrForm.email.trim() || 'N/A'}\nCompany: ${hrForm.company.trim() || 'N/A'}\nRole / Requirement: ${hrForm.role.trim() || 'Full-Stack Software Developer'}\n\nMessage:\n${hrForm.message.trim() || 'I am interested in scheduling a discussion regarding a software engineering position.'}`
    );

    window.open(`https://wa.me/91${hrPhone}?text=${text}`, '_blank');
    fireCelebration();
    setToastMsg('Launching WhatsApp conversation...');
    setTimeout(() => setToastMsg(''), 4000);
  };

  // 3. FREELANCE EMAIL DISPATCH (FormSubmit AJAX)
  const handleFreelanceEmailSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    // Validation
    if (!freelanceForm.name.trim()) {
      setSubmitError('Please enter your name or company name.');
      return;
    }
    if (!freelanceForm.contact.trim()) {
      setSubmitError('Please provide your email or phone number for follow-up.');
      return;
    }
    if (!freelanceForm.message.trim()) {
      setSubmitError('Please briefly describe your project scope.');
      return;
    }

    const targetEmail = 'naveenkumars.work@gmail.com';
    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: freelanceForm.name.trim(),
          contact: freelanceForm.contact.trim(),
          projectType: freelanceForm.projectType,
          budget: freelanceForm.budget,
          message: freelanceForm.message.trim(),
          _subject: `New Freelance Project Inquiry from ${freelanceForm.name.trim()} (${freelanceForm.projectType})`,
          _template: 'table',
        }),
      });

      const data = await response.json();

      if (response.ok) {
        fireCelebration();
        setSubmitSuccess({
          mode: 'freelance',
          recipient: targetEmail,
          message: 'Project brief sent directly to Naveenkumar\'s work inbox!',
        });
        setFreelanceForm({
          name: '',
          contact: '',
          projectType: 'Full-Stack Web App',
          budget: 'Flexible / Discuss',
          message: '',
        });
      } else {
        throw new Error(data.message || 'Freelance form submission failed');
      }
    } catch (err) {
      console.error('Freelance email dispatch error:', err);
      setSubmitError(
        'Automated dispatch encountered a network block. Use WhatsApp or the direct email fallback links below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4. FREELANCE WHATSAPP DISPATCH
  const handleFreelanceWhatsApp = (e) => {
    e.preventDefault();
    if (!freelanceForm.name.trim()) {
      setSubmitError('Please enter your name or business name before launching WhatsApp.');
      return;
    }

    const businessPhone = '9344896035';
    const text = encodeURIComponent(
      `Hi Naveenkumar,\n\nName: ${freelanceForm.name.trim()}\nContact: ${freelanceForm.contact.trim() || 'N/A'}\nProject Type: ${freelanceForm.projectType}\nBudget Scope: ${freelanceForm.budget}\n\nProject Details:\n${freelanceForm.message.trim() || 'I would like to discuss building a custom software application.'}`
    );

    window.open(`https://wa.me/91${businessPhone}?text=${text}`, '_blank');
    fireCelebration();
    setToastMsg('Launching WhatsApp inquiry...');
    setTimeout(() => setToastMsg(''), 4000);
  };

  // Fallback links generator
  const getGmailWebLink = (targetEmail, subject, body) => {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const getMailtoLink = (targetEmail, subject, body) => {
    return `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative py-24 z-10 border-t border-[#1F1F1F] scroll-mt-24">
      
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
              onClick={() => {
                setActiveTab('hr');
                setSubmitError(null);
                setSubmitSuccess(null);
              }}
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
              onClick={() => {
                setActiveTab('freelance');
                setSubmitError(null);
                setSubmitSuccess(null);
              }}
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
                <TiltCard intensity={8} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A] space-y-6">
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
                          type="button"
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
                    <span className="text-xs text-[#71717A] block font-mono">Direct Personal Email</span>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-[#1F1F1F]">
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-white font-semibold truncate pr-2">
                        <Mail className="w-4 h-4 text-[#f6570a] shrink-0" />
                        <span className="truncate">naveenkumarstalin1@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => copyToClipboard('naveenkumarstalin1@gmail.com', 'hr-email')}
                          className="p-1.5 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                          title="Copy email"
                        >
                          {copiedField === 'hr-email' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a
                          href={getGmailWebLink(
                            'naveenkumarstalin1@gmail.com',
                            'Software Developer Role Inquiry',
                            'Hello Naveenkumar,\n\nWe would like to connect with you regarding a software engineering position.'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f6570a]/20 text-[#f6570a] border border-[#f6570a]/30 hover:bg-[#f6570a]/30 transition-colors"
                          title="Open in Gmail Web"
                        >
                          Gmail ↗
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

                {/* Right Card: Dual-Channel Message Dispatch Form */}
                <TiltCard intensity={8} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A] flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold mb-4 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Role Inquiry & Direct Dispatch
                    </h4>

                    {/* Success Notice */}
                    {submitSuccess && submitSuccess.mode === 'hr' && (
                      <div className="mb-4 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-start gap-2.5 animate-in fade-in">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-semibold text-white">{submitSuccess.message}</p>
                          <p className="text-[11px] text-emerald-400/80">
                            Delivered to <strong>{submitSuccess.recipient}</strong>. You may also follow up on WhatsApp.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Error Notice with Fallback Actions */}
                    {submitError && (
                      <div className="mb-4 p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/50 text-rose-300 text-xs font-mono space-y-2 animate-in fade-in">
                        <div className="flex items-center gap-2 text-rose-200 font-semibold">
                          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>{submitError}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                          <a
                            href={getGmailWebLink(
                              'naveenkumarstalin1@gmail.com',
                              `Role Inquiry from ${hrForm.name || 'Recruiter'}`,
                              hrForm.message || 'Inquiry message'
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center gap-1 transition-colors"
                          >
                            <span>Open Gmail Web</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={getMailtoLink(
                              'naveenkumarstalin1@gmail.com',
                              `Role Inquiry from ${hrForm.name || 'Recruiter'}`,
                              hrForm.message || 'Inquiry message'
                            )}
                            className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center gap-1 transition-colors"
                          >
                            <span>Default Mail App</span>
                          </a>
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleHrEmailSubmit} className="space-y-3.5 text-xs font-mono">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Your Name *</label>
                          <input
                            type="text"
                            required
                            value={hrForm.name}
                            onChange={(e) => setHrForm({ ...hrForm, name: e.target.value })}
                            placeholder="e.g. Technical Recruiter"
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Your Email *</label>
                          <input
                            type="email"
                            required
                            value={hrForm.email}
                            onChange={(e) => setHrForm({ ...hrForm, email: e.target.value })}
                            placeholder="recruiter@company.com"
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Company / Org</label>
                          <input
                            type="text"
                            value={hrForm.company}
                            onChange={(e) => setHrForm({ ...hrForm, company: e.target.value })}
                            placeholder="e.g. Acme Tech"
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Role Title</label>
                          <input
                            type="text"
                            value={hrForm.role}
                            onChange={(e) => setHrForm({ ...hrForm, role: e.target.value })}
                            placeholder="e.g. Software Developer"
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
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
                          placeholder="We are impressed with your profile and would love to schedule a screening call regarding..."
                          className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors resize-none"
                        />
                      </div>

                      {/* TWO DISTINCT CHANNEL ACTIONS */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {/* Channel 1: Real Email Inbox Delivery */}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-2.5 px-3 rounded-xl font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_15px_rgba(246,87,10,0.3)] flex items-center justify-center gap-1.5 disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              <span>Send to Email</span>
                            </>
                          )}
                        </button>

                        {/* Channel 2: WhatsApp Dispatch */}
                        <button
                          type="button"
                          onClick={handleHrWhatsApp}
                          className="w-full py-2.5 px-3 rounded-xl font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Send via WhatsApp</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Fallback client note */}
                  <div className="pt-3 border-t border-[#1F1F1F] mt-3 flex items-center justify-between text-[11px] font-mono text-[#71717A]">
                    <span>Or direct client:</span>
                    <div className="flex items-center gap-2">
                      <a
                        href={getGmailWebLink(
                          'naveenkumarstalin1@gmail.com',
                          'Software Developer Role Inquiry',
                          hrForm.message || 'Hello Naveenkumar,'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#A1A1AA] hover:text-white underline"
                      >
                        Gmail Web
                      </a>
                      <span>•</span>
                      <a
                        href={getMailtoLink(
                          'naveenkumarstalin1@gmail.com',
                          'Software Developer Role Inquiry',
                          hrForm.message || 'Hello Naveenkumar,'
                        )}
                        className="text-[#A1A1AA] hover:text-white underline"
                      >
                        Default Mail
                      </a>
                    </div>
                  </div>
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
                <TiltCard intensity={8} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A] space-y-6">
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
                          type="button"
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
                          type="button"
                          onClick={() => copyToClipboard('naveenkumars.work@gmail.com', 'biz-email')}
                          className="p-1.5 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                          title="Copy email"
                        >
                          {copiedField === 'biz-email' ? <Check className="w-4 h-4 text-[#f6570a]" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a
                          href={getGmailWebLink(
                            'naveenkumars.work@gmail.com',
                            'Freelance Project Inquiry',
                            'Hi Naveenkumar,\n\nWe have a project opportunity and would like to get a timeline & quote.'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f6570a]/20 text-[#f6570a] border border-[#f6570a]/30 hover:bg-[#f6570a]/30 transition-colors"
                          title="Open in Gmail Web"
                        >
                          Gmail ↗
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
                <TiltCard intensity={8} className="p-6 border border-[#1F1F1F] bg-[#0A0A0A] flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#f6570a] font-bold mb-4 flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      Project Inquiry & Dispatch
                    </h4>

                    {/* Success Notice */}
                    {submitSuccess && submitSuccess.mode === 'freelance' && (
                      <div className="mb-4 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-start gap-2.5 animate-in fade-in">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-semibold text-white">{submitSuccess.message}</p>
                          <p className="text-[11px] text-emerald-400/80">
                            Delivered to <strong>{submitSuccess.recipient}</strong>. You may also follow up on WhatsApp.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Error Notice with Fallback Actions */}
                    {submitError && (
                      <div className="mb-4 p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/50 text-rose-300 text-xs font-mono space-y-2 animate-in fade-in">
                        <div className="flex items-center gap-2 text-rose-200 font-semibold">
                          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>{submitError}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                          <a
                            href={getGmailWebLink(
                              'naveenkumars.work@gmail.com',
                              `Freelance Inquiry from ${freelanceForm.name || 'Client'}`,
                              freelanceForm.message || 'Project inquiry'
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center gap-1 transition-colors"
                          >
                            <span>Open Gmail Web</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={getMailtoLink(
                              'naveenkumars.work@gmail.com',
                              `Freelance Inquiry from ${freelanceForm.name || 'Client'}`,
                              freelanceForm.message || 'Project inquiry'
                            )}
                            className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center gap-1 transition-colors"
                          >
                            <span>Default Mail App</span>
                          </a>
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleFreelanceEmailSubmit} className="space-y-3.5 text-xs font-mono">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Your Name / Company *</label>
                          <input
                            type="text"
                            required
                            value={freelanceForm.name}
                            onChange={(e) => setFreelanceForm({ ...freelanceForm, name: e.target.value })}
                            placeholder="e.g. Alex Vance"
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Email / Phone *</label>
                          <input
                            type="text"
                            required
                            value={freelanceForm.contact}
                            onChange={(e) => setFreelanceForm({ ...freelanceForm, contact: e.target.value })}
                            placeholder="alex@brand.com or +91..."
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Project Type</label>
                          <select
                            value={freelanceForm.projectType}
                            onChange={(e) => setFreelanceForm({ ...freelanceForm, projectType: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
                          >
                            <option>Full-Stack Web App</option>
                            <option>Modern Responsive Website</option>
                            <option>WhatsApp API Automation</option>
                            <option>API & Backend System</option>
                            <option>Custom SaaS Platform</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[#A1A1AA] block mb-1">Budget</label>
                          <select
                            value={freelanceForm.budget}
                            onChange={(e) => setFreelanceForm({ ...freelanceForm, budget: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors"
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
                          className="w-full px-3 py-2 rounded-xl bg-black border border-[#1F1F1F] text-white focus:outline-none focus:border-[#f6570a] transition-colors resize-none"
                        />
                      </div>

                      {/* TWO DISTINCT CHANNEL ACTIONS */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {/* Channel 1: Real Email Inbox Delivery */}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-2.5 px-3 rounded-xl font-semibold uppercase tracking-wider text-white bg-[#f6570a] hover:bg-[#ff6a24] active:scale-95 transition-all shadow-[0_0_15px_rgba(246,87,10,0.3)] flex items-center justify-center gap-1.5 disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              <span>Send to Email</span>
                            </>
                          )}
                        </button>

                        {/* Channel 2: WhatsApp Dispatch */}
                        <button
                          type="button"
                          onClick={handleFreelanceWhatsApp}
                          className="w-full py-2.5 px-3 rounded-xl font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Send via WhatsApp</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Fallback client note */}
                  <div className="pt-3 border-t border-[#1F1F1F] mt-3 flex items-center justify-between text-[11px] font-mono text-[#71717A]">
                    <span>Or direct client:</span>
                    <div className="flex items-center gap-2">
                      <a
                        href={getGmailWebLink(
                          'naveenkumars.work@gmail.com',
                          'Freelance Project Inquiry',
                          freelanceForm.message || 'Hello Naveenkumar,'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#A1A1AA] hover:text-white underline"
                      >
                        Gmail Web
                      </a>
                      <span>•</span>
                      <a
                        href={getMailtoLink(
                          'naveenkumars.work@gmail.com',
                          'Freelance Project Inquiry',
                          freelanceForm.message || 'Hello Naveenkumar,'
                        )}
                        className="text-[#A1A1AA] hover:text-white underline"
                      >
                        Default Mail
                      </a>
                    </div>
                  </div>
                </TiltCard>

              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
