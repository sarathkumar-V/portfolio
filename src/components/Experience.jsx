import React from 'react';
import { motion } from 'framer-motion';
import { Milestone, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { journeySteps } from '../data/journey';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300">
            <Milestone className="w-3.5 h-3.5" />
            <span>PROGRESSION & MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            MY JOURNEY
          </h2>
          <p className="text-sm text-slate-400 max-w-lg font-light">
            From foundational Computer Science education to advanced full-stack web engineering.
          </p>
        </div>

        {/* Futuristic Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-12">
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-600 opacity-40" />

          {journeySteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Node Ring */}
              <div
                className="absolute -left-[31px] sm:-left-[39px] top-6 w-7 h-7 rounded-full bg-[#050816] border-2 flex items-center justify-center transition-all duration-300 shadow-md group-hover:scale-125"
                style={{
                  borderColor: step.glowColor,
                  boxShadow: `0 0 15px ${step.glowColor}50`
                }}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: step.glowColor }}
                />
              </div>

              {/* Step Card Content */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/50 border border-white/10 group-hover:border-cyan-500/30 backdrop-blur-xl transition-all duration-300 shadow-xl space-y-4">
                {/* Top Info Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${step.glowColor}15`,
                        color: step.glowColor,
                        border: `1px solid ${step.glowColor}40`
                      }}
                    >
                      {step.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Step {step.step} • {step.period}
                    </span>
                  </div>
                </div>

                {/* Title & Institution */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-cyan-400/90 mt-1">
                    {step.institution}
                  </p>
                </div>

                {/* Summary */}
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {step.summary}
                </p>

                {/* Bullet Points */}
                <div className="space-y-1.5 pt-2 border-t border-white/5">
                  {step.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-400">
                      <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
