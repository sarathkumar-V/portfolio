import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Github from './components/Github';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import CanvasContainer from './components/3d/CanvasContainer';
import ParticleBackground from './components/3d/ParticleBackground';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Loading Animation Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Global Desktop Custom Cursor */}
      <CustomCursor />

      {/* Background Ambient 3D Starfield */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
        <CanvasContainer
          className="w-full h-full"
          camera={{ position: [0, 0, 10], fov: 60 }}
        >
          <ParticleBackground />
        </CanvasContainer>
      </div>

      {/* Main Application Content */}
      <div className="relative z-10">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />
        <main>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Github />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Recruiter Live Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}