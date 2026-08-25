import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown, Sparkles, ChevronRight } from 'lucide-react';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Determine active section based on scroll offset
      const sections = navLinks.map(l => l.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 sm:px-6 transition-all duration-300 pt-3 sm:pt-4">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-6xl transition-all duration-300 rounded-2xl flex items-center justify-between border ${
            scrolled
              ? 'py-2.5 px-5 bg-[#050816]/85 backdrop-blur-xl border-cyan-500/20 shadow-lg shadow-cyan-500/5'
              : 'py-4 px-6 bg-slate-900/40 backdrop-blur-md border-white/10 shadow-none'
          }`}
        >
          {/* Logo Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            data-cursor="HOME"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/30 to-indigo-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-display font-black text-sm group-hover:scale-105 transition-transform shadow-sm shadow-cyan-500/20">
              SV
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-display font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                Sarathkumar V
              </span>
              <span className="text-[10px] font-mono text-cyan-400/80 -mt-0.5 tracking-wider hidden sm:block">
                MERN DEVELOPER
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 bg-slate-950/40 p-1 rounded-xl border border-white/5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                  data-cursor={link.name}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-lg bg-cyan-500/20 border border-cyan-400/30 -z-10 shadow-sm shadow-cyan-400/20"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Right Action: Download Resume */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="relative group overflow-hidden px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-400/40 hover:border-cyan-400 transition-all duration-300 shadow-sm shadow-cyan-500/20 hover:shadow-cyan-500/40 active:scale-95"
              data-cursor="RESUME"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity" />
              <div className="flex items-center gap-2 relative z-10">
                <FileDown className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>Resume</span>
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden bg-[#0a0f1d]/95 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors border border-transparent hover:border-white/5"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-400/20"
              >
                <FileDown className="w-4 h-4" />
                <span>View & Download Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}