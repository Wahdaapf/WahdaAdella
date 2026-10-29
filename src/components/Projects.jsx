import React from 'react';
import { motion } from 'framer-motion';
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
        background: 'linear-gradient(135deg, #e4f7cf 0%, #f2fbe8 50%, #daf3be 100%)',
      }}
    >
      {/* ========================================================================= */}
      {/* BACKGROUND DECORATIONS: GIANT OUTLINED TEXT, HALFTONE DOTS & STRIPES    */}
      {/* ========================================================================= */}

      {/* 1. GIANT HOLLOW OUTLINED TEXT ("PROJECTS") INFINITE LEFT MARQUEE */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center -z-0">
        <motion.div
          className="flex items-center w-max opacity-35 will-change-transform"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="text-[220px] sm:text-[280px] lg:text-[320px] font-black leading-none tracking-[0.11em] whitespace-nowrap pr-20 sm:pr-28 lg:pr-36 select-none flex-shrink-0"
              style={{
                fontFamily: "'Impact', 'Arial Black', sans-serif",
                color: 'transparent',
                WebkitTextStroke: '3.5px #8ec63f',
              }}
            >
              PROJECTS
            </span>
          ))}
        </motion.div>
      </div>

      {/* 2. HALFTONE POLKA DOT MATRIX PATTERNS (TOP RIGHT & BOTTOM LEFT) */}
      <div className="absolute top-4 right-6 w-52 h-44 pointer-events-none opacity-45 -z-0">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="greenHalftone" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="7" cy="7" r="2.8" fill="#70b32d" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#greenHalftone)" />
        </svg>
      </div>

      <div className="absolute bottom-6 left-12 w-48 h-36 pointer-events-none opacity-35 -z-0">
        <svg width="100%" height="100%">
          <rect width="100%" height="100%" fill="url(#greenHalftone)" />
        </svg>
      </div>

      {/* 3. VERTICAL ACCENT STRIPES ON THE FAR LEFT */}
      <div className="absolute top-0 bottom-0 left-3 sm:left-6 flex items-center gap-1.5 pointer-events-none opacity-60 -z-0">
        {/* Main thick vertical bar */}
        <div className="w-2.5 h-full bg-[#8ec63f] rounded-full" />
        {/* Thin bar 1 */}
        <div className="w-1 h-full bg-[#8ec63f]" />
        {/* Thin bar 2 */}
        <div className="w-1 h-full bg-[#8ec63f]" />
      </div>

      {/* 4. FLOATING HEART & STAR SPARKLE DOODLES */}
      <div className="absolute top-12 left-28 text-[#70b32d] text-2xl font-bold opacity-75 pointer-events-none animate-pulse">
        ✦
      </div>
      <div className="absolute top-20 right-28 text-[#8ec63f] text-3xl opacity-60 pointer-events-none">
        ♡
      </div>
      <div className="absolute bottom-16 right-16 text-[#70b32d] text-xl font-bold opacity-60 pointer-events-none">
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
