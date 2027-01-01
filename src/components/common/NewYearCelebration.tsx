import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, X } from 'lucide-react';

export const NewYearCelebration: React.FC = () => {
  const [showCard, setShowCard] = useState(true);

  const launchStarryFireworks = () => {
    const colors = ['#fbbf24', '#fde68a', '#f59e0b', '#e2e8f0', '#38bdf8'];
    confetti({
      particleCount: 45,
      spread: 75,
      origin: { y: 0.75, x: 0.9 },
      colors,
      shapes: ['star', 'circle'],
      scalar: 1.1,
    });
    setTimeout(() => {
      confetti({
        particleCount: 35,
        spread: 90,
        origin: { y: 0.65, x: 0.15 },
        colors,
        shapes: ['star'],
        scalar: 1.0,
      });
    }, 220);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('qv_ny2027_card_closed')) {
      setShowCard(false);
    }
    if (!sessionStorage.getItem('qv_ny2027_burst')) {
      sessionStorage.setItem('qv_ny2027_burst', 'true');
      const t = setTimeout(launchStarryFireworks, 500);
      return () => clearTimeout(t);
    }
  }, []);

  const closeCard = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowCard(false);
    sessionStorage.setItem('qv_ny2027_card_closed', 'true');
  };

  return (
    <>
      {/* Subtle Top Gold Sparkle Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 shadow-sm"
      />

      {/* Sleek Glassmorphic 2027 Pill at Top-Center */}
      {showCard && (
        <div className="w-full flex justify-center py-2 px-4 bg-gradient-to-r from-amber-50/80 via-yellow-50/90 to-amber-50/80 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 border-b border-amber-200/70 dark:border-amber-500/20">
          <div
            onClick={launchStarryFireworks}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && launchStarryFireworks()}
            title="Click for 2027 Starry Fireworks!"
            className="group cursor-pointer select-none flex items-center gap-2.5 pl-2.5 pr-2 py-1 rounded-full bg-slate-900 text-white border border-amber-400/50 shadow-md hover:border-amber-300 hover:scale-[1.02] active:scale-95 transition-all"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 font-black text-[11px]">
              27
            </span>
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 pr-1">
              <Sparkles className="w-3.5 h-3.5" /> Happy New Year 2027 — Tap for Fireworks ✨
            </span>
            <button
              type="button"
              onClick={closeCard}
              aria-label="Close 2027 badge"
              className="p-0.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
