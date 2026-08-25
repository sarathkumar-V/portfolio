import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Database, Wrench, Sparkles, CheckCircle2, RotateCw } from 'lucide-react';
import CanvasContainer from './3d/CanvasContainer';
import TechOrbit from './3d/TechOrbit';
import TechIcon from './TechIcon';
import { skillCategories, orbitSkills } from '../data/skills';

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(orbitSkills[0]); // default React.js

  const categoryIcons = [Layers, Cpu, Database, Wrench];

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300">
              <Cpu className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES & TOOLS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              TECH STACK & SKILLS
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md font-light">
            Interactive 3D constellation of my daily technical ecosystem. Drag or hover the sphere to inspect frameworks, libraries and runtimes.
          </p>
        </div>

        {/* 3D Tech Orbit Experience with Dynamic Focus Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-950/40 rounded-3xl border border-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          {/* Left/Center: Interactive 3D Sphere Orbit */}
          <div className="lg:col-span-8 h-[360px] sm:h-[440px] relative">
            <CanvasContainer
              className="w-full h-full cursor-grab active:cursor-grabbing"
              camera={{ position: [0, 0, 5.8], fov: 45 }}
            >
              <TechOrbit
                selectedSkill={selectedSkill}
                onSelectSkill={(skill) => setSelectedSkill(skill)}
              />
            </CanvasContainer>

            {/* Orbit Instructions overlay */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2 text-[11px] font-mono text-slate-400 bg-slate-900/80 px-3 py-1 rounded-lg border border-white/5 backdrop-blur-md pointer-events-none">
              <RotateCw className="w-3 h-3 text-cyan-400 animate-spin-slow" />
              <span>Drag to rotate 3D constellation • Click or hover node to inspect</span>
            </div>
          </div>

          {/* Right: Active Inspected Tech Highlight Card */}
          <div className="lg:col-span-4 space-y-4">
            <AnimatePresence mode="wait">
              {selectedSkill && (
                <motion.div
                  key={selectedSkill.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border space-y-4 shadow-xl backdrop-blur-md"
                  style={{
                    borderColor: `${selectedSkill.color || '#00D9FF'}40`,
                    boxShadow: `0 10px 30px -10px ${selectedSkill.color || '#00D9FF'}25`
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2.5 rounded-xl border flex items-center justify-center shadow-lg"
                        style={{
                          backgroundColor: `${selectedSkill.color}18`,
                          borderColor: `${selectedSkill.color}50`,
                          boxShadow: `0 0 16px -2px ${selectedSkill.color}35`
                        }}
                      >
                        <TechIcon name={selectedSkill.iconKey || selectedSkill.id} className="w-7 h-7" />
                      </div>
                      <div>
                        <span
                          className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${selectedSkill.color}20`,
                            color: selectedSkill.color,
                            border: `1px solid ${selectedSkill.color}40`
                          }}
                        >
                          {selectedSkill.tag}
                        </span>
                      </div>
                    </div>
                    <span
                      className="w-2.5 h-2.5 rounded-full animate-pulse"
                      style={{ backgroundColor: selectedSkill.color, boxShadow: `0 0 8px ${selectedSkill.color}` }}
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl font-display font-bold text-white flex items-center gap-2">
                      {selectedSkill.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      "{selectedSkill.description}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Ecosystem Standard</span>
                    <span className="font-semibold" style={{ color: selectedSkill.color || '#00D9FF' }}>Production Ready</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Skill Cloud Chips */}
            <div className="space-y-2">
              <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Quick Select Node:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {orbitSkills.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSkill(s)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all duration-200 border ${
                      selectedSkill?.id === s.id
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-sm shadow-cyan-400/20'
                        : 'bg-slate-900/50 text-slate-400 border-white/5 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <TechIcon name={s.iconKey || s.id} className="w-3.5 h-3.5" />
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Categorized Skills Deep-Dive */}
        <div className="space-y-8 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                Skill Proficiency & Architecture
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-1">
                Detailed stack breakdown across client, server, database, and tooling layers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((cat, catIndex) => {
              const Icon = categoryIcons[catIndex] || Layers;
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                  className="p-6 rounded-2xl bg-slate-900/40 border border-white/10 backdrop-blur-md space-y-6 hover:border-cyan-500/30 transition-all duration-300 group shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-white">
                        {cat.title}
                      </h4>
                      <p className="text-xs text-slate-400">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="space-y-2 p-3 rounded-xl bg-slate-950/60 border border-white/5 hover:border-cyan-500/30 hover:bg-slate-900/60 transition-all duration-200 group/item"
                      >
                        <div className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-2.5 font-medium text-slate-200">
                            <div
                              className="p-1.5 rounded-lg bg-slate-900/90 border flex items-center justify-center shadow-inner group-hover/item:scale-105 transition-transform shrink-0"
                              style={{
                                borderColor: `${skill.color || '#00D9FF'}40`,
                                backgroundColor: `${skill.color || '#00D9FF'}12`,
                                boxShadow: `0 0 12px -3px ${skill.color || '#00D9FF'}25`
                              }}
                            >
                              <TechIcon name={skill.iconKey || skill.name} className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-semibold text-white group-hover/item:text-cyan-300 transition-colors">
                              {skill.name}
                            </span>
                          </div>
                          <span
                            className="font-mono font-bold text-xs px-2 py-0.5 rounded-md"
                            style={{
                              color: skill.color || '#00D9FF',
                              backgroundColor: `${skill.color || '#00D9FF'}15`,
                              border: `1px solid ${skill.color || '#00D9FF'}30`
                            }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, #00D9FF 0%, ${skill.color || '#6366F1'} 100%)`
                            }}
                          />
                        </div>
                        <p className="text-[11px] text-slate-400 font-light pt-0.5 leading-relaxed">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
