import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Rocket, BookOpen, CheckCircle, Sparkles } from 'lucide-react';
import CanvasContainer from './3d/CanvasContainer';
import FloatingObjects from './3d/FloatingObjects';

export default function About() {
  const cards = [
    {
      number: '01',
      title: 'Computer Science Graduate',
      subtitle: 'Government Arts & Science College, Kallakurichi',
      description: 'Solid foundation in algorithms, data structures, and computer science core principles.',
      icon: GraduationCap,
      accent: 'border-cyan-500/30 text-cyan-400',
      bgGlow: 'from-cyan-500/10'
    },
    {
      number: '02',
      title: 'MERN Stack Developer',
      subtitle: 'Specialized in Modern Web Tech',
      description: 'Proficient in crafting end-to-end applications with MongoDB, Express.js, React.js, and Node.js.',
      icon: Code,
      accent: 'border-indigo-500/30 text-indigo-400',
      bgGlow: 'from-indigo-500/10'
    },
    {
      number: '03',
      title: 'Real-world Projects',
      subtitle: 'Production Mindset',
      description: 'Building practical solutions like on-demand taxi systems and interactive travel platforms.',
      icon: Rocket,
      accent: 'border-emerald-500/30 text-emerald-400',
      bgGlow: 'from-emerald-500/10'
    },
    {
      number: '04',
      title: 'Continuous Learner',
      subtitle: 'Driven by Tech Evolution',
      description: 'Constantly exploring new frontend paradigms, 3D interactive graphics, and performance optimization.',
      icon: BookOpen,
      accent: 'border-purple-500/30 text-purple-400',
      bgGlow: 'from-purple-500/10'
    }
  ];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050816]/70">
      {/* Ambient background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BACKGROUND & IDENTITY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            ABOUT ME
          </h2>
        </div>

        {/* Top Split: Statement & 3D Crystal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Main Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 space-y-6"
          >
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-cyan-200 leading-tight">
              I build things for the web.
            </h3>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              I am a <span className="text-white font-medium">B.Sc Computer Science graduate</span> and aspiring{' '}
              <span className="text-cyan-300 font-medium">MERN Stack Developer</span> passionate about building modern web applications. I enjoy solving problems, learning new technologies and turning ideas into practical products.
            </p>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-light">
              My engineering approach prioritizes clean code structure, responsive UI ergonomics, seamless API communication, and scalable database schemas. Whether designing interactive user journeys or structuring robust backend systems, I strive for visual elegance and technical precision.
            </p>
          </motion.div>

          {/* Floating 3D Geometric Crystal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 h-64 sm:h-72 relative flex items-center justify-center"
          >
            <CanvasContainer
              className="w-full h-full"
              camera={{ position: [0, 0, 3.8], fov: 45 }}
            >
              <FloatingObjects />
            </CanvasContainer>
          </motion.div>
        </div>

        {/* 4 Glass Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative group p-6 rounded-2xl bg-gradient-to-b ${card.bgGlow} to-slate-900/40 border border-white/10 hover:${card.accent} backdrop-blur-xl transition-all duration-300 shadow-lg`}
              >
                {/* Top Row: Number & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono font-bold text-white/20 group-hover:text-white/40 transition-colors">
                    {card.number}
                  </span>
                  <div className={`p-2.5 rounded-xl bg-slate-900/80 border border-white/10 ${card.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-1.5">
                  <h4 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs font-mono text-cyan-400/80">
                    {card.subtitle}
                  </p>
                  <p className="text-xs text-slate-400 pt-2 leading-relaxed font-light">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
