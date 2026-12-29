import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Lightweight canvas + CSS midnight sky ambient background.
 * Pauses animation frames when tab is hidden or prefers-reduced-motion is enabled.
 */
export default function BackgroundEffects({ celebrationBoost = false }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = null;
    let width = 0;
    let height = 0;

    // Capped particle count for smooth 60fps on mobile devices
    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 36 : 64;
    const dustCount = isMobile ? 12 : 22;

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 1.4 + 0.4,
      baseAlpha: Math.random() * 0.45 + 0.15,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.68,
    }));

    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -(Math.random() * 0.00025 + 0.00008),
      alpha: Math.random() * 0.3 + 0.1,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isGold
          ? `rgba(231, 201, 139, ${s.baseAlpha})`
          : `rgba(255, 247, 232, ${s.baseAlpha * 0.8})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawStatic();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    let frameTick = 0;
    const render = () => {
      if (document.visibilityState === 'hidden') {
        animationFrameId = null;
        return;
      }

      frameTick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = Math.sin(frameTick * s.twinkleSpeed + s.phase) * 0.25;
        const alpha = Math.max(0.08, Math.min(0.85, s.baseAlpha + twinkle));
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isGold
          ? `rgba(231, 201, 139, ${alpha})`
          : `rgba(255, 247, 232, ${alpha * 0.85})`;
        ctx.fill();
      }

      for (const d of dust) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -0.02) {
          d.y = 1.02;
          d.x = Math.random();
        }
        if (d.x < -0.02) d.x = 1.02;
        if (d.x > 1.02) d.x = -0.02;

        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(231, 201, 139, ${d.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && !animationFrameId) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft radial midnight glow orbs */}
      <div
        className={`absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-1000 ${
          celebrationBoost ? 'opacity-45' : 'opacity-25'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(231,201,139,0.22) 0%, rgba(141,131,199,0.12) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute bottom-[-10rem] left-[-6rem] h-[26rem] w-[26rem] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(119,189,185,0.22) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[42%] right-[-8rem] h-[24rem] w-[24rem] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(141,131,199,0.22) 0%, transparent 70%)',
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
