import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X } from 'lucide-react';

interface DiwaliEasterEggProps {
  onShowToast?: (msg: { type: 'success' | 'info'; message: string }) => void;
}

// Particle for rocket explosion
interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
}

// Rocket projectile shooting up
interface Rocket {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  colors: string[];
  trail: { x: number; y: number; alpha: number }[];
  exploded: boolean;
}

export const DiwaliEasterEgg: React.FC<DiwaliEasterEggProps> = ({ onShowToast }) => {
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timeoutRefs = useRef<number[]>([]);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('qv_diwali_banner_dismissed');
    if (dismissed === 'true') {
      setIsBannerVisible(false);
    }
    const handleTrigger = () => {
      startDiwaliCelebration();
    };
    window.addEventListener('trigger-diwali-celebration', handleTrigger);
    return () => {
      window.removeEventListener('trigger-diwali-celebration', handleTrigger);
      timeoutRefs.current.forEach((t) => clearTimeout(t));
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // ESC key listener to exit celebration immediately
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCelebrating) {
        exitCelebration();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCelebrating]);

  // Audio helper for realistic rocket launch whistle and blast boom
  const playSoundEffect = (type: 'whistle' | 'blast') => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();

      if (type === 'whistle') {
        // Rocket launch rising whistle
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.55);
      } else {
        // Rocket blast boom (low punch + white noise crackle)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.45);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      }
    } catch {
      // Audio autoplay policy fallback
    }
  };

  // Launch rocket and physics particle animation on canvas
  const startDiwaliCelebration = () => {
    if (isCelebrating) return;
    setIsCelebrating(true);
    setFadeOpacity(1);

    timeoutRefs.current.forEach((t) => clearTimeout(t));
    timeoutRefs.current = [];

    // Allow DOM to render canvas before starting physics loop
    setTimeout(() => {
      initCanvasFireworks();
    }, 50);

    // Fade out dark screen at 3.2s
    const t1 = window.setTimeout(() => {
      setFadeOpacity(0);
    }, 3200);

    // Return completely back to normal website at 3.7s
    const t2 = window.setTimeout(() => {
      exitCelebration();
      if (onShowToast) {
        onShowToast({
          type: 'success',
          message: '🪔 Shubh Deepawali from QuickVero! Wishing you joy & prosperity ✨',
        });
      }
    }, 3700);

    timeoutRefs.current = [t1, t2];
  };

  const exitCelebration = () => {
    timeoutRefs.current.forEach((t) => clearTimeout(t));
    timeoutRefs.current = [];
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setIsCelebrating(false);
    setFadeOpacity(1);
  };

  const initCanvasFireworks = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const rockets: Rocket[] = [];
    const particles: FireworkParticle[] = [];

    // Helper to spawn a rocket
    const spawnRocket = (startX: number, targetX: number, targetY: number, colors: string[]) => {
      playSoundEffect('whistle');
      const startY = height;
      const dx = targetX - startX;
      const dy = targetY - startY;
      const dist = Math.hypot(dx, dy);
      const speed = 15;
      const vx = (dx / dist) * speed;
      const vy = (dy / dist) * speed;

      rockets.push({
        x: startX,
        y: startY,
        targetX,
        targetY,
        vx,
        vy,
        color: '#ffea75',
        colors,
        trail: [],
        exploded: false,
      });
    };

    // Helper to explode a rocket into 80-120 real physics sparks
    const explodeRocket = (x: number, y: number, colors: string[]) => {
      playSoundEffect('blast');
      const particleCount = 85;

      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7 + 1.5;
        const color = colors[Math.floor(Math.random() * colors.length)];

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          decay: Math.random() * 0.018 + 0.014,
          size: Math.random() * 2.5 + 1.2,
          gravity: 0.12,
        });
      }
    };

    // Schedule 4 Rocket launches
    // Rocket 1 (Left sky - Gold & Amber)
    spawnRocket(width * 0.25, width * 0.28, height * 0.32, ['#ffd700', '#f59e0b', '#fbbf24', '#ffffff']);

    // Rocket 2 (Right sky - Crimson & Saffron)
    const t1 = window.setTimeout(() => {
      spawnRocket(width * 0.75, width * 0.72, height * 0.3, ['#ff3366', '#ff7700', '#facc15', '#ffffff']);
    }, 500);

    // Rocket 3 & 4 (Grand Central Finale - Vibrant Multi-colors)
    const t2 = window.setTimeout(() => {
      spawnRocket(width * 0.42, width * 0.45, height * 0.22, ['#38bdf8', '#fbbf24', '#f97316', '#4ade80']);
      spawnRocket(width * 0.58, width * 0.55, height * 0.24, ['#ec4899', '#ffd700', '#a855f7', '#ffffff']);
    }, 1100);

    timeoutRefs.current.push(t1, t2);

    // Physics Animation Loop
    const renderLoop = () => {
      // Semi-transparent night sky fill for realistic glowing trails
      ctx.fillStyle = 'rgba(8, 10, 22, 0.22)';
      ctx.fillRect(0, 0, width, height);

      // 1. Update & Render Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y, alpha: 1 });
        if (r.trail.length > 8) r.trail.shift();

        // Draw smoke & flame trail
        r.trail.forEach((t, idx) => {
          ctx.beginPath();
          ctx.arc(t.x, t.y, (idx + 1) * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(251, 191, 36, ${idx / r.trail.length})`;
          ctx.fill();
        });

        // Move rocket
        r.x += r.vx;
        r.y += r.vy;

        // Draw Rocket Head
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#f59e0b';
        ctx.fill();
        ctx.shadowBlur = 0;

        // Check if rocket reached destination
        if (r.y <= r.targetY || Math.hypot(r.x - r.targetX, r.y - r.targetY) < 15) {
          r.exploded = true;
          explodeRocket(r.x, r.y, r.colors);
          rockets.splice(i, 1);
        }
      }

      // 2. Update & Render Explosion Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(renderLoop);
    };

    renderLoop();
  };

  const handleDismissBanner = () => {
    setIsBannerVisible(false);
    sessionStorage.setItem('qv_diwali_banner_dismissed', 'true');
  };

  return (
    <>
      {/* 1. Top Festive Header Banner */}
      {isBannerVisible && (
        <div className="relative z-40 w-full bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 text-white px-3 sm:px-6 py-2 shadow-md">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 text-xs">
            <div className="flex-1 flex items-center justify-center gap-2 flex-wrap text-center">
              <span className="font-bold flex items-center gap-1.5 drop-shadow-sm">
                <span>🪔</span>
                <span>Happy Diwali!</span>
              </span>
              <span className="hidden sm:inline text-amber-100">
                May your life be filled with happiness, health & prosperity.
              </span>
              <button
                type="button"
                onClick={startDiwaliCelebration}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-white font-semibold text-[11px] backdrop-blur-sm border border-white/30 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-sm"
              >
                <span>🪔 Launch Diwali Rockets</span>
                <Sparkles className="w-3 h-3 text-yellow-200 animate-spin" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleDismissBanner}
              aria-label="Dismiss banner"
              className="p-1 rounded-full hover:bg-black/10 text-white/80 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Floating Diya Button (Bottom-Right, Always Accessible) */}
      <div className="fixed bottom-6 right-6 z-40 group">
        <button
          type="button"
          onClick={startDiwaliCelebration}
          className="relative flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-tr from-amber-600 via-orange-500 to-yellow-400 text-white shadow-lg shadow-orange-500/30 hover:scale-110 active:scale-95 transition-all cursor-pointer border-2 border-white/80 dark:border-slate-800"
          title="Click to launch Diwali Rockets! 🪔"
          aria-label="Launch Diwali rockets"
        >
          <span className="absolute -inset-1 rounded-full bg-amber-400/30 animate-ping opacity-60 pointer-events-none" />
          <span className="text-2xl select-none filter drop-shadow">🪔</span>
          <span className="absolute -top-8 right-0 pointer-events-none whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 text-yellow-300 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md backdrop-blur-sm border border-amber-500/30">
            Launch Rockets 🚀
          </span>
        </button>
      </div>

      {/* 3. Screen Dims Dark -> Real Rockets Shoot & Explode on Canvas -> Smooth Auto-Return */}
      {isCelebrating && (
        <div
          onClick={exitCelebration}
          style={{ opacity: fadeOpacity, transition: 'opacity 0.5s ease-out' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center select-none bg-slate-950/92 backdrop-blur-sm cursor-pointer"
        >
          {/* Fullscreen HTML5 Physics Canvas for Rockets & Explosions */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

          {/* Close Hint */}
          <div className="absolute top-5 right-5 z-20 text-xs text-slate-400 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10">
            <span>Click anywhere or ESC to close</span>
            <X className="w-3.5 h-3.5" />
          </div>

          {/* Glowing Festive Greeting in the Sky */}
          <div className="relative z-20 text-center px-4 animate-in zoom-in-95 duration-500 space-y-3 pointer-events-none">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-amber-500/20 via-orange-500/30 to-yellow-500/20 border border-amber-400/40 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.6)] animate-pulse">
              <span className="text-5xl filter drop-shadow">🪔</span>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-300 tracking-wide drop-shadow-md">
                ✨ Shubh Deepawali ✨
              </h2>
              <p className="text-xs sm:text-sm font-medium text-amber-200/90 tracking-wide">
                Wishing you happiness, prosperity & light from QuickVero
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
