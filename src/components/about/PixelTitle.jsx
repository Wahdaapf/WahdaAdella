import React from 'react';

/**
 * PixelTitle: "ABOUT ME" rendered with retro 3D pixel block styling,
 * thick white sticker border, vibrant cyan face, dark navy border,
 * and isometric pixel extrusion.
 */
export default function PixelTitle({ className = "" }) {
  return (
    <div className={`relative inline-block select-none ${className}`}>
      <svg
        viewBox="-10 -6 450 82"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-[360px] sm:max-w-[420px] lg:max-w-[460px] drop-shadow-md overflow-visible"
        style={{ imageRendering: 'pixelated' }}
      >
        <defs>
          <clipPath id="topHalfClipV2">
            <rect x="-10" y="-6" width="450" height="36" />
          </clipPath>
        </defs>

        {/* ================= LAYER 0: THICK WHITE STICKER BORDER ================= */}
        {/* Shadow offset white pass */}
        <text
          x="6"
          y="56"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="16"
          strokeLinejoin="miter"
          fontFamily="'Silkscreen', 'Press Start 2P', monospace"
          fontSize="46"
          fontWeight="900"
          letterSpacing="4px"
        >
          ABOUT ME
        </text>

        {/* Front face white pass */}
        <text
          x="0"
          y="50"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="16"
          strokeLinejoin="miter"
          fontFamily="'Silkscreen', 'Press Start 2P', monospace"
          fontSize="46"
          fontWeight="900"
          letterSpacing="4px"
        >
          ABOUT ME
        </text>

        {/* ================= LAYER 3: 3D PIXEL EXTRUSION / DEEP NAVY (+6px offset) ================= */}
        <text
          x="6"
          y="56"
          fill="#172554"
          stroke="#172554"
          strokeWidth="7"
          strokeLinejoin="miter"
          fontFamily="'Silkscreen', 'Press Start 2P', monospace"
          fontSize="46"
          fontWeight="900"
          letterSpacing="4px"
        >
          ABOUT ME
        </text>

        {/* ================= LAYER 2: MID-EXTRUSION / ROYAL BLUE (+3px offset) ================= */}
        <text
          x="3"
          y="53"
          fill="#1e40af"
          stroke="#1e40af"
          strokeWidth="7"
          strokeLinejoin="miter"
          fontFamily="'Silkscreen', 'Press Start 2P', monospace"
          fontSize="46"
          fontWeight="900"
          letterSpacing="4px"
        >
          ABOUT ME
        </text>

        {/* ================= LAYER 1: FRONT FACE / VIBRANT CYAN WITH CRISP NAVY BORDER ================= */}
        <text
          x="0"
          y="50"
          fill="#38bdf8"
          stroke="#1e3a8a"
          strokeWidth="4"
          strokeLinejoin="miter"
          fontFamily="'Silkscreen', 'Press Start 2P', monospace"
          fontSize="46"
          fontWeight="900"
          letterSpacing="4px"
        >
          ABOUT ME
        </text>

        {/* Top Highlight Pixel Specular */}
        <text
          x="0"
          y="50"
          fill="#bae6fd"
          fontFamily="'Silkscreen', 'Press Start 2P', monospace"
          fontSize="46"
          fontWeight="900"
          letterSpacing="4px"
          clipPath="url(#topHalfClipV2)"
          opacity="0.38"
        >
          ABOUT ME
        </text>
      </svg>
    </div>
  );
}
