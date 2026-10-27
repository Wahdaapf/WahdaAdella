import React from 'react';

export default function Folder3D({ className = "" }) {
  return (
    <div className={`relative select-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 160 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-xl"
      >
        <defs>
          {/* Main meadow green gradient */}
          <linearGradient id="folderYellow" x1="20" y1="30" x2="140" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="50%" stopColor="#8ec63f" />
            <stop offset="100%" stopColor="#65a30d" />
          </linearGradient>

          {/* Folder Back Darker Gradient */}
          <linearGradient id="folderBack" x1="10" y1="20" x2="130" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7ab82e" />
            <stop offset="100%" stopColor="#4d7c0f" />
          </linearGradient>

          {/* Blue sheet gradient */}
          <linearGradient id="blueDoc" x1="45" y1="10" x2="110" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>

          {/* White sheet gradient */}
          <linearGradient id="whiteDoc" x1="60" y1="15" x2="130" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>

          {/* Inner shadow */}
          <filter id="folderShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* --- Folder Back Cover --- */}
        <path
          d="M 18 36 C 18 28 24 22 32 22 L 65 22 C 72 22 78 26 82 31 L 88 38 L 134 38 C 142 38 148 44 148 52 L 148 116 C 148 124 142 130 134 130 L 32 130 C 24 130 18 124 18 116 Z"
          fill="url(#folderBack)"
        />

        {/* --- Blue Document sticking out --- */}
        <g transform="rotate(-6 75 45)">
          <rect
            x="36"
            y="12"
            width="65"
            height="70"
            rx="5"
            fill="url(#blueDoc)"
            stroke="#1d4ed8"
            strokeWidth="1.5"
            filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"
          />
          {/* Document lines */}
          <line x1="46" y1="24" x2="88" y2="24" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" />
          <line x1="46" y1="34" x2="80" y2="34" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
          <line x1="46" y1="44" x2="72" y2="44" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* --- White Document sticking out --- */}
        <g transform="rotate(4 90 40)">
          <rect
            x="58"
            y="18"
            width="72"
            height="72"
            rx="6"
            fill="url(#whiteDoc)"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            filter="drop-shadow(0 3px 5px rgba(0,0,0,0.15))"
          />
          {/* Top tab accent */}
          <path d="M 68 18 L 88 18 C 90 18 92 20 92 22 L 92 26 L 64 26 L 64 22 C 64 20 66 18 68 18 Z" fill="#93c5fd" />
          <line x1="68" y1="36" x2="116" y2="36" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="46" x2="108" y2="46" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="56" x2="98" y2="56" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* --- Front Folder Flap (Isometric Angled Pocket) --- */}
        <g filter="url(#folderShadow)">
          <path
            d="M 12 50 C 12 42 18 36 26 36 L 62 36 C 68 36 74 40 77 45 L 84 54 L 140 54 C 148 54 154 60 154 68 L 150 122 C 149 130 143 136 135 136 L 22 136 C 14 136 8 130 8 122 Z"
            fill="url(#folderYellow)"
            stroke="#528409"
            strokeWidth="1.5"
          />
          {/* Flap Gloss Highlight */}
          <path
            d="M 26 38 L 62 38 C 67 38 72 41 75 46 L 82 56 L 138 56 C 145 56 150 61 151 68 L 150 82 C 146 70 138 66 130 66 L 78 66 L 70 56 C 66 50 60 48 54 48 L 16 48 C 17 43 21 38 26 38 Z"
            fill="white"
            fillOpacity="0.3"
          />

          {/* White Label Tag on Front Flap */}
          <rect
            x="34"
            y="76"
            width="52"
            height="32"
            rx="5"
            fill="#ffffff"
            stroke="#8ec63f"
            strokeWidth="1.5"
            filter="drop-shadow(0 1px 2px rgba(0,0,0,0.1))"
          />
          <line x1="42" y1="87" x2="78" y2="87" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="42" y1="95" x2="68" y2="95" stroke="#f1f5f9" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
