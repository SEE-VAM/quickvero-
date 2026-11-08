import React, { useEffect, useState } from 'react';

interface HangingDiwaliDiyasProps {
  className?: string;
}

export const HangingDiwaliDiyas: React.FC<HangingDiwaliDiyasProps> = ({ className = '' }) => {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    // Trigger smooth drop-down entrance on page load
    const timer = setTimeout(() => {
      setHasEntered(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const triggerCelebration = () => {
    window.dispatchEvent(new CustomEvent('trigger-diwali-celebration'));
  };

  return (
    <>
      <style>
        {`
          @keyframes qvDropFromTopLeft {
            0% {
              transform: translateY(-110%) rotate(0deg);
              opacity: 0;
            }
            70% {
              transform: translateY(4px) rotate(-1deg);
              opacity: 1;
            }
            85% {
              transform: translateY(-2px) rotate(0.5deg);
            }
            100% {
              transform: translateY(0) rotate(0deg);
              opacity: 1;
            }
          }

          @keyframes qvDropFromTopRight {
            0% {
              transform: translateY(-110%) scaleX(-1) rotate(0deg);
              opacity: 0;
            }
            70% {
              transform: translateY(4px) scaleX(-1) rotate(-1deg);
              opacity: 1;
            }
            85% {
              transform: translateY(-2px) scaleX(-1) rotate(0.5deg);
            }
            100% {
              transform: translateY(0) scaleX(-1) rotate(0deg);
              opacity: 1;
            }
          }

          @keyframes qvGentleSwayLeft {
            0%, 100% {
              transform: rotate(0deg);
            }
            33% {
              transform: rotate(1.4deg);
            }
            66% {
              transform: rotate(-1.2deg);
            }
          }

          @keyframes qvGentleSwayRight {
            0%, 100% {
              transform: scaleX(-1) rotate(0deg);
            }
            33% {
              transform: scaleX(-1) rotate(-1.4deg);
            }
            66% {
              transform: scaleX(-1) rotate(1.2deg);
            }
          }

          @keyframes qvDiyaFlameWiggle {
            0%, 100% {
              transform: scale(1) translate(0, 0) rotate(0deg);
              opacity: 0.95;
            }
            25% {
              transform: scale(1.06, 0.94) translate(-0.4px, -1px) rotate(-1.5deg);
              opacity: 1;
            }
            50% {
              transform: scale(0.95, 1.05) translate(0.3px, -1.5px) rotate(1.2deg);
              opacity: 0.92;
            }
            75% {
              transform: scale(1.04, 0.96) translate(-0.2px, -0.6px) rotate(-0.8deg);
              opacity: 0.98;
            }
          }

          @keyframes qvDiyaAuraPulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.45;
            }
            50% {
              transform: scale(1.25);
              opacity: 0.85;
            }
          }

          .qv-drop-left {
            animation: qvDropFromTopLeft 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            transform-origin: top center;
          }

          .qv-sway-left {
            animation: qvGentleSwayLeft 5.5s ease-in-out infinite;
            transform-origin: top center;
          }

          .qv-drop-right {
            animation: qvDropFromTopRight 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            transform-origin: top center;
          }

          .qv-sway-right {
            animation: qvGentleSwayRight 5.5s ease-in-out infinite;
            transform-origin: top center;
          }

          .qv-flame-flicker-1 {
            transform-origin: center bottom;
            animation: qvDiyaFlameWiggle 1.7s ease-in-out infinite;
          }

          .qv-flame-flicker-2 {
            transform-origin: center bottom;
            animation: qvDiyaFlameWiggle 2.1s ease-in-out 0.4s infinite;
          }

          .qv-aura-pulse {
            transform-origin: center center;
            animation: qvDiyaAuraPulse 2.4s ease-in-out infinite;
          }
        `}
      </style>

      {/* Reusable SVG Definitions */}
      <svg className="absolute w-0 h-0 overflow-hidden" aria-hidden="true">
        <defs>
          {/* Main Diya Terracotta Gradient */}
          <linearGradient id="qv-terracotta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="30%" stopColor="#dc2626" />
            <stop offset="70%" stopColor="#b91c1c" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>

          {/* Golden Rim / Brass Glow */}
          <linearGradient id="qv-brass-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="80%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Diya Flame Gradient */}
          <linearGradient id="qv-drop-flame" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="25%" stopColor="#ea580c" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="85%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          {/* Flame Core White */}
          <linearGradient id="qv-drop-flame-core" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="60%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          {/* Bead Red Gradient */}
          <radialGradient id="qv-red-bead" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="40%" stopColor="#dc2626" />
            <stop offset="80%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#450a0a" />
          </radialGradient>

          {/* Flame Warm Glow Filter */}
          <filter id="qv-warm-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* LEFT SIDE HANGING DIYAS */}
      <div
        className={`fixed top-0 left-0 z-30 pointer-events-none select-none transition-opacity duration-500 ${
          hasEntered ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        style={{ width: '130px', height: '340px' }}
      >
        <div className={hasEntered ? 'qv-drop-left' : ''}>
          <div className={hasEntered ? 'qv-sway-left' : ''}>
            <HangingToranSvg onDiyaClick={triggerCelebration} />
          </div>
        </div>
      </div>

      {/* RIGHT SIDE HANGING DIYAS (Mirrored) */}
      <div
        className={`fixed top-0 right-0 z-30 pointer-events-none select-none transition-opacity duration-500 ${
          hasEntered ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        style={{ width: '130px', height: '340px' }}
      >
        <div className={hasEntered ? 'qv-drop-right' : ''}>
          <div className={hasEntered ? 'qv-sway-right' : ''}>
            <HangingToranSvg onDiyaClick={triggerCelebration} />
          </div>
        </div>
      </div>
    </>
  );
};

// Sub-component: 5-String Cascading Hanging Latkan SVG
interface HangingToranSvgProps {
  onDiyaClick: () => void;
}

const HangingToranSvg: React.FC<HangingToranSvgProps> = ({ onDiyaClick }) => {
  return (
    <svg
      viewBox="0 0 160 380"
      className="w-24 sm:w-28 md:w-32 lg:w-36 h-auto drop-shadow-[0_4px_16px_rgba(220,38,38,0.25)] overflow-visible"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ========================================================
          STRING 1 (Outermost Left): Length ~190, Small Silhouette Diya
          ======================================================== */}
      <g>
        {/* Hanging Thread */}
        <line x1="20" y1="0" x2="20" y2="190" stroke="#dc2626" strokeWidth="1.2" />

        {/* Beads Cluster 1 */}
        <circle cx="20" cy="50" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="20" cy="58" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="20" cy="66" r="2.5" fill="url(#qv-red-bead)" />

        {/* Beads Cluster 2 */}
        <circle cx="20" cy="120" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="20" cy="128" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="20" cy="136" r="2.5" fill="url(#qv-red-bead)" />

        {/* End Silhouette Diya */}
        <g transform="translate(8, 172)">
          {/* Flame */}
          <path d="M 12 0 C 10 4, 8 7, 8 10 C 8 12.5, 9.8 14, 12 14 C 14.2 14, 16 12.5, 16 10 C 16 7, 14 4, 12 0 Z" fill="#dc2626" />
          {/* Diya Bowl */}
          <path d="M 2 12 Q 12 24 22 12 Q 12 16 2 12 Z" fill="#dc2626" />
        </g>
      </g>

      {/* ========================================================
          STRING 2 (Main Hero - Longest): Length ~310, Big Ornate Glowing Diya!
          ======================================================== */}
      <g>
        {/* Hanging Thread */}
        <line x1="52" y1="0" x2="52" y2="300" stroke="#dc2626" strokeWidth="1.4" />

        {/* Beads Cluster 1 */}
        <circle cx="52" cy="28" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="52" cy="36" rx="5" ry="6.5" fill="url(#qv-red-bead)" />
        <circle cx="52" cy="44" r="2.5" fill="url(#qv-red-bead)" />

        {/* Beads Cluster 2 */}
        <circle cx="52" cy="108" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="52" cy="116" rx="5" ry="6.5" fill="url(#qv-red-bead)" />
        <circle cx="52" cy="124" r="2.5" fill="url(#qv-red-bead)" />

        {/* Beads Cluster 3 */}
        <circle cx="52" cy="188" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="52" cy="196" rx="5" ry="6.5" fill="url(#qv-red-bead)" />
        <circle cx="52" cy="204" r="2.5" fill="url(#qv-red-bead)" />

        {/* Big Ornate Diya at the Bottom */}
        <g
          transform="translate(14, 238)"
          className="cursor-pointer pointer-events-auto group"
          onClick={onDiyaClick}
        >
          {/* Flame Warm Aura Glow */}
          <circle cx="38" cy="22" r="22" fill="#fbbf24" opacity="0.35" className="qv-aura-pulse" filter="url(#qv-warm-glow)" />

          {/* Animated Big Flame */}
          <g className="qv-flame-flicker-1" filter="url(#qv-warm-glow)">
            {/* Outer Flame */}
            <path
              d="M 38 4 C 31 16, 26 23, 27 32 C 28 41, 33 46, 38 46 C 43 46, 48 41, 49 32 C 50 23, 45 16, 38 4 Z"
              fill="url(#qv-drop-flame)"
            />
            {/* Hot Inner Flame */}
            <path
              d="M 38 14 C 33 22, 31 26, 32 33 C 33 39, 35 42, 38 42 C 41 42, 43 39, 44 33 C 45 26, 43 22, 38 14 Z"
              fill="url(#qv-drop-flame-core)"
            />
            {/* Center Sparkle */}
            <ellipse cx="38" cy="32" rx="2.2" ry="5.5" fill="#ffffff" opacity="0.95" />
          </g>

          {/* Wick */}
          <path d="M 38 44 Q 37 40 36 36" stroke="#451a03" strokeWidth="2.2" strokeLinecap="round" />

          {/* Diya Bowl (Traditional Terracotta with Flower pattern) */}
          {/* Main Clay Body */}
          <path
            d="M 2 44 Q 38 78 74 44 C 76 41, 74 38, 68 38 Q 38 45 8 38 C 2 38, 0 41, 2 44 Z"
            fill="url(#qv-terracotta)"
            stroke="#991b1b"
            strokeWidth="1.2"
          />

          {/* Oil Lip / Golden Trim */}
          <ellipse cx="38" cy="41" rx="27" ry="5" fill="#b45309" />
          <ellipse cx="38" cy="41" rx="24" ry="3.5" fill="#f59e0b" opacity="0.9" />
          <path
            d="M 4 41 Q 38 48 72 41"
            fill="none"
            stroke="url(#qv-brass-rim)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Golden Center Flower Mandala on Bowl */}
          <circle cx="38" cy="56" r="3.5" fill="#fef08a" />
          {/* 8 Flower Petals */}
          <ellipse cx="38" cy="50.5" rx="1.4" ry="2.8" fill="#fef08a" />
          <ellipse cx="38" cy="61.5" rx="1.4" ry="2.8" fill="#fef08a" />
          <ellipse cx="32.5" cy="56" rx="2.8" ry="1.4" fill="#fef08a" />
          <ellipse cx="43.5" cy="56" rx="2.8" ry="1.4" fill="#fef08a" />
          <ellipse cx="34" cy="52" rx="1.5" ry="2.5" fill="#fef08a" transform="rotate(45 34 52)" />
          <ellipse cx="42" cy="60" rx="1.5" ry="2.5" fill="#fef08a" transform="rotate(45 42 60)" />
          <ellipse cx="42" cy="52" rx="1.5" ry="2.5" fill="#fef08a" transform="rotate(-45 42 52)" />
          <ellipse cx="34" cy="60" rx="1.5" ry="2.5" fill="#fef08a" transform="rotate(-45 34 60)" />

          {/* Decorative Dotted Beads Arcs on Terracotta Body */}
          <g fill="#fef08a" opacity="0.9">
            <circle cx="16" cy="48" r="1.3" />
            <circle cx="21" cy="52" r="1.3" />
            <circle cx="27" cy="57" r="1.3" />
            <circle cx="49" cy="57" r="1.3" />
            <circle cx="55" cy="52" r="1.3" />
            <circle cx="60" cy="48" r="1.3" />
          </g>
        </g>
      </g>

      {/* ========================================================
          STRING 3 (Middle): Length ~245, Small Silhouette Diya
          ======================================================== */}
      <g>
        {/* Hanging Thread */}
        <line x1="88" y1="0" x2="88" y2="245" stroke="#dc2626" strokeWidth="1.2" />

        {/* Beads Cluster 1 */}
        <circle cx="88" cy="38" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="88" cy="46" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="88" cy="54" r="2.5" fill="url(#qv-red-bead)" />

        {/* Beads Cluster 2 */}
        <circle cx="88" cy="116" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="88" cy="124" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="88" cy="132" r="2.5" fill="url(#qv-red-bead)" />

        {/* Beads Cluster 3 */}
        <circle cx="88" cy="190" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="88" cy="198" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="88" cy="206" r="2.5" fill="url(#qv-red-bead)" />

        {/* End Silhouette Diya */}
        <g transform="translate(76, 227)">
          <path d="M 12 0 C 10 4, 8 7, 8 10 C 8 12.5, 9.8 14, 12 14 C 14.2 14, 16 12.5, 16 10 C 16 7, 14 4, 12 0 Z" fill="#dc2626" />
          <path d="M 2 12 Q 12 24 22 12 Q 12 16 2 12 Z" fill="#dc2626" />
        </g>
      </g>

      {/* ========================================================
          STRING 4 (Medium Diya with Flame): Length ~195, Medium Glowing Diya
          ======================================================== */}
      <g>
        {/* Hanging Thread */}
        <line x1="120" y1="0" x2="120" y2="190" stroke="#dc2626" strokeWidth="1.3" />

        {/* Beads Cluster 1 */}
        <circle cx="120" cy="54" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="120" cy="62" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="120" cy="70" r="2.5" fill="url(#qv-red-bead)" />

        {/* Beads Cluster 2 */}
        <circle cx="120" cy="126" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="120" cy="134" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="120" cy="142" r="2.5" fill="url(#qv-red-bead)" />

        {/* Medium Ornate Diya at End */}
        <g
          transform="translate(95, 155)"
          className="cursor-pointer pointer-events-auto"
          onClick={onDiyaClick}
        >
          {/* Flame Glow */}
          <circle cx="25" cy="18" r="16" fill="#fbbf24" opacity="0.3" className="qv-aura-pulse" filter="url(#qv-warm-glow)" />

          {/* Medium Animated Flame */}
          <g className="qv-flame-flicker-2" filter="url(#qv-warm-glow)">
            <path
              d="M 25 4 C 20 12, 17 17, 18 23 C 19 29, 22 33, 25 33 C 28 33, 31 29, 32 23 C 33 17, 30 12, 25 4 Z"
              fill="url(#qv-drop-flame)"
            />
            <path
              d="M 25 10 C 22 15, 20 18, 21 23 C 22 27, 23 29, 25 29 C 27 29, 28 27, 29 23 C 30 18, 28 15, 25 10 Z"
              fill="url(#qv-drop-flame-core)"
            />
          </g>

          {/* Wick */}
          <path d="M 25 31 Q 24 28 23 25" stroke="#451a03" strokeWidth="1.8" strokeLinecap="round" />

          {/* Diya Bowl */}
          <path
            d="M 2 32 Q 25 56 48 32 C 49 30, 48 28, 44 28 Q 25 33 6 28 C 2 28, 1 30, 2 32 Z"
            fill="url(#qv-terracotta)"
            stroke="#991b1b"
            strokeWidth="1"
          />

          {/* Golden Rim */}
          <path
            d="M 4 30 Q 25 35 46 30"
            fill="none"
            stroke="url(#qv-brass-rim)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Mini Flower Center */}
          <circle cx="25" cy="40" r="2.2" fill="#fef08a" />
          <ellipse cx="25" cy="36" rx="1" ry="1.8" fill="#fef08a" />
          <ellipse cx="25" cy="44" rx="1" ry="1.8" fill="#fef08a" />
          <ellipse cx="21" cy="40" rx="1.8" ry="1" fill="#fef08a" />
          <ellipse cx="29" cy="40" rx="1.8" ry="1" fill="#fef08a" />
        </g>
      </g>

      {/* ========================================================
          STRING 5 (Innermost Right): Shortest ~130, Small Silhouette Diya
          ======================================================== */}
      <g>
        {/* Hanging Thread */}
        <line x1="148" y1="0" x2="148" y2="125" stroke="#dc2626" strokeWidth="1.2" />

        {/* Beads Cluster 1 */}
        <circle cx="148" cy="42" r="2.5" fill="url(#qv-red-bead)" />
        <ellipse cx="148" cy="50" rx="4.5" ry="6" fill="url(#qv-red-bead)" />
        <circle cx="148" cy="58" r="2.5" fill="url(#qv-red-bead)" />

        {/* End Silhouette Diya */}
        <g transform="translate(136, 110)">
          <path d="M 12 0 C 10 4, 8 7, 8 10 C 8 12.5, 9.8 14, 12 14 C 14.2 14, 16 12.5, 16 10 C 16 7, 14 4, 12 0 Z" fill="#dc2626" />
          <path d="M 2 12 Q 12 24 22 12 Q 12 16 2 12 Z" fill="#dc2626" />
        </g>
      </g>
    </svg>
  );
};
