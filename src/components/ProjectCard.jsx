import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import TechIcon from './TechIcon';

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -8; // Max 8 deg
    const rY = ((x - centerX) / centerX) * 8;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out'
      }}
      className={`group relative rounded-3xl bg-slate-900/60 border ${
        isHovered ? 'border-cyan-400/50 shadow-2xl shadow-cyan-500/20' : 'border-white/10 shadow-xl'
      } backdrop-blur-xl p-6 sm:p-8 overflow-hidden transition-all duration-300`}
    >
      {/* Background Soft Glow */}
      <div
        className="absolute -top-32 -right-32 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity duration-300"
        style={{ backgroundColor: project.accentColor }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Project Info & Actions */}
        <div className="lg:col-span-6 space-y-5">
          {/* Top Tag & Category */}
          <div className="flex items-center gap-3">
            <span
              className="px-3 py-1 rounded-full text-xs font-mono font-semibold"
              style={{
                backgroundColor: `${project.accentColor}15`,
                color: project.accentColor,
                border: `1px solid ${project.accentColor}40`
              }}
            >
              {project.category}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Project 0{project.id}
            </span>
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-slate-400 mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-300 leading-relaxed font-light">
            {project.desc}
          </p>

          {/* Key Feature Bullets */}
          {project.features && (
            <div className="space-y-2 pt-1">
              {project.features.map((feat, fIndex) => (
                <div key={fIndex} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono text-slate-300 bg-slate-950/80 border border-white/10"
              >
                <TechIcon name={t} className="w-3.5 h-3.5" />
                <span>{t}</span>
              </span>
            ))}
          </div>

          {/* Metrics Strip */}
          {project.metrics && (
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
              {project.metrics.map((m, mIndex) => (
                <div key={mIndex} className="p-2 rounded-lg bg-slate-950/50 border border-white/5 text-center">
                  <div className="text-xs font-bold text-cyan-400 font-mono">{m.value}</div>
                  <div className="text-[10px] text-slate-400">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Action Links */}
          <div className="flex items-center gap-3 pt-4">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-all duration-200 shadow-md shadow-cyan-400/20 active:scale-95"
              data-cursor="VIEW DEMO"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200 active:scale-95"
              data-cursor="SOURCE"
            >
              <FaGithub className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </a>
          </div>
        </div>

        {/* Right Column: 3D Browser Mockup UI Preview */}
        <div className="lg:col-span-6 relative">
          <div
            className={`rounded-2xl border border-white/15 bg-gradient-to-br ${project.mockup.previewTheme} shadow-2xl overflow-hidden transition-all duration-500`}
            style={{
              transform: isHovered ? 'translateZ(30px) scale(1.02)' : 'translateZ(0px)',
              transition: 'transform 0.3s ease-out'
            }}
          >
            {/* Browser Window Header */}
            <div className="px-4 py-2.5 bg-slate-950/90 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              </div>
              <div className="px-3 py-0.5 rounded-md bg-slate-900 border border-white/10 text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>{project.mockup.header}</span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400">
                {project.mockup.badge}
              </span>
            </div>

            {/* Mockup Canvas Screen Content */}
            <div className="p-6 sm:p-8 min-h-[260px] sm:min-h-[300px] flex flex-col justify-between relative overflow-hidden backdrop-blur-sm">
              {/* Decorative dynamic app layout simulation */}
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      {project.title} Interface
                    </span>
                    <p className="text-[11px] text-slate-300">
                      MERN Component Architecture • Live View
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono">
                    200 OK
                  </span>
                </div>

                {/* Simulated UI App Cards */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-1.5">
                    <div className="w-6 h-1 bg-cyan-400 rounded-full"></div>
                    <div className="text-xs font-semibold text-white">Interactive Modules</div>
                    <div className="text-[10px] text-slate-400">Real-time state & responsive data feeds</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-1.5">
                    <div className="w-6 h-1 bg-indigo-400 rounded-full"></div>
                    <div className="text-xs font-semibold text-white">Optimized API</div>
                    <div className="text-[10px] text-slate-400">Express & MongoDB endpoints</div>
                  </div>
                </div>

                {/* Code / Workflow snippet preview */}
                <div className="p-3 rounded-xl bg-slate-950/80 border border-white/5 font-mono text-[10px] text-slate-300 space-y-1">
                  <div className="text-cyan-400">const response = await fetch('/api/{project.id}');</div>
                  <div className="text-emerald-300">dispatch({'{'} type: 'LOAD_SUCCESS', payload {'}'});</div>
                </div>
              </div>

              {/* Bottom Quick Bar */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400 relative z-10">
                <span>Frontend: React & Tailwind</span>
                <span className="text-cyan-400">Interactive 3D Perspective</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
