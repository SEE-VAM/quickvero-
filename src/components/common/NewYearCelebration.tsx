import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, X } from 'lucide-react';

export const NewYearCelebration: React.FC = () => {
  const [bannerVisible, setBannerVisible] = useState(true);

  const launchFireworks = () => {
    const duration = 2200;
    const end = Date.now() + duration;
    const colors = ['#f59e0b', '#3b82f6', '#ec4899', '#10b981', '#8b5cf6'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('qv_newyear_2027_dismissed')) {
      setBannerVisible(false);
    }
    if (!sessionStorage.getItem('qv_newyear_2027_celebrated')) {
      sessionStorage.setItem('qv_newyear_2027_celebrated', 'true');
      const timer = setTimeout(() => {
        launchFireworks();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismissBanner = () => {
    setBannerVisible(false);
    sessionStorage.setItem('qv_newyear_2027_dismissed', 'true');
  };

  return (
    <>
      {bannerVisible && (
        <div className="bg-gradient-to-r from-indigo-950 via-purple-900 to-indigo-950 text-white px-4 py-2.5 text-xs sm:text-sm flex items-center justify-center gap-3 relative z-50 border-b border-amber-400/30">
          <span className="font-semibold tracking-wide flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Happy New Year 2027! Wishing you a fast &amp; productive year ahead.</span>
          </span>
          <button
            type="button"
            onClick={launchFireworks}
            className="px-2.5 py-1 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors cursor-pointer shrink-0"
          >
            🎆 Fireworks
          </button>
          <button
            type="button"
            onClick={dismissBanner}
            aria-label="Dismiss New Year banner"
            className="p-1 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={launchFireworks}
        title="Happy New Year 2027! Click for Fireworks"
        aria-label="Launch New Year Fireworks"
        className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-lg hover:scale-110 active:scale-95 transition-transform flex items-center justify-center text-lg cursor-pointer border-2 border-white/80"
      >
        🎆
      </button>
    </>
  );
};
