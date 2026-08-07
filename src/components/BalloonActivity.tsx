import React, { useState, useEffect } from 'react';
import { Sparkles, Trophy, ArrowRight, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/audio';

interface BalloonActivityProps {
  onComplete: () => void;
}

interface BalloonItem {
  id: number;
  x: number; // percentage
  y: number; // percentage
  size: number;
  color: string;
  popped: boolean;
  stringLength: number;
}

const BALLOON_COLORS = [
  'from-pink-500 to-rose-400',
  'from-purple-500 to-indigo-400',
  'from-amber-400 to-yellow-300',
  'from-rose-400 to-pink-300',
  'from-purple-400 to-fuchsia-300',
  'from-sky-400 to-blue-300',
  'from-emerald-400 to-teal-300',
  'from-amber-500 to-orange-400',
];

export const BalloonActivity: React.FC<BalloonActivityProps> = ({ onComplete }) => {
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [popEffects, setPopEffects] = useState<{ id: number; x: number; y: number; color: string }[]>([]);
  const TOTAL_BALLOONS = 10;

  const initBalloons = () => {
    const items: BalloonItem[] = [];
    for (let i = 0; i < TOTAL_BALLOONS; i++) {
      items.push({
        id: i,
        x: 10 + (i % 5) * 18 + Math.random() * 8,
        y: 15 + Math.floor(i / 5) * 38 + Math.random() * 10,
        size: Math.floor(Math.random() * 20) + 65, // 65px - 85px
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        popped: false,
        stringLength: Math.floor(Math.random() * 25) + 35,
      });
    }
    setBalloons(items);
    setPoppedCount(0);
  };

  useEffect(() => {
    initBalloons();
  }, []);

  const popBalloon = (id: number, e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();

    soundEngine.playPopSound();

    // Trigger pop visual particles
    const rect = e.currentTarget.getBoundingClientRect();
    const effect = {
      id: Date.now() + Math.random(),
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      color: '#f472b6',
    };
    setPopEffects((prev) => [...prev, effect]);

    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b))
    );

    const newPoppedCount = poppedCount + 1;
    setPoppedCount(newPoppedCount);

    if (newPoppedCount === TOTAL_BALLOONS) {
      soundEngine.playSparkleSound();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const isAllPopped = poppedCount === TOTAL_BALLOONS;

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between relative px-4 py-8 z-10 select-none overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="w-full max-w-lg flex flex-col items-center text-center z-20 mb-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-pink-400/30 text-pink-200 text-xs font-medium mb-3">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Mini Game Time!</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif-display font-bold text-white mb-2">
          Pop the Balloons 🎈
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm font-light">
          Tap or click on each balloon to pop them all! ({poppedCount}/{TOTAL_BALLOONS})
        </p>

        {/* Progress bar */}
        <div className="w-full max-w-xs bg-slate-900/80 rounded-full h-2.5 mt-3 border border-pink-500/20 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-pink-500 to-amber-400 transition-all duration-300"
            style={{ width: `${(poppedCount / TOTAL_BALLOONS) * 100}%` }}
          />
        </div>
      </div>

      {/* Balloon Floating Field */}
      <div className="w-full max-w-2xl h-[55vh] relative flex items-center justify-center my-auto z-20">
        {balloons.map((b) => (
          <AnimatePresence key={b.id}>
            {!b.popped && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  y: [0, -15, 0],
                  rotate: [-3, 3, -3],
                }}
                exit={{ scale: 1.4, opacity: 0 }}
                transition={{
                  y: { repeat: Infinity, duration: 3 + (b.id % 3), ease: 'easeInOut' },
                  rotate: { repeat: Infinity, duration: 4 + (b.id % 2), ease: 'easeInOut' },
                  scale: { duration: 0.3 },
                }}
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                  width: `${b.size}px`,
                  height: `${b.size * 1.2}px`,
                }}
                onClick={(e) => popBalloon(b.id, e)}
                className="absolute cursor-pointer flex flex-col items-center group active:scale-95 transition-transform"
              >
                {/* Balloon Body */}
                <div
                  className={`w-full h-full rounded-[50%_50%_50%_50%_/_40%_40%_60%_60%] bg-gradient-to-tr ${b.color} shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.3),0_10px_25px_rgba(236,72,153,0.3)] relative flex items-center justify-center group-hover:brightness-110`}
                >
                  {/* Highlight sheen */}
                  <div className="absolute top-2 left-3 w-3 h-6 bg-white/40 rounded-full rotate-[-25deg] blur-[1px]" />
                </div>

                {/* Knot */}
                <div className="w-3 h-2 bg-pink-600/80 rounded-sm -mt-0.5" />

                {/* String */}
                <svg
                  className="overflow-visible"
                  width="10"
                  height={b.stringLength}
                  viewBox={`0 0 10 ${b.stringLength}`}
                >
                  <path
                    d={`M 5 0 Q 8 ${b.stringLength / 2} 5 ${b.stringLength}`}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.4)"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        ))}

        {/* Pop Particle Effects */}
        {popEffects.map((eff) => (
          <motion.div
            key={eff.id}
            initial={{ scale: 0.2, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ left: eff.x - 20, top: eff.y - 20 }}
            className="fixed pointer-events-none z-50 w-10 h-10 rounded-full border-2 border-pink-300 bg-pink-400/30 flex items-center justify-center"
          >
            <Sparkles className="w-6 h-6 text-amber-300" />
          </motion.div>
        ))}

        {/* Completion Card Popup */}
        {isAllPopped && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-8 sm:p-10 rounded-3xl max-w-sm w-full text-center z-30 border border-amber-300/50 shadow-[0_20px_60px_rgba(234,179,8,0.3)] relative"
          >
            <div className="w-16 h-16 mx-auto rounded-2xl glass-panel border border-amber-300/40 text-amber-300 flex items-center justify-center mb-4">
              <Trophy className="w-8 h-8 text-amber-300 animate-bounce" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-pink-200 to-purple-200 mb-2">
              Yay!! Happy Birthday!! 🥳
            </h2>

            <p className="text-slate-200 text-xs sm:text-sm font-light mb-6">
              You popped all the balloons! Ready for your grand birthday surprise?
            </p>

            <div className="flex flex-col gap-2">
              <button
                onClick={onComplete}
                className="glass-button-gold px-6 py-3.5 rounded-2xl font-bold text-slate-950 flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all"
              >
                <span>See Final Surprise 🎉</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={initBalloons}
                className="text-xs text-pink-300/80 hover:text-white mt-2 flex items-center justify-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Play Balloon Pop Again</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer controls */}
      {!isAllPopped && (
        <div className="z-20 text-center">
          <button
            onClick={onComplete}
            className="text-xs text-pink-300/60 hover:text-pink-200 underline tracking-wider"
          >
            Skip activity & go to Final Surprise
          </button>
        </div>
      )}
    </div>
  );
};
