import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { X, Sparkles } from 'lucide-react';

interface ChhathPujaAnimationProps {
  className?: string;
}

export const ChhathPujaAnimation: React.FC<ChhathPujaAnimationProps> = ({ className = '' }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasEntered(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const triggerChhathBlessing = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3800);

    try {
      // Auspicious Marigold (Genda Phool) & Rose Petal shower with divine Golden Sunlight
      const colors = ['#f59e0b', '#ea580c', '#e11d48', '#fbbf24', '#ffffff', '#ffd700'];

      // Left fountain
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 65,
        origin: { x: 0.12, y: 0.5 },
        colors,
      });

      // Right fountain
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 65,
        origin: { x: 0.88, y: 0.5 },
        colors,
      });

      // Surya Dev blessing burst from top
      setTimeout(() => {
        confetti({
          particleCount: 75,
          spread: 90,
          origin: { y: 0.15 },
          colors: ['#ffd700', '#f59e0b', '#fbbf24', '#ffedd5'],
        });
      }, 250);
    } catch {
      // Safe fallback
    }
  };

  if (!isVisible) return null;

  return (
    <>
      <style>
        {`
          @keyframes chhathBob {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-7px);
            }
          }

          @keyframes chhathWaterRipple {
            0% {
              transform: scaleX(0.92) scaleY(1);
              opacity: 0.65;
            }
            50% {
              transform: scaleX(1.08) scaleY(1.15);
              opacity: 0.9;
            }
            100% {
              transform: scaleX(0.92) scaleY(1);
              opacity: 0.65;
            }
          }

          @keyframes chhathSunSpin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @keyframes chhathSunGlow {
            0%, 100% {
              filter: drop-shadow(0 0 14px rgba(245, 158, 11, 0.65)) drop-shadow(0 0 28px rgba(251, 191, 36, 0.45));
              transform: scale(0.98);
            }
            50% {
              filter: drop-shadow(0 0 24px rgba(234, 88, 12, 0.85)) drop-shadow(0 0 45px rgba(245, 158, 11, 0.65));
              transform: scale(1.03);
            }
          }

          @keyframes chhathWaterStream {
            0% {
              stroke-dashoffset: 40;
              opacity: 0.8;
            }
            50% {
              opacity: 1;
            }
            100% {
              stroke-dashoffset: 0;
              opacity: 0.8;
            }
          }

          @keyframes chhathIncenseSmoke {
            0% {
              transform: translateY(0) scale(1) translateX(0);
              opacity: 0.7;
            }
            50% {
              transform: translateY(-12px) scale(1.3) translateX(3px);
              opacity: 0.4;
            }
            100% {
              transform: translateY(-24px) scale(1.6) translateX(-3px);
              opacity: 0;
            }
          }

          .animate-chhath-bob {
            animation: chhathBob 3.6s ease-in-out infinite;
          }

          .animate-chhath-bob-delayed {
            animation: chhathBob 4.2s ease-in-out 0.6s infinite;
          }

          .animate-chhath-water {
            animation: chhathWaterRipple 3.2s ease-in-out infinite;
          }

          .animate-chhath-sun-spin {
            animation: chhathSunSpin 32s linear infinite;
          }

          .animate-chhath-sun-glow {
            animation: chhathSunGlow 3.5s ease-in-out infinite;
          }

          .animate-chhath-stream {
            stroke-dasharray: 8 4;
            animation: chhathWaterStream 1.2s linear infinite;
          }

          .animate-chhath-smoke {
            animation: chhathIncenseSmoke 2.4s ease-out infinite;
          }
        `}
      </style>

      {/* 1. TOP HEADER SURYA DEV (Sun) with Solar Flares & Blessing Badge */}
      <div
        className={`fixed top-1.5 sm:top-2 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 sm:gap-2.5 px-3 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 via-orange-500/20 to-amber-500/15 backdrop-blur-md border border-amber-500/40 shadow-sm cursor-pointer hover:border-amber-500 hover:scale-105 active:scale-95 transition-all select-none pointer-events-auto ${
          hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        } duration-500`}
        onClick={triggerChhathBlessing}
        title="✨ Click for Chhath Puja Blessings & Flower Shower!"
      >
        <div className="relative w-6 h-6 sm:w-7 sm:h-7 shrink-0 flex items-center justify-center">
          <img
            src="/chhath-sun.png?v=3"
            alt="Surya Dev"
            className="w-full h-full object-contain animate-chhath-sun-spin animate-chhath-sun-glow"
          />
        </div>
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300">
          <span className="font-serif">छठ पूजा</span>
          <span className="hidden xs:inline text-[10px] sm:text-xs font-semibold px-1.5 py-0.2 rounded bg-amber-500/20 text-orange-700 dark:text-amber-200 uppercase tracking-wider">
            HAPPY CHHATH PUJA
          </span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
        </div>
      </div>

      {/* 2. LEFT SIDE DEVOTEE: Flanking Hero Section with Bamboo Soop Offerings */}
      <div
        className={`absolute top-20 sm:top-24 md:top-28 left-1 sm:left-3 md:left-6 lg:left-8 xl:left-12 z-20 pointer-events-none select-none transition-all duration-700 ease-out hidden sm:block ${
          hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
        } ${className}`}
      >
        <div
          className="relative group cursor-pointer pointer-events-auto"
          onClick={triggerChhathBlessing}
          title="🙏 जय छठी मइया! Click for Auspicious Flowers Shower!"
        >
          {/* Animated Incense Smoke particles above the Soop */}
          <div className="absolute top-10 sm:top-14 right-16 sm:right-20 pointer-events-none">
            <span className="block w-1.5 h-1.5 rounded-full bg-amber-200/70 animate-chhath-smoke" />
            <span className="block w-1 h-1 rounded-full bg-orange-200/60 animate-chhath-smoke [animation-delay:0.8s] ml-1 -mt-1" />
          </div>

          {/* Devotee Figure bobbing gently in holy water */}
          <div className="animate-chhath-bob w-[125px] sm:w-[155px] md:w-[190px] lg:w-[225px] xl:w-[250px] transition-transform duration-300 group-hover:scale-105">
            <img
              src="/chhath-left.png?v=3"
              alt="Chhath Puja Soop Arpan"
              className="w-full h-auto drop-shadow-[0_8px_20px_rgba(245,158,11,0.3)]"
            />
          </div>

          {/* Holy River Wave Ripple at Base */}
          <div className="absolute -bottom-1 left-0 right-0 h-3 sm:h-4 bg-gradient-to-r from-blue-500/30 via-cyan-400/40 to-blue-500/25 rounded-t-full blur-[1px] animate-chhath-water" />

          {/* Hover / Tap Badge */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md border border-amber-500/30 whitespace-nowrap pointer-events-none">
            🙏 सूप अर्पण • ॐ सूर्याय नमः
          </div>
        </div>
      </div>

      {/* 3. RIGHT SIDE DEVOTEE: Flanking Hero Section with Kalash Jal Arghya */}
      <div
        className={`absolute top-20 sm:top-24 md:top-28 right-1 sm:right-3 md:right-6 lg:left-auto lg:right-8 xl:right-12 z-20 pointer-events-none select-none transition-all duration-700 ease-out hidden sm:block ${
          hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
        } ${className}`}
      >
        <div
          className="relative group cursor-pointer pointer-events-auto"
          onClick={triggerChhathBlessing}
          title="✨ अर्घ्य अर्पण! Click for Auspicious Flowers Shower!"
        >
          {/* Animated Holy Water (Arghya) Stream Overlay */}
          <svg
            className="absolute top-[75px] sm:top-[95px] md:top-[115px] left-[40px] sm:left-[52px] md:left-[64px] w-6 h-28 sm:h-36 pointer-events-none overflow-visible"
            viewBox="0 0 24 100"
          >
            <path
              d="M 6 0 Q 3 45 4 100"
              fill="none"
              stroke="#67e8f9"
              strokeWidth="3.2"
              strokeLinecap="round"
              className="animate-chhath-stream"
              style={{ filter: 'drop-shadow(0 0 6px rgba(103, 232, 249, 0.8))' }}
            />
            <path
              d="M 7 0 Q 5 45 5 100"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.9"
            />
            {/* Splash Ripple at water level */}
            <ellipse
              cx="5"
              cy="98"
              rx="9"
              ry="3"
              fill="none"
              stroke="#67e8f9"
              strokeWidth="1.5"
              className="animate-ping"
            />
          </svg>

          {/* Devotee Figure bobbing gently in holy water */}
          <div className="animate-chhath-bob-delayed w-[120px] sm:w-[150px] md:w-[180px] lg:w-[215px] xl:w-[240px] transition-transform duration-300 group-hover:scale-105">
            <img
              src="/chhath-right.png?v=3"
              alt="Chhath Puja Jal Arghya"
              className="w-full h-auto drop-shadow-[0_8px_20px_rgba(245,158,11,0.3)]"
            />
          </div>

          {/* Holy River Wave Ripple at Base */}
          <div className="absolute -bottom-1 left-0 right-0 h-3 sm:h-4 bg-gradient-to-r from-cyan-400/40 via-blue-500/30 to-cyan-400/25 rounded-t-full blur-[1px] animate-chhath-water" />

          {/* Hover / Tap Badge */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md border border-amber-500/30 whitespace-nowrap pointer-events-none">
            ✨ जल अर्घ्य • जय छठी मइया
          </div>
        </div>
      </div>

      {/* 4. DISMISS / MINIMIZE BUTTON */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsVisible(false);
        }}
        className="fixed top-20 right-3 sm:top-24 sm:right-4 z-40 w-6 h-6 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white/70 hover:text-white flex items-center justify-center text-xs shadow-md backdrop-blur-xs border border-white/20 transition-all pointer-events-auto"
        title="Hide Chhath Puja Decoration"
        aria-label="Hide Chhath Puja Decoration"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* 5. FESTIVE BLESSING TOAST NOTIFICATION ON CLICK */}
      {showToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white px-5 py-2.5 rounded-2xl shadow-xl border border-amber-300/40 text-center flex items-center gap-2.5 animate-bounce">
          <span className="text-xl">🪔</span>
          <div className="flex flex-col text-left">
            <span className="text-xs sm:text-sm font-bold text-yellow-200">
              🙏 जय छठी मइया! Happy Chhath Puja!
            </span>
            <span className="text-[11px] text-amber-100">
              भगवान सूर्य और छठी मइया आपके जीवन में सुख, शांति और समृद्धि लाएं! ✨
            </span>
          </div>
          <span className="text-xl">☀️</span>
        </div>
      )}
    </>
  );
};
