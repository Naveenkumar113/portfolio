import React, { useState } from 'react';
import { AccentProvider } from './context/AccentContext';
import Navbar from './components/Navbar';
import HeroCanvas from './components/hero/HeroCanvas';
import Projects from './components/Projects';
import Skills from './components/Skills';
import DualContact from './components/DualContact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleContactClick = () => {
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AccentProvider>
      <div className="relative min-h-screen bg-black text-[#A1A1AA] overflow-x-hidden selection:bg-[var(--accent-color)] selection:text-[var(--accent-ink,#090401)] font-sans">
        
        {/* Sticky Glassmorphic Top Navigation Bar */}
        <Navbar
          onContactClick={handleContactClick}
          onResumeClick={() => setResumeOpen(true)}
        />

        {/* Main Content Sections */}
        <main className="relative z-10">
          {/* Hero Section: Clean Full-Width Developer Showcase */}
          <HeroCanvas
            onContactClick={handleContactClick}
            onResumeClick={() => setResumeOpen(true)}
          />

          {/* Selected Work Section (#work) */}
          <Projects />

          {/* Technical Stack & Experience (#stack & #experience) */}
          <Skills />

          {/* Dual-Mode Contact Section (#contact) */}
          <DualContact onResumeOpen={() => setResumeOpen(true)} />
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Verified Resume Modal */}
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

      </div>
    </AccentProvider>
  );
}
