import React from 'react';
import { ArrowRight, Sparkles, Heart, Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { soundEngine } from '../utils/audio';

interface IntroScreenProps {
  onContinue: () => void;
  recipientName?: string;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onContinue, recipientName }) => {
  const handleStart = () => {
    soundEngine.playSparkleSound();
    soundEngine.toggleMusic(true);
    onContinue();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative px-4 text-center z-10 overflow-hidden">
      {/* Background glowing ambient light orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-pink-500/25 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="glass-card p-8 sm:p-12 md:p-16 rounded-[2.5rem] max-w-lg w-full relative z-10 flex flex-col items-center border border-pink-300/30 shadow-[0_20px_60px_rgba(219,39,119,0.25)]"
      >
        {/* Top Floating Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-pink-400/40 text-pink-200 text-xs sm:text-sm font-medium mb-8 shadow-inner"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
          <span>A Surprise Created Just For You</span>
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400/40" />
        </motion.div>

        {/* Gift Box Animated */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6 relative"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-pink-500/30 via-purple-500/30 to-amber-300/20 border border-pink-300/50 flex items-center justify-center text-pink-200 shadow-[0_0_30px_rgba(236,72,153,0.4)]">
            <Gift className="w-10 h-10 sm:w-12 sm:h-12 text-pink-300" />
          </div>
        </motion.div>

        {/* Main Text Prompt */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif-display text-white font-bold leading-snug tracking-tight mb-4 text-shadow-sm">
          Hey {recipientName ? recipientName : ''}...
          <span className="block font-handwriting text-4xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300 font-normal mt-2">
            I have something special for you 💖
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base font-light mb-10 max-w-xs sm:max-w-sm">
          Tap the glowing arrow below to begin your birthday surprise experience.
        </p>

        {/* Glowing Animated Arrow Button */}
        <motion.button
          onClick={handleStart}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex items-center justify-center p-0.5 mb-2 overflow-hidden rounded-full font-medium shadow-[0_0_25px_rgba(236,72,153,0.6)] focus:outline-none"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-amber-400 group-hover:from-pink-400 group-hover:to-amber-300 animate-pulse" />
          <span className="relative px-8 py-4 transition-all ease-in duration-75 bg-slate-950/90 rounded-full group-hover:bg-opacity-0 flex items-center gap-3 text-white text-base sm:text-lg font-semibold tracking-wide">
            <span>Open Surprise</span>
            <div className="w-9 h-9 rounded-full bg-pink-500/30 border border-pink-300/50 flex items-center justify-center group-hover:bg-pink-500 group-hover:text-white transition-all shadow-inner">
              <ArrowRight className="w-5 h-5 text-pink-200 group-hover:text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
          </span>
        </motion.button>

        <span className="text-[11px] text-pink-300/70 mt-4 tracking-wider uppercase">
          Tap anywhere to start with sound 🎵
        </span>
      </motion.div>
    </div>
  );
};
