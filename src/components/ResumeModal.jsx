import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin, Globe, CheckCircle2 } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#0b1120] border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden flex flex-col z-10"
        >
          {/* Header Action Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/90">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold text-sm">
                SV
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Sarathkumar V — Resume</h3>
                <p className="text-xs text-slate-400">MERN Stack Developer • Updated 2026</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print / PDF</span>
              </button>
              <a
                href="#contact"
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors shadow-sm shadow-cyan-400/30"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Contact for Hire</span>
              </a>
              <button
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-1"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-300 text-sm print:text-black print:bg-white">
            {/* Header / Intro */}
            <div className="border-b border-white/10 pb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                    Sarathkumar V
                  </h1>
                  <p className="text-base text-cyan-400 font-medium">
                    MERN Stack Developer & Software Engineer
                  </p>
                </div>
                <div className="flex flex-col sm:items-end text-xs text-slate-400 space-y-1 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    <span>sarathkumar.offical.jyt@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <a href="https://github.com/sarathkumar-V" target="_blank" rel="noreferrer" className="hover:underline">
                      github.com/sarathkumar-V
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Dedicated B.Sc Computer Science graduate and full stack MERN developer specializing in building scalable web applications, responsive user interfaces with React.js & Tailwind CSS, robust backend REST APIs with Node.js & Express, and performant MongoDB database architecture.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold tracking-wider text-cyan-400 uppercase font-mono">
                Technical Proficiencies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 space-y-1">
                  <span className="font-semibold text-white">Frontend Architecture:</span>
                  <p className="text-slate-400">React.js, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Three.js, Redux Toolkit, Framer Motion</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 space-y-1">
                  <span className="font-semibold text-white">Backend & APIs:</span>
                  <p className="text-slate-400">Node.js, Express.js, RESTful API Design, JWT Authentication, Middleware, Server Logic</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 space-y-1">
                  <span className="font-semibold text-white">Databases:</span>
                  <p className="text-slate-400">MongoDB, Mongoose ODM, MySQL, Database Schema Design, Aggregations</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 space-y-1">
                  <span className="font-semibold text-white">Tools & Workflow:</span>
                  <p className="text-slate-400">Git, GitHub, Postman, VS Code, Vite, Vercel, NPM, Responsive Design Testing</p>
                </div>
              </div>
            </div>

            {/* Key Projects */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold tracking-wider text-cyan-400 uppercase font-mono">
                Featured Projects
              </h2>

              <div className="space-y-4">
                {/* Project 1 */}
                <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-white text-sm">Navi Drop Taxi — Full Stack Booking App</h3>
                      <p className="text-xs text-cyan-400/90">React.js, Tailwind CSS, Node.js, Express.js, MongoDB</p>
                    </div>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    <li>Engineered an on-demand cab booking platform with automatic one-way & round-trip fare calculations.</li>
                    <li>Integrated interactive vehicle selection, booking confirmation workflows, and responsive UI.</li>
                    <li>Designed RESTful backend endpoints with robust validation for passenger reservations.</li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-white text-sm">SJ Tours & Travels — Tourism Web Platform</h3>
                      <p className="text-xs text-cyan-400/90">HTML5, CSS3, Bootstrap, JavaScript</p>
                    </div>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    <li>Developed a responsive showcase for travel itineraries, packages, and holiday destinations.</li>
                    <li>Created engaging image galleries, inquiry forms, and instant booking contact integrations.</li>
                    <li>Achieved top-tier mobile responsiveness and smooth scrolling navigation.</li>
                  </ul>
                </div>

                {/* Project 3 */}
                <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-white text-sm">React Task Management Application</h3>
                      <p className="text-xs text-cyan-400/90">React.js, JavaScript, CSS Modules, LocalStorage</p>
                    </div>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    <li>Built an intuitive task organizer with category filtering, priority markers, and persistent browser storage.</li>
                    <li>Applied stateful React Hooks and clean modular architecture for smooth user interactions.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold tracking-wider text-cyan-400 uppercase font-mono">
                Education
              </h2>
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-white text-sm">Bachelor of Science in Computer Science (B.Sc CS)</h3>
                  <p className="text-xs text-slate-400">Government Arts and Science College, Kallakurichi</p>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-500/20">
                  Graduate
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
