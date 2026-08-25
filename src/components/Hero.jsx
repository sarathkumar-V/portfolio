import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, FileDown, Sparkles, Terminal, Code2, Layers, Check, Copy } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import TechIcon from './TechIcon';

export default function Hero({ onOpenResume }) {
  const [activeTab, setActiveTab] = useState('config');
  const [copied, setCopied] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const heroTechStack = [
    { key: 'react', name: 'React.js', color: '#00D9FF' },
    { key: 'nodejs', name: 'Node.js', color: '#22C55E' },
    { key: 'express', name: 'Express', color: '#E2E8F0' },
    { key: 'mongodb', name: 'MongoDB', color: '#10B981' },
    { key: 'javascript', name: 'JavaScript', color: '#F7DF1E' },
    { key: 'tailwind', name: 'Tailwind', color: '#38BDF8' },
    { key: 'git', name: 'Git', color: '#F05032' }
  ];

  const floatingBadges = [
    { key: 'react', label: 'React.js', color: '#00D9FF', pos: '-top-6 -right-4 sm:-top-8 sm:right-6', delay: 0 },
    { key: 'nodejs', label: 'Node.js', color: '#22C55E', pos: '-bottom-5 -left-4 sm:bottom-4 sm:-left-8', delay: 0.2 },
    { key: 'mongodb', label: 'MongoDB', color: '#10B981', pos: 'top-1/2 -right-6 sm:-right-8', delay: 0.4 },
    { key: 'javascript', label: 'JS ES6+', color: '#F7DF1E', pos: '-top-6 -left-3 sm:-top-6 sm:left-4', delay: 0.6 }
  ];

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const copyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Gradients & Grid */}
      <div className="absolute inset-0 bg-grid-white opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[420px] h-[420px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Column: Hero Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-sm shadow-cyan-500/10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="tracking-wider font-semibold">AVAILABLE FOR OPPORTUNITIES</span>
          </div>

          {/* Main Headings */}
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-lg sm:text-xl font-medium text-slate-300 flex items-center gap-2"
            >
              Hi, I'm <span className="text-white font-semibold">Sarathkumar V</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tight leading-[1.08]"
            >
              <span className="text-white block">MERN STACK</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] via-blue-400 to-[#8B5CF6] block drop-shadow-sm">
                DEVELOPER
              </span>
            </motion.h1>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-light"
          >
            Building modern, responsive and scalable web applications with{' '}
            <span className="text-amber-300 font-medium">JavaScript</span>,{' '}
            <span className="text-cyan-300 font-medium">React.js</span>,{' '}
            <span className="text-emerald-300 font-medium">Node.js</span>, and{' '}
            <span className="text-emerald-400 font-medium">MongoDB</span>.
          </motion.p>

          {/* Interactive Tech Stack Icons Strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="space-y-2 pt-1"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>CORE TECH STACK:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {heroTechStack.map((tech) => (
                <div
                  key={tech.key}
                  className="group relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 hover:bg-slate-800 transition-all duration-200 shadow-sm"
                  style={{ cursor: 'default' }}
                >
                  <TechIcon name={tech.key} className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all duration-300 shadow-lg shadow-cyan-400/25 hover:shadow-cyan-400/40 active:scale-95"
              data-cursor="PROJECTS"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={onOpenResume}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-md active:scale-95 shadow-sm"
              data-cursor="RESUME"
            >
              <FileDown className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Download Resume</span>
            </button>
          </motion.div>

          {/* Social Links & Quick Tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex items-center gap-4 pt-3 border-t border-white/5"
          >
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Connect:</span>
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/sarathkumar-V"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 transition-all duration-200"
                aria-label="GitHub Profile"
                data-cursor="GITHUB"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 transition-all duration-200"
                aria-label="LinkedIn Profile"
                data-cursor="LINKEDIN"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 transition-all duration-200"
                aria-label="Email Contact"
                data-cursor="EMAIL"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Highlights Mini Grid */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="grid grid-cols-3 gap-3 pt-2"
          >
            <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 backdrop-blur-sm">
              <div className="text-cyan-400 font-bold text-lg sm:text-xl font-display">100%</div>
              <div className="text-[11px] text-slate-400 font-mono">Responsive UI</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 backdrop-blur-sm">
              <div className="text-indigo-400 font-bold text-lg sm:text-xl font-display">MERN</div>
              <div className="text-[11px] text-slate-400 font-mono">Full Stack</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 backdrop-blur-sm">
              <div className="text-emerald-400 font-bold text-lg sm:text-xl font-display">Production</div>
              <div className="text-[11px] text-slate-400 font-mono">Ready Code</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive Developer Studio & Holographic Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center p-2"
        >
          {/* Ambient Glows */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-purple-600/20 rounded-3xl blur-2xl pointer-events-none" />

          {/* 3D Tilt Developer Card Container */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
              transition: mousePos.x === 0 && mousePos.y === 0 ? 'transform 0.5s ease-out' : 'none'
            }}
            className="w-full max-w-lg relative rounded-2xl bg-[#090d1a]/95 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden"
          >
            {/* Window Header */}
            <div className="px-4 py-3 bg-slate-950/90 border-b border-white/10 flex items-center justify-between">
              {/* Traffic Light Dots */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block shadow-sm"></span>
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm"></span>
                <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block shadow-sm"></span>
              </div>

              {/* Tab Switcher */}
              <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-white/5">
                <button
                  onClick={() => setActiveTab('config')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-all ${
                    activeTab === 'config'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <TechIcon name="javascript" className="w-3 h-3" />
                  <span>developer.js</span>
                </button>

                <button
                  onClick={() => setActiveTab('react')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-all ${
                    activeTab === 'react'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <TechIcon name="react" className="w-3 h-3" />
                  <span>App.jsx</span>
                </button>

                <button
                  onClick={() => setActiveTab('node')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-all ${
                    activeTab === 'node'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <TechIcon name="nodejs" className="w-3 h-3" />
                  <span>server.js</span>
                </button>
              </div>

              {/* Copy Code button */}
              <button
                onClick={copyCode}
                className="p-1.5 rounded-md bg-white/5 hover:bg-white/10 text-slate-400 hover:text-cyan-300 transition-colors"
                title="Copy code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Code Body Content */}
            <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[310px] flex flex-col justify-between overflow-x-auto selection:bg-cyan-500/30">
              <AnimatePresence mode="wait">
                {activeTab === 'config' && (
                  <motion.div
                    key="config"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1.5 text-slate-200"
                  >
                    <div>
                      <span className="text-purple-400">const</span>{' '}
                      <span className="text-cyan-300 font-semibold">developer</span> = {'{'}
                    </div>
                    <div className="pl-4">
                      <span className="text-slate-400">name:</span>{' '}
                      <span className="text-emerald-300">"Sarathkumar V"</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-slate-400">role:</span>{' '}
                      <span className="text-emerald-300">"MERN Stack Developer"</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-slate-400">stack:</span> {'{'}
                    </div>
                    <div className="pl-8 text-slate-300">
                      <span className="text-slate-400">frontend:</span> [<span className="text-cyan-300">"React.js"</span>, <span className="text-sky-300">"Tailwind"</span>],
                    </div>
                    <div className="pl-8 text-slate-300">
                      <span className="text-slate-400">backend:</span> [<span className="text-emerald-400">"Node.js"</span>, <span className="text-slate-200">"Express"</span>],
                    </div>
                    <div className="pl-8 text-slate-300">
                      <span className="text-slate-400">database:</span> [<span className="text-emerald-300">"MongoDB"</span>, <span className="text-blue-300">"MySQL"</span>]
                    </div>
                    <div className="pl-4">{'}'},</div>
                    <div className="pl-4">
                      <span className="text-slate-400">status:</span>{' '}
                      <span className="text-cyan-300 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-500/30">
                        "Available for Hire"
                      </span>
                    </div>
                    <div>{'};'}</div>
                    <div className="pt-2 text-slate-400 text-[11px] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
                      <span className="text-slate-300">Ready to build high-performance products.</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'react' && (
                  <motion.div
                    key="react"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1.5 text-slate-200"
                  >
                    <div>
                      <span className="text-purple-400">import</span> React, {'{'} useState, useEffect {'}'}{' '}
                      <span className="text-purple-400">from</span> <span className="text-emerald-300">'react'</span>;
                    </div>
                    <div className="pt-1">
                      <span className="text-purple-400">export default function</span>{' '}
                      <span className="text-yellow-300">App</span>() {'{'}
                    </div>
                    <div className="pl-4">
                      <span className="text-purple-400">const</span> [projects, setProjects] = <span className="text-cyan-300">useState</span>([]);
                    </div>
                    <div className="pl-4 pt-1">
                      <span className="text-purple-400">return</span> (
                    </div>
                    <div className="pl-8 text-cyan-300">
                      {'<div'} <span className="text-sky-300">className</span>=<span className="text-emerald-300">"mern-portfolio"</span>{'>'}
                    </div>
                    <div className="pl-12 text-slate-300">
                      {'<Hero skills={["React", "Node", "Mongo"]} />'}
                    </div>
                    <div className="pl-12 text-slate-300">
                      {'<Projects data={projects} />'}
                    </div>
                    <div className="pl-8 text-cyan-300">
                      {'</div>'}
                    </div>
                    <div className="pl-4">);</div>
                    <div>{'}'}</div>
                  </motion.div>
                )}

                {activeTab === 'node' && (
                  <motion.div
                    key="node"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1.5 text-slate-200"
                  >
                    <div>
                      <span className="text-purple-400">const</span> express = <span className="text-yellow-300">require</span>(<span className="text-emerald-300">'express'</span>);
                    </div>
                    <div>
                      <span className="text-purple-400">const</span> mongoose = <span className="text-yellow-300">require</span>(<span className="text-emerald-300">'mongoose'</span>);
                    </div>
                    <div>
                      <span className="text-purple-400">const</span> app = <span className="text-cyan-300">express</span>();
                    </div>
                    <div className="pt-1">
                      app.<span className="text-yellow-300">get</span>(<span className="text-emerald-300">'/api/developer'</span>, (req, res) =&gt; {'{'}
                    </div>
                    <div className="pl-4 text-slate-300">
                      res.<span className="text-yellow-300">status</span>(<span className="text-amber-400">200</span>).<span className="text-yellow-300">json</span>({'{'}
                    </div>
                    <div className="pl-8">
                      status: <span className="text-emerald-300">'Ready'</span>,
                    </div>
                    <div className="pl-8">
                      developer: <span className="text-emerald-300">'Sarathkumar V'</span>,
                    </div>
                    <div className="pl-8">
                      endpoints: [<span className="text-cyan-300">'/taxi'</span>, <span className="text-cyan-300">'/tours'</span>]
                    </div>
                    <div className="pl-4">{'}'});</div>
                    <div>{'}'});</div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Status Bar inside Editor */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span className="text-emerald-400">Build Passing (v2.4)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-400">UTF-8</span>
                  <span className="text-cyan-400 font-medium">JavaScript / React</span>
                </div>
              </div>
            </div>

            {/* Floating Glassmorphism Tech Badges with Micro-Animations */}
            {floatingBadges.map((badge) => (
              <motion.div
                key={badge.key}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -6, 0]
                }}
                transition={{
                  scale: { duration: 0.4, delay: badge.delay },
                  opacity: { duration: 0.4, delay: badge.delay },
                  y: {
                    duration: 3 + badge.delay * 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className={`absolute ${badge.pos} z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/15 backdrop-blur-xl shadow-xl hover:scale-110 transition-transform`}
                style={{
                  boxShadow: `0 8px 25px -6px ${badge.color}35`,
                  borderColor: `${badge.color}50`
                }}
              >
                <TechIcon name={badge.key} className="w-4 h-4" />
                <span className="text-[11px] font-mono font-semibold text-white">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
