import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, GitCommit, GitPullRequest, Star, ExternalLink, Flame, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import CanvasContainer from './3d/CanvasContainer';
import GithubCube from './3d/GithubCube';

export default function Github() {
  // Simulated rich GitHub contribution grid
  const daysInYear = 52 * 7;
  const contributionGrid = Array.from({ length: 52 }, (_, weekIndex) =>
    Array.from({ length: 7 }, (_, dayIndex) => {
      const level = Math.random() > 0.4 ? Math.floor(Math.random() * 4) + 1 : 0;
      return level;
    })
  );

  const stats = [
    { label: 'Public Repositories', value: '15+', icon: GitBranch },
    { label: 'MERN Code Commits', value: '450+', icon: GitCommit },
    { label: 'Primary Languages', value: 'JS / React', icon: Flame },
    { label: 'Profile Rating', value: 'Active', icon: Star }
  ];

  const featuredRepos = [
    {
      name: 'navi-drop-taxi',
      desc: 'Full-stack on-demand taxi booking application with real-time fare pricing engine and driver assignment.',
      tech: 'React • Node.js • Tailwind',
      stars: 12,
      forks: 4,
      link: 'https://github.com/sarathkumar-V'
    },
    {
      name: 'sj-tours-and-travels',
      desc: 'Responsive tourism web platform for travel packages, holiday destinations, and user reservations.',
      tech: 'JavaScript • CSS3 • Bootstrap',
      stars: 8,
      forks: 2,
      link: 'https://github.com/sarathkumar-V'
    },
    {
      name: 'react-todo-suite',
      desc: 'Modular task management application with persistent local store, priority filters, and custom hooks.',
      tech: 'React.js • LocalStorage',
      stars: 6,
      forks: 1,
      link: 'https://github.com/sarathkumar-V'
    }
  ];

  const getHeatmapColor = (level) => {
    switch (level) {
      case 1:
        return 'bg-emerald-950/80 border-emerald-800/40';
      case 2:
        return 'bg-emerald-700/80 border-emerald-600/50';
      case 3:
        return 'bg-emerald-500 border-emerald-400';
      case 4:
        return 'bg-cyan-400 border-cyan-300 shadow-[0_0_8px_#00d9ff]';
      default:
        return 'bg-slate-900/60 border-white/5';
    }
  };

  return (
    <section id="github" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050816]/70">
      {/* 3D Hologram Cube in Background */}
      <div className="absolute right-10 top-1/4 w-80 h-80 opacity-30 sm:opacity-50 pointer-events-none z-0">
        <CanvasContainer
          className="w-full h-full"
          camera={{ position: [0, 0, 4.5], fov: 45 }}
        >
          <GithubCube />
        </CanvasContainer>
      </div>

      <div className="max-w-7xl mx-auto space-y-14 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300">
              <FaGithub className="w-3.5 h-3.5" />
              <span>OPEN SOURCE & REPOSITORIES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              CODE. BUILD. LEARN. REPEAT.
            </h2>
          </div>

          <a
            href="https://github.com/sarathkumar-V"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-md shadow-md active:scale-95 self-start md:self-auto"
            data-cursor="GITHUB"
          >
            <FaGithub className="w-4 h-4 text-cyan-400" />
            <span>Visit @sarathkumar-V</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-5 rounded-2xl bg-slate-900/40 border border-white/10 backdrop-blur-md space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">{stat.label}</span>
                  <Icon className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-2xl font-display font-bold text-white">
                  {stat.value}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contribution Graph Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-8 rounded-3xl bg-slate-900/50 border border-white/10 backdrop-blur-xl shadow-xl space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <GitCommit className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-semibold text-white">Activity Heatmap</h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span>Less</span>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-slate-900/60 border border-white/5 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded bg-emerald-950/80 border border-emerald-800/40 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded bg-emerald-700/80 border border-emerald-600/50 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded bg-emerald-500 border border-emerald-400 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded bg-cyan-400 border border-cyan-300 inline-block"></span>
              </div>
              <span>More</span>
            </div>
          </div>

          {/* Grid of Weeks */}
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-1 min-w-[720px] justify-between">
              {contributionGrid.map((week, wIndex) => (
                <div key={wIndex} className="flex flex-col gap-1">
                  {week.map((level, dIndex) => (
                    <div
                      key={dIndex}
                      className={`w-3 h-3 rounded-[3px] border ${getHeatmapColor(level)} transition-colors duration-150`}
                      title={`Activity Level: ${level}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredRepos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-6 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-cyan-400/40 backdrop-blur-md transition-all duration-300 flex flex-col justify-between space-y-4 group shadow-lg"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-cyan-400" />
                    <span className="font-semibold text-white group-hover:text-cyan-300 transition-colors text-sm font-mono">
                      {repo.name}
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {repo.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-cyan-400/90">{repo.tech}</span>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400" />
                    <span>{repo.stars}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitPullRequest className="w-3 h-3 text-slate-400" />
                    <span>{repo.forks}</span>
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
