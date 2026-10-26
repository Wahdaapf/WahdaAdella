import React from 'react';

/**
 * DaisyFlower: Aesthetic botanical SVG illustration of blooming daisy flowers
 * (main blossom, companion blossom, lobed leaves, stems, and washi tape)
 * designed to look like real pressed daisies taped into a scrapbook.
 */
export default function DaisyFlower({ className = '' }) {
  const uniqueId = React.useId().replace(/:/g, '');

  // 14 petals for main daisy (center at 56, 40)
  const mainPetalAngles = Array.from({ length: 14 }, (_, i) => (360 / 14) * i);
  // 12 petals for secondary smaller daisy (center at 26, 62)
  const smallPetalAngles = Array.from({ length: 12 }, (_, i) => (360 / 12) * i);

  return (
    <div className={`relative select-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 110 135"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-[0_4px_12px_rgba(40,30,70,0.18)]"
      >
        <defs>
          {/* Petal Gradient: Crisp white with subtle soft cream depth */}
          <linearGradient id={`petalGrad-${uniqueId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#fffffb" />
            <stop offset="100%" stopColor="#f5efe6" />
          </linearGradient>

          {/* Golden Center Disc Gradient */}
          <radialGradient id={`centerGrad-${uniqueId}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="45%" stopColor="#eab308" />
            <stop offset="85%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#a16207" />
          </radialGradient>

          {/* Stem Gradient */}
          <linearGradient id={`stemGrad-${uniqueId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="50%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Soft Shadow for layered petals */}
          <filter id={`petalShadow-${uniqueId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="0.8" floodColor="#7c6e5e" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* ================= 1. GREEN STEMS & LOBED LEAVES ================= */}
        {/* Main curved stem */}
        <path
          d="M 56 42 C 54 65 52 90 44 130"
          stroke={`url(#stemGrad-${uniqueId})`}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Main stem highlight */}
        <path
          d="M 56.5 44 C 54.5 66 52.8 90 45 128"
          stroke="#86efac"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />

        {/* Secondary branch for small daisy */}
        <path
          d="M 26 64 C 32 78 40 88 49 98"
          stroke={`url(#stemGrad-${uniqueId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 26.5 65 C 32.5 78 40 88 48.5 97"
          stroke="#86efac"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />

        {/* Lobed Daisy Leaf 1 - Left */}
        <path
          d="M 52 82 C 40 78 30 79 24 74 C 28 83 34 86 48 89 Z"
          fill="#16a34a"
          stroke="#15803d"
          strokeWidth="0.8"
        />
        <path
          d="M 50 83 C 41 81 33 80 27 76"
          stroke="#86efac"
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Lobed Daisy Leaf 2 - Right */}
        <path
          d="M 50 94 C 62 90 74 93 80 88 C 75 98 68 101 47 101 Z"
          fill="#15803d"
          stroke="#166534"
          strokeWidth="0.8"
        />
        <path
          d="M 50 95 C 60 93 69 93 76 90"
          stroke="#86efac"
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* ================= 2. SECONDARY SMALLER DAISY (Left, tilted) ================= */}
        <g transform="translate(0, 0)">
          {/* Radiating Petals */}
          {smallPetalAngles.map((angle, idx) => (
            <g key={idx} transform={`rotate(${angle}, 26, 62)`}>
              <path
                d="M 26 62 C 24 53 23 44 26 42 C 29 44 28 53 26 62 Z"
                fill={`url(#petalGrad-${uniqueId})`}
                stroke="#ded7cb"
                strokeWidth="0.5"
                filter={`url(#petalShadow-${uniqueId})`}
              />
            </g>
          ))}
          {/* Center Golden Disc */}
          <circle
            cx="26"
            cy="62"
            r="6"
            fill={`url(#centerGrad-${uniqueId})`}
            stroke="#b45309"
            strokeWidth="0.6"
          />
          {/* Stippling Seed Dots */}
          <circle cx="24.5" cy="60.5" r="0.6" fill="#78350f" opacity="0.75" />
          <circle cx="27.5" cy="61" r="0.6" fill="#78350f" opacity="0.75" />
          <circle cx="25.5" cy="63.5" r="0.6" fill="#78350f" opacity="0.75" />
        </g>

        {/* ================= 3. MAIN GLORIOUS DAISY (Top center) ================= */}
        <g transform="translate(0, 0)">
          {/* Radiating Petals */}
          {mainPetalAngles.map((angle, idx) => (
            <g key={idx} transform={`rotate(${angle}, 56, 40)`}>
              {/* Petal shape with delicate rounded tip & natural curve */}
              <path
                d="M 56 40 C 53.2 27 52.2 14 56 10 C 59.8 14 58.8 27 56 40 Z"
                fill={`url(#petalGrad-${uniqueId})`}
                stroke="#ded7cb"
                strokeWidth="0.55"
                filter={`url(#petalShadow-${uniqueId})`}
              />
              {/* Subtle petal mid-crease */}
              <line
                x1="56"
                y1="36"
                x2="56"
                y2="15"
                stroke="#e2dacd"
                strokeWidth="0.4"
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>
          ))}

          {/* Golden Floret Disc Core */}
          <circle
            cx="56"
            cy="40"
            r="9.5"
            fill={`url(#centerGrad-${uniqueId})`}
            stroke="#a16207"
            strokeWidth="0.8"
            className="drop-shadow-xs"
          />

          {/* Botanical Florets Texture (Pollen seeds) */}
          {/* Outer circle of dots */}
          <circle cx="51.5" cy="37" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="54" cy="34" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="58" cy="34" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="60.5" cy="37" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="61.5" cy="41" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="59.5" cy="44.5" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="56" cy="46" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="52.5" cy="44.5" r="0.7" fill="#78350f" opacity="0.8" />
          <circle cx="50.5" cy="41" r="0.7" fill="#78350f" opacity="0.8" />
          {/* Inner circle of dots */}
          <circle cx="54.5" cy="38" r="0.6" fill="#78350f" opacity="0.7" />
          <circle cx="57.5" cy="38" r="0.6" fill="#78350f" opacity="0.7" />
          <circle cx="57" cy="41.5" r="0.6" fill="#78350f" opacity="0.7" />
          <circle cx="54" cy="41.5" r="0.6" fill="#78350f" opacity="0.7" />
          {/* Core glow */}
          <circle cx="54.5" cy="37.5" r="2.2" fill="#fef08a" opacity="0.45" />
        </g>

        {/* ================= 4. REALISTIC WASHI MASKING TAPE OVER STEMS ================= */}
        {/* Taped diagonally across the stems near the bottom */}
        <g transform="translate(18, 106) rotate(-12)">
          {/* Drop shadow of tape */}
          <path
            d="M 0 0 L 56 0 L 54 3 L 56 6 L 54 9 L 56 12 L 54 15 L 56 18 L 0 18 L 2 15 L 0 12 L 2 9 L 0 6 L 2 3 Z"
            fill="rgba(40,30,70,0.14)"
            transform="translate(1, 2)"
          />
          {/* Main Translucent Washi Tape Body with Jagged Torn Ends */}
          <path
            d="M 0 0 L 56 0 L 54 3 L 56 6 L 54 9 L 56 12 L 54 15 L 56 18 L 0 18 L 2 15 L 0 12 L 2 9 L 0 6 L 2 3 Z"
            fill="#ffffff"
            fillOpacity="0.84"
            stroke="#cbd5e1"
            strokeWidth="0.7"
          />
          {/* Cute Washi Grid Lines */}
          <line x1="14" y1="0" x2="14" y2="18" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity="0.8" />
          <line x1="28" y1="0" x2="28" y2="18" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity="0.8" />
          <line x1="42" y1="0" x2="42" y2="18" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity="0.8" />
          <line x1="0" y1="9" x2="56" y2="9" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
}
