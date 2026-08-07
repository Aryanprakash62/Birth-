import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Sparkles, Cake, Smile, Star, Gift, Compass, Sun, Flower2, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundEngine } from '../utils/audio';

interface MemoryPagesProps {
  onComplete: () => void;
  recipientName?: string;
  customMessages?: string[];
}

const DEFAULT_MESSAGES = [
  {
    title: "Happy Birthday! 🎂✨",
    body: "Today is all about celebrating you! Wishing you a day filled with laughter, love, sweet surprises, and unforgettable moments.",
    icon: Cake,
    gradient: "from-pink-500/20 via-purple-500/10 to-rose-500/20",
    accent: "text-pink-300",
    border: "border-pink-400/40",
  },
  {
    title: "I hope your smile always stays the same. 😊",
    body: "Your genuine smile brings light into any room. Never let anything take away that beautiful radiance you share with the world.",
    icon: Smile,
    gradient: "from-purple-500/20 via-pink-500/10 to-amber-500/20",
    accent: "text-amber-300",
    border: "border-amber-400/40",
  },
  {
    title: "May all your dreams come true. 🌟",
    body: "Every single ambition, desire, and wish you hold in your heart — may this new chapter bring them closer to reality.",
    icon: Star,
    gradient: "from-amber-500/20 via-purple-500/10 to-pink-500/20",
    accent: "text-amber-200",
    border: "border-amber-300/40",
  },
  {
    title: "You deserve lots of happiness. 💖",
    body: "May happiness find you in every small moment — in morning sunlight, warm conversations, and peaceful evenings.",
    icon: Heart,
    gradient: "from-rose-500/20 via-pink-500/10 to-purple-500/20",
    accent: "text-rose-300",
    border: "border-rose-400/40",
  },
  {
    title: "Thank you for being an amazing person. 🌺",
    body: "Your kindness, grace, and presence make the world a gentler and warmer place. Thank you for simply being who you are.",
    icon: Flower2,
    gradient: "from-pink-500/20 via-purple-500/20 to-pink-500/10",
    accent: "text-pink-300",
    border: "border-pink-300/40",
  },
  {
    title: "I wish today becomes your happiest day. 🎁",
    body: "May today be surrounded by joy, sweet treats, lovely messages, and the warmth of everyone who cares about you.",
    icon: Gift,
    gradient: "from-purple-500/20 via-pink-500/20 to-amber-500/10",
    accent: "text-purple-300",
    border: "border-purple-400/40",
  },
  {
    title: "Keep smiling always. ☀️",
    body: "Through every season of life, hold onto your hope and warmth. Keep spreading positivity wherever you go.",
    icon: Sun,
    gradient: "from-amber-500/20 via-pink-500/10 to-rose-500/20",
    accent: "text-amber-300",
    border: "border-amber-400/40",
  },
  {
    title: "Sorry if I ever made you uncomfortable. 🙏",
    body: "It was never my intention. I genuinely value you and always wish for your absolute peace of mind and comfort.",
    icon: HeartHandshake,
    gradient: "from-purple-500/20 via-slate-500/10 to-pink-500/20",
    accent: "text-purple-200",
    border: "border-purple-300/40",
  },
  {
    title: "I respect you as a wonderful person. 🤍",
    body: "I never followed you with any GF/BF intention. I simply respect and admire you as an extraordinarily good person.",
    icon: Compass,
    gradient: "from-slate-500/20 via-pink-500/10 to-purple-500/20",
    accent: "text-pink-200",
    border: "border-pink-300/40",
  },
  {
    title: "Have a wonderful birthday & beautiful future! ❤️",
    body: "Wishing you a life full of success, health, prosperity, and endless reasons to celebrate. Happy Birthday once again!",
    icon: Sparkles,
    gradient: "from-pink-500/30 via-purple-500/20 to-amber-400/20",
    accent: "text-amber-300",
    border: "border-pink-400/50",
  },
];

export const MemoryPages: React.FC<MemoryPagesProps> = ({
  onComplete,
  recipientName,
  customMessages,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const messages = customMessages && customMessages.length === 10
    ? DEFAULT_MESSAGES.map((msg, idx) => ({
        ...msg,
        title: customMessages[idx] || msg.title,
      }))
    : DEFAULT_MESSAGES;

  const currentMsg = messages[currentIndex];
  const IconComponent = currentMsg.icon;

  const handleNext = () => {
    soundEngine.playSparkleSound();
    if (currentIndex < messages.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    soundEngine.playSparkleSound();
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative px-4 py-8 z-10 select-none">
      {/* Background ambient glow */}
      <div className="absolute w-80 h-80 bg-pink-500/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-lg flex flex-col items-center">
        {/* Progress Header */}
        <div className="w-full flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-pink-300/80 px-3 py-1 rounded-full glass-panel border border-pink-400/30">
              Card {currentIndex + 1} of {messages.length}
            </span>
            {recipientName && (
              <span className="text-xs font-serif-display text-pink-200/90 font-medium hidden sm:inline">
                For {recipientName}
              </span>
            )}
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5">
            {messages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'w-6 bg-pink-400 shadow-[0_0_8px_rgba(236,72,153,0.8)]'
                    : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
                title={`Go to page ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Animated Card Display */}
        <div className="w-full min-h-[380px] sm:min-h-[420px] relative flex items-center justify-center">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className={`w-full glass-card p-8 sm:p-10 rounded-[2.5rem] border ${currentMsg.border} bg-gradient-to-b ${currentMsg.gradient} shadow-[0_15px_50px_rgba(219,39,119,0.25)] flex flex-col items-center text-center justify-between relative overflow-hidden`}
            >
              {/* Floating Hearts background decor inside card */}
              <div className="absolute top-4 right-6 text-pink-300/20 animate-pulse">
                <Heart className="w-10 h-10" />
              </div>
              <div className="absolute bottom-6 left-6 text-purple-300/20 animate-bounce">
                <Sparkles className="w-8 h-8" />
              </div>

              {/* Icon Header */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl glass-panel border border-white/20 flex items-center justify-center mb-6 text-pink-200 shadow-inner">
                <IconComponent className={`w-8 h-8 sm:w-10 sm:h-10 ${currentMsg.accent}`} />
              </div>

              {/* Card Title */}
              <h2 className="text-2xl sm:text-3xl font-serif-display font-bold text-white mb-4 leading-tight">
                {currentMsg.title}
              </h2>

              {/* Card Body Message */}
              <p className="text-slate-200 text-sm sm:text-base font-light leading-relaxed mb-6 max-w-sm">
                {currentMsg.body}
              </p>

              {/* Page indicator footnote */}
              <div className="flex items-center gap-1 text-xs text-pink-300/70 font-handwriting text-lg">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/50 inline" />
                <span>Page {currentIndex + 1}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons Footer */}
        <div className="w-full flex items-center justify-between mt-8 px-2 gap-4">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`glass-button px-5 py-3 rounded-2xl flex items-center gap-2 text-sm font-medium ${
              currentIndex === 0
                ? 'opacity-40 cursor-not-allowed hover:transform-none'
                : 'text-white'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            className="glass-button-gold px-7 py-3 rounded-2xl flex items-center gap-2 text-sm font-semibold text-slate-950 shadow-lg"
          >
            <span>{currentIndex === messages.length - 1 ? 'Go to Mini Game 🎈' : 'Next Message'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
