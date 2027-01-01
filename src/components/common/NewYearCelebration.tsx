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

      {/* Sleek Glassmorphic 2027 Floating Pill */}
      {showCard ? (
        <div
          onClick={launchStarryFireworks}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && launchStarryFireworks()}
          title="Click for 2027 Starry Fireworks!"
          className="fixed bottom-5 right-5 z-40 group cursor-pointer select-none flex items-center gap-2.5 pl-3.5 pr-2.5 py-2 rounded-2xl bg-slate-900/90 dark:bg-slate-800/95 backdrop-blur-md text-white border border-amber-400/40 shadow-xl hover:border-amber-300 hover:scale-105 active:scale-95 transition-all"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 font-black text-xs shadow-inner">
            27
          </span>
          <div className="flex flex-col leading-tight pr-1">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Happy New Year 2027
            </span>
            <span className="text-[10px] text-slate-300">Tap for celebration ✨</span>
          </div>
          <button
            type="button"
            onClick={closeCard}
            aria-label="Close 2027 badge"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={launchStarryFireworks}
          title="Happy New Year 2027!"
          aria-label="Launch 2027 Fireworks"
          className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-slate-900/90 text-amber-300 border border-amber-400/50 shadow-lg hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
        </button>
      )}
    </>
  );
};
