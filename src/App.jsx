import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ThreeBackground from './components/ThreeBackground';
import Hero3D from './components/Hero3D';
import CredentialsStrip from './components/CredentialsStrip';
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
    <div className="relative min-h-screen bg-[#000000] text-[#A1A1AA] overflow-x-hidden selection:bg-[#f6570a] selection:text-white">
      {/* 3D WebGL Reactive Particle & Wireframe Sphere Background */}
      <ThreeBackground />

      {/* Navigation Bar */}
      <Navbar onContactClick={handleContactClick} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Hero Section with 3D Profile Frame and Orbiting Badges */}
        <Hero3D onResumeOpen={() => setResumeOpen(true)} />

        {/* 4-Column Bento Credentials Strip */}
        <CredentialsStrip />

        {/* Modular Featured Projects Showcase */}
        <Projects />

        {/* Categorized Tech Stack Grid */}
        <Skills />

        {/* Dual-Mode Contact Section (HR & Freelance Modes) */}
        <DualContact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Quick Resume Preview & Print Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
