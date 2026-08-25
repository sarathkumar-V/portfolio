import React from 'react';
import { Mail, ArrowUp, Heart, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#03050c] pt-14 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        {/* Top Tier: Brand, Navigation & Social */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/30 to-indigo-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-display font-black text-base shadow-sm shadow-cyan-500/20">
              SV
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-base">
                SARATHKUMAR V
              </h3>
              <p className="text-xs font-mono text-cyan-400">
                MERN STACK DEVELOPER
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/sarathkumar-V"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
              aria-label="GitHub"
              data-cursor="GITHUB"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="www.linkedin.com/in/sarathkumar-v-1m"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
              aria-label="LinkedIn"
              data-cursor="LINKEDIN"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:sarathkumar.offical.jyt@gmail.com"
              className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
              aria-label="Email"
              data-cursor="EMAIL"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all"
              aria-label="Back to top"
              data-cursor="TOP"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Tier: Copyright & Statement */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span>Building</span>
            <span>•</span>
            <span>Learning</span>
            <span>•</span>
            <span>Creating</span>
          </div>

          <div>
            © 2026 <span className="text-slate-300 font-medium">Sarathkumar V</span>. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
