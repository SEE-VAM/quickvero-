import React from 'react';

interface ProfessionalDiwaliDiyaProps {
  className?: string;
  onClick?: () => void;
}

export const ProfessionalDiwaliDiya: React.FC<ProfessionalDiwaliDiyaProps> = ({
  className = '',
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex items-center justify-center p-0.5 rounded-xl hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none ${className}`}
      title="Click to launch Diwali Rockets! 🪔"
      aria-label="Diwali rockets celebration"
    >
      <svg
        viewBox="0 0 100 86"
        className="w-10 h-9 sm:w-11 sm:h-10 drop-shadow-[0_2px_10px_rgba(245,158,11,0.55)] overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Outer Flame Gradient */}
          <linearGradient id="qv-diya-flame" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="65%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* Hot Flame Core */}
          <linearGradient id="qv-flame-core" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          {/* Traditional Clay/Brass Body Gradient */}
          <linearGradient id="qv-diya-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="35%" stopColor="#d97706" />
            <stop offset="75%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* Gold Trim */}
          <linearGradient id="qv-gold-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Soft Warm Aura */}
          <radialGradient id="qv-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          {/* Flame Glow Filter */}
          <filter id="qv-flame-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <style>
          {`
            @keyframes qvFlameFlicker {
              0%, 100% {
                transform: scale(1) translate(0, 0) rotate(0deg);
                opacity: 0.95;
              }
              20% {
                transform: scale(1.05, 0.95) translate(-0.4px, -1px) rotate(-1.5deg);
                opacity: 1;
              }
              40% {
                transform: scale(0.96, 1.04) translate(0.4px, -1.5px) rotate(1.2deg);
                opacity: 0.92;
              }
              60% {
                transform: scale(1.03, 0.97) translate(-0.3px, -0.6px) rotate(-0.8deg);
                opacity: 0.98;
              }
              80% {
                transform: scale(0.97, 1.02) translate(0.2px, -1px) rotate(0.6deg);
                opacity: 0.94;
              }
            }

            @keyframes qvAuraGlow {
              0%, 100% {
                transform: scale(1);
                opacity: 0.55;
              }
              50% {
                transform: scale(1.15);
                opacity: 0.9;
              }
            }

            @keyframes qvSparkFloat1 {
              0% { transform: translate(0, 0) scale(0.6); opacity: 0; }
              40% { opacity: 0.9; }
              100% { transform: translate(-4px, -18px) scale(0.2); opacity: 0; }
            }

            @keyframes qvSparkFloat2 {
              0% { transform: translate(0, 0) scale(0.7); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: translate(5px, -22px) scale(0.2); opacity: 0; }
            }

            .qv-flame-anim {
              transform-origin: 50px 36px;
              animation: qvFlameFlicker 1.8s ease-in-out infinite;
            }
            .qv-aura-anim {
              transform-origin: 50px 28px;
              animation: qvAuraGlow 2.2s ease-in-out infinite;
            }
            .qv-spark-1 {
              transform-origin: 48px 16px;
              animation: qvSparkFloat1 2.2s ease-out infinite;
            }
            .qv-spark-2 {
              transform-origin: 52px 14px;
              animation: qvSparkFloat2 1.8s ease-out 0.8s infinite;
            }
          `}
        </style>

        {/* 1. Radiating Sunburst Arch / Halo (Like reference sticker) */}
        <circle cx="50" cy="28" r="23" fill="url(#qv-aura)" className="qv-aura-anim pointer-events-none" />

        {/* Radiating sunburst rays arch */}
        <g stroke="#f59e0b" strokeWidth="1.3" strokeLinecap="round" opacity="0.65">
          <line x1="50" y1="4" x2="50" y2="7" />
          <line x1="62" y1="8" x2="60" y2="11" />
          <line x1="72" y1="17" x2="69" y2="19" />
          <line x1="75" y1="28" x2="72" y2="28" />
          <line x1="28" y1="17" x2="31" y2="19" />
          <line x1="38" y1="8" x2="40" y2="11" />
          <line x1="25" y1="28" x2="28" y2="28" />
        </g>
        <circle cx="50" cy="28" r="18" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2, 3" opacity="0.55" />

        {/* 2. Animated Flame */}
        <g className="qv-flame-anim" filter="url(#qv-flame-glow)">
          {/* Outer Teardrop Flame */}
          <path
            d="M 50 10 C 44 21, 38 27, 39 35 C 40 43, 46 46, 50 46 C 54 46, 60 43, 61 35 C 62 27, 56 21, 50 10 Z"
            fill="url(#qv-diya-flame)"
          />
          {/* Inner Core Flame */}
          <path
            d="M 50 17 C 46 24, 42 29, 43 35 C 44 40, 47 42, 50 42 C 53 42, 56 40, 57 35 C 58 29, 54 24, 50 17 Z"
            fill="url(#qv-flame-core)"
          />
          {/* Center Hot White Sparkle */}
          <ellipse cx="50" cy="33" rx="2.5" ry="5" fill="#ffffff" opacity="0.95" />
        </g>

        {/* Micro-sparks rising from flame */}
        <circle cx="48" cy="14" r="1.2" fill="#ffd700" className="qv-spark-1" />
        <circle cx="52" cy="12" r="1" fill="#fff" className="qv-spark-2" />

        {/* 3. Wick (Batti) */}
        <path d="M 50 43 Q 49 39 48 36" stroke="#451a03" strokeWidth="2.2" strokeLinecap="round" />

        {/* 4. Diya Body (Traditional Brass/Terracotta) */}
        {/* Soft warm base glow */}
        <ellipse cx="50" cy="71" rx="26" ry="3.5" fill="#b45309" opacity="0.25" />

        {/* Outer Bowl */}
        <path
          d="M 15 52 Q 50 88 85 52 C 87 49, 85 46, 79 46 Q 50 54 21 46 C 15 46, 13 49, 15 52 Z"
          fill="url(#qv-diya-body)"
          stroke="#78350f"
          strokeWidth="1.2"
        />

        {/* Oil Pool */}
        <ellipse cx="50" cy="49" rx="31" ry="7" fill="#9a3412" stroke="#ea580c" strokeWidth="0.8" />
        <ellipse cx="50" cy="49" rx="25" ry="4.5" fill="#451a03" />
        <ellipse cx="50" cy="50" rx="21" ry="3.2" fill="#f59e0b" opacity="0.9" />

        {/* Festive Jeweled Dots on Rim */}
        <circle cx="23" cy="51.5" r="1.8" fill="#fef08a" />
        <circle cx="33" cy="56" r="1.8" fill="#38bdf8" />
        <circle cx="44" cy="59" r="1.8" fill="#fef08a" />
        <circle cx="56" cy="59" r="1.8" fill="#fef08a" />
        <circle cx="67" cy="56" r="1.8" fill="#38bdf8" />
        <circle cx="77" cy="51.5" r="1.8" fill="#fef08a" />

        {/* Golden Rim Highlight */}
        <path
          d="M 18 48 Q 50 56 82 48"
          fill="none"
          stroke="url(#qv-gold-rim)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
};
