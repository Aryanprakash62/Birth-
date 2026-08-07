import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  type: 'heart' | 'sparkle' | 'orb';
  rotation: number;
  rotationSpeed: number;
}

export const BackgroundEffects: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = [
      'rgba(244, 114, 182, 0.7)', // Pink
      'rgba(192, 132, 252, 0.7)', // Purple
      'rgba(251, 113, 133, 0.7)', // Rose
      'rgba(253, 224, 71, 0.7)',  // Gold
      'rgba(255, 255, 255, 0.8)', // White
    ];

    const particles: Particle[] = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 12 + 6,
      speedY: -(Math.random() * 0.8 + 0.3),
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.7 + 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      type: Math.random() > 0.4 ? 'heart' : Math.random() > 0.5 ? 'sparkle' : 'orb',
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
    }));

    const drawHeart = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      opacity: number,
      rotation: number
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.beginPath();
      context.fillStyle = color;
      context.globalAlpha = opacity;

      const topCurveHeight = size * 0.3;
      context.moveTo(0, topCurveHeight);
      // top left curve
      context.bezierCurveTo(
        -size / 2, -size / 2,
        -size, topCurveHeight,
        0, size
      );
      // top right curve
      context.bezierCurveTo(
        size, topCurveHeight,
        size / 2, -size / 2,
        0, topCurveHeight
      );

      context.closePath();
      context.fill();
      context.restore();
    };

    const drawSparkle = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      opacity: number
    ) => {
      context.save();
      context.translate(x, y);
      context.beginPath();
      context.fillStyle = color;
      context.globalAlpha = opacity;

      for (let i = 0; i < 4; i++) {
        context.rotate(Math.PI / 4);
        context.fillRect(-size / 8, -size / 2, size / 4, size);
      }

      context.restore();
    };

    const drawOrb = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      opacity: number
    ) => {
      context.save();
      context.beginPath();
      context.arc(x, y, size, 0, Math.PI * 2);
      context.fillStyle = color;
      context.globalAlpha = opacity * 0.5;
      context.shadowBlur = 15;
      context.shadowColor = color;
      context.fill();
      context.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Gradient background glow
      const grad1 = ctx.createRadialGradient(width * 0.3, height * 0.2, 50, width * 0.3, height * 0.2, width * 0.6);
      grad1.addColorStop(0, 'rgba(236, 72, 153, 0.15)');
      grad1.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(width * 0.7, height * 0.8, 50, width * 0.7, height * 0.8, width * 0.6);
      grad2.addColorStop(0, 'rgba(168, 85, 247, 0.15)');
      grad2.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.3;
        p.rotation += p.rotationSpeed;

        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }

        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.color, p.opacity, p.rotation);
        } else if (p.type === 'sparkle') {
          drawSparkle(ctx, p.x, p.y, p.size, p.color, p.opacity);
        } else {
          drawOrb(ctx, p.x, p.y, p.size, p.color, p.opacity);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
