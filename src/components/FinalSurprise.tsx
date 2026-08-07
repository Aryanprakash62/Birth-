import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, Heart, RefreshCw, Flame, Music, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/audio';

interface FinalSurpriseProps {
  onReplay: () => void;
  onOpenPersonalize: () => void;
  recipientName?: string;
  senderName?: string;
}

export const FinalSurprise: React.FC<FinalSurpriseProps> = ({
  onReplay,
  onOpenPersonalize,
  recipientName,
  senderName,
}) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const fireworksCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Trigger continuous fireworks & confetti
  useEffect(() => {
    // Switch sound track to happy birthday tune!
    soundEngine.setTrack('happy');
    soundEngine.toggleMusic(true);

    // Initial big confetti blast
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  // Fireworks canvas animation
  useEffect(() => {
    const canvas = fireworksCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface FireworkParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      size: number;
    }

    let particles: FireworkParticle[] = [];

    const createExplosion = (x: number, y: number) => {
      const particleCount = 40;
      const colors = ['#f472b6', '#a855f7', '#f59e0b', '#38bdf8', '#ec4899', '#ffffff'];
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const speed = Math.random() * 4 + 1.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 3 + 1.5,
        });
      }
    };

    // Periodically launch fireworks
    const interval = setInterval(() => {
      const rx = Math.random() * width * 0.8 + width * 0.1;
      const ry = Math.random() * height * 0.5 + height * 0.1;
      createExplosion(rx, ry);
    }, 1200);

    let animId: number;
    const loop = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy + 0.1; // gravity
        p.alpha -= 0.015;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.alpha <= 0) {
          particles.splice(idx, 1);
        }
      });

      animId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleBlowCandles = () => {
    soundEngine.playCandleBlowSound();
    setCandlesLit(false);
    setWishMade(true);

    // Extra confetti celebration!
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.5 },
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative px-4 py-12 z-10 select-none overflow-y-auto">
      {/* Fireworks canvas layer */}
      <canvas
        ref={fireworksCanvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Main Glass Card Wrapper */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass-card p-8 sm:p-12 md:p-16 rounded-[3rem] max-w-xl w-full text-center z-10 border border-pink-300/40 shadow-[0_25px_70px_rgba(219,39,119,0.35)] relative my-auto my-8"
      >
        {/* Floating Heart Decor */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full glass-panel border border-amber-300/50 text-amber-200 text-xs sm:text-sm font-semibold tracking-widest shadow-xl uppercase flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
          <span>Special Birthday Celebration</span>
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
        </div>

        {/* Main Banner */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif-display font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-amber-200 to-purple-300 tracking-wider mb-2 mt-4 drop-shadow-md">
          🎉 HAPPY BIRTHDAY 🎉
        </h1>

        {recipientName && (
          <p className="text-2xl sm:text-3xl font-handwriting text-pink-200 mb-6 font-bold">
            Dearest {recipientName} 💕
          </p>
        )}

        {/* Interactive Birthday Cake */}
        <div className="my-8 flex flex-col items-center justify-center">
          <div className="relative cursor-pointer group" onClick={handleBlowCandles} title="Tap cake to blow out candles!">
            {/* Candles */}
            <div className="flex gap-4 mb-1 justify-center z-20 relative">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col items-center">
                  {/* Flame */}
                  {candlesLit ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], rotate: [-3, 3, -3] }}
                      transition={{ repeat: Infinity, duration: 0.8 + i * 0.2 }}
                      className="w-4 h-6 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[1px] shadow-[0_0_15px_#f59e0b] animate-flame"
                    >
                      <Flame className="w-4 h-4 text-amber-300" />
                    </motion.div>
                  ) : (
                    <div className="w-1 h-3 bg-slate-400/50 rounded-full animate-pulse" />
                  )}
                  {/* Candle body */}
                  <div className="w-2.5 h-8 bg-gradient-to-b from-pink-300 to-purple-400 rounded-t-sm shadow-sm border border-pink-200/40" />
                </div>
              ))}
            </div>

            {/* Cake Layers */}
            <div className="w-44 sm:w-52 h-12 bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 rounded-t-2xl border-t border-x border-pink-200/50 shadow-inner flex items-center justify-center relative overflow-hidden">
              <span className="text-xs text-white/80 font-handwriting text-lg">✨ Make A Wish ✨</span>
            </div>
            <div className="w-52 sm:w-60 h-14 bg-gradient-to-r from-purple-500 via-pink-400 to-amber-300 rounded-b-2xl border-b border-x border-pink-200/50 shadow-xl flex items-center justify-center">
              <span className="text-xs text-slate-900/80 font-semibold tracking-wider uppercase">💖 Celebrate 💖</span>
            </div>
            {/* Cake Plate */}
            <div className="w-60 sm:w-72 h-3 bg-white/30 backdrop-blur-md rounded-full shadow-lg -mt-1 border border-white/40 mx-auto" />
          </div>

          <p className="text-xs text-pink-200/80 mt-3 font-mono">
            {candlesLit ? "👆 Tap the cake to blow out the candles!" : "✨ Wish granted! Happy Birthday!"}
          </p>
        </div>

        {/* Wish Granted Notification */}
        {wishMade && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3 rounded-2xl glass-panel border border-amber-300/40 text-amber-200 text-xs sm:text-sm font-medium flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Candles blown out! May all your wishes come true!</span>
          </motion.div>
        )}

        {/* Requested Main Wish Message */}
        <p className="text-lg sm:text-xl font-serif-display text-slate-100 font-medium leading-relaxed mb-8 max-w-md mx-auto">
          "Wishing you endless happiness, success and smiles. Happy Birthday once again! ❤️"
        </p>

        {senderName && (
          <p className="text-base font-handwriting text-pink-300 mb-8 text-right pr-4 font-bold">
            — With warmest wishes, {senderName}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <button
            onClick={onReplay}
            className="w-full sm:w-auto glass-button-gold px-8 py-4 rounded-2xl font-bold text-slate-950 flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Replay Surprise</span>
          </button>

          <button
            onClick={onOpenPersonalize}
            className="w-full sm:w-auto glass-button px-6 py-4 rounded-2xl font-medium text-white flex items-center justify-center gap-2"
          >
            <Edit3 className="w-4 h-4 text-pink-300" />
            <span>Personalize Name</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
