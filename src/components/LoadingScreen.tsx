import React, { useEffect, useState } from 'react';
import { Gift, Sparkles, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-xl px-4">
      {/* Glowing background halo */}
      <div className="absolute w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute w-60 h-60 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass-card p-8 md:p-12 rounded-3xl max-w-sm w-full text-center relative z-10 flex flex-col items-center shadow-2xl border border-pink-300/30"
      >
        {/* Animated Gift box icon */}
        <div className="relative mb-6">
          <motion.div
            animate={{ rotate: [0, -5, 5, -5, 0], y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-2xl glass-panel flex items-center justify-center border border-pink-400/40 text-pink-300 shadow-[0_0_25px_rgba(236,72,153,0.4)]"
          >
            <Gift className="w-10 h-10 text-pink-300" />
          </motion.div>
          <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-300 animate-bounce" />
          <Heart className="absolute -bottom-1 -left-2 w-5 h-5 text-rose-400 animate-pulse" />
        </div>

        <h2 className="text-2xl font-serif-display text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-pink-100 to-purple-200 mb-2 font-bold tracking-wide">
          Preparing Your Gift...
        </h2>
        <p className="text-xs text-pink-200/70 mb-6 font-light">
          Unwrapping something special crafted with love 💖
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-slate-900/80 rounded-full h-3 border border-pink-500/20 overflow-hidden relative mb-2">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-amber-400 rounded-full shadow-[0_0_12px_rgba(236,72,153,0.8)]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.2 }}
          />
        </div>

        <div className="flex justify-between w-full text-[11px] text-pink-300/80 font-mono">
          <span>Loading magic...</span>
          <span>{Math.min(100, progress)}%</span>
        </div>
      </motion.div>
    </div>
  );
};
