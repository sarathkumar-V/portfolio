import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, Sparkles, LayoutGrid, Layers, Code } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'Frontend', 'React App'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()) || filter.toLowerCase().includes(p.category.toLowerCase()));

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050816]/80">
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>PRODUCTION & APPLIED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              SELECTED PROJECTS
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 bg-slate-950/60 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                  filter === cat
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-sm shadow-cyan-400/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards List */}
        <div className="space-y-8">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom GitHub Prompt */}
        <div className="pt-6 text-center">
          <div className="inline-flex items-center gap-3 p-4 rounded-2xl bg-slate-900/40 border border-white/10 backdrop-blur-md text-xs sm:text-sm text-slate-300">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Looking for more specialized code repositories & experiments?</span>
            <a
              href="https://github.com/sarathkumar-V"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 font-semibold hover:underline ml-1"
            >
              Explore GitHub Profile →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
