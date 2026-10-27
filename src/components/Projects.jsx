import React from 'react';
import { projects } from '../data/projects';
import FlipBook from './projects/FlipBook';

/**
 * Projects Section: Styled after the Honkai Star Rail anime banner reference.
 * Features:
 * - Soft ice-blue anime aesthetic background.
 * - Giant hollow outlined background text ("HONKAI").
 * - Vertical blue accent stripes on the left.
 * - Halftone polka-dot matrix patterns and star sparkles.
 * - Left side 3 words ("WELCOME HONKAI STAR RAIL") when closed.
 * - Closed scrapbook book on the right side with meai.png photo.
 * - Unmodified, centered 2-page spread when book is opened.
 */
export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen lg:h-[100dvh] lg:max-h-[100dvh] py-3 sm:py-5 lg:py-6 px-3 sm:px-6 lg:px-8 overflow-hidden select-none flex flex-col justify-center items-center"
      style={{
        background: 'linear-gradient(135deg, #dbe8fa 0%, #edf4fd 50%, #d8e6f8 100%)',
      }}
    >
      {/* ========================================================================= */}
      {/* BACKGROUND DECORATIONS: GIANT OUTLINED TEXT, HALFTONE DOTS & STRIPES    */}
      {/* ========================================================================= */}

      {/* 1. GIANT HOLLOW OUTLINED TEXT ("HONKAI") SPANNING ACROSS BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center -z-0">
        <svg
          viewBox="0 0 1400 650"
          className="w-full h-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Giant Hollow Outlined Letters */}
          <text
            x="50%"
            y="56%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="none"
            stroke="#6595df"
            strokeWidth="3.5"
            fontFamily="'Impact', 'Arial Black', sans-serif"
            fontSize="320"
            letterSpacing="36"
            fontWeight="900"
          >
            PROJECTS
          </text>
        </svg>
      </div>

      {/* 2. HALFTONE POLKA DOT MATRIX PATTERNS (TOP RIGHT & BOTTOM LEFT) */}
      <div className="absolute top-4 right-6 w-52 h-44 pointer-events-none opacity-45 -z-0">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="blueHalftone" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="7" cy="7" r="2.8" fill="#3b75cb" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueHalftone)" />
        </svg>
      </div>

      <div className="absolute bottom-6 left-12 w-48 h-36 pointer-events-none opacity-35 -z-0">
        <svg width="100%" height="100%">
          <rect width="100%" height="100%" fill="url(#blueHalftone)" />
        </svg>
      </div>

      {/* 3. VERTICAL ACCENT STRIPES ON THE FAR LEFT (Like the reference banner) */}
      <div className="absolute top-0 bottom-0 left-3 sm:left-6 flex items-center gap-1.5 pointer-events-none opacity-60 -z-0">
        {/* Main thick vertical bar */}
        <div className="w-2.5 h-full bg-[#3b75cb] rounded-full" />
        {/* Thin bar 1 */}
        <div className="w-1 h-full bg-[#3b75cb]" />
        {/* Thin bar 2 */}
        <div className="w-1 h-full bg-[#3b75cb]" />
      </div>

      {/* 4. FLOATING HEART & STAR SPARKLE DOODLES */}
      <div className="absolute top-12 left-28 text-[#5387da] text-2xl font-bold opacity-75 pointer-events-none animate-pulse">
        ✦
      </div>
      <div className="absolute top-20 right-28 text-[#3b75cb] text-3xl opacity-60 pointer-events-none">
        ♡
      </div>
      <div className="absolute bottom-16 right-16 text-[#5387da] text-xl font-bold opacity-60 pointer-events-none">
        ★
      </div>

      {/* ========================================================================= */}
      {/* MAIN CONTENT: 3D FLIPBOOK (Closed on right with 3 words on left / Open)  */}
      {/* ========================================================================= */}
      <div className="w-full max-w-[1360px] mx-auto z-10 relative flex-1 flex flex-col justify-center items-center min-h-0 h-full">
        <FlipBook projects={projects} />
      </div>

    </section>
  );
}
