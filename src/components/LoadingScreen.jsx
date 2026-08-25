import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0); // 0: SV, 1: SARATHKUMAR V

  useEffect(() => {
    // Stage 1: SV logo appears
    const stageTimer = setTimeout(() => {
      setStage(1);
    }, 600);

    // Fast progress increment up to 100% in ~1.4s
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete?.();
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 8);
      });
    }, 90);

    return () => {
      clearTimeout(stageTimer);
      clearInterval(interval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-white"
    >
      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

      <div className="relative z-10 flex flex-col items-center space-y-6">
        {/* Monogram Box */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-20 h-20 rounded-2xl bg-slate-900/90 border border-cyan-500/40 flex items-center justify-center shadow-xl shadow-cyan-500/20"
        >
          <span className="text-2xl font-display font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
            SV
          </span>
          <div className="absolute inset-0 rounded-2xl border border-cyan-400/30 animate-ping opacity-25"></div>
        </motion.div>

        {/* Text Reveal */}
        <div className="text-center space-y-1">
          <AnimatePresence mode="wait">
            {stage === 0 ? (
              <motion.p
                key="loading-tag"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-xs font-mono tracking-widest text-cyan-400 uppercase"
              >
                INITIALIZING PORTFOLIO
              </motion.p>
            ) : (
              <motion.div
                key="name-tag"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-0.5"
              >
                <h1 className="text-lg font-display font-bold tracking-widest text-white uppercase">
                  SARATHKUMAR V
                </h1>
                <p className="text-xs font-mono text-cyan-400/80 tracking-wider">
                  MERN STACK DEVELOPER
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Bar & Counter */}
        <div className="w-56 space-y-2">
          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden border border-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
            <span>EXPERIENCE LOADING</span>
            <span className="text-cyan-400 font-semibold">{Math.min(progress, 100)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
