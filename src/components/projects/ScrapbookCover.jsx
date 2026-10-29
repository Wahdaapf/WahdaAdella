import React from 'react';
import { Sparkles, ExternalLink, BookOpen, Star, Heart } from 'lucide-react';
import BookmarkTicket from './BookmarkTicket';

/**
 * WashiTape: Semi-transparent masking tape with realistic jagged/torn edges
 * and subtle paper fiber lines to realistically tape items to the cover.
 */
function WashiTape({ className = '', variant = 'white' }) {
  const isYellow = variant === 'yellow';
  return (
    <div className={`pointer-events-none select-none drop-shadow-[0_2px_4px_rgba(40,30,70,0.18)] ${className}`}>
      <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="w-full h-full overflow-visible">
        {/* Torn left & right edges with jagged teeth */}
        <path
          d="M 0 0 L 100 0 L 98 4 L 100 8 L 98 12 L 100 16 L 98 20 L 100 24 L 0 24 L 2 20 L 0 16 L 2 12 L 0 8 L 2 4 Z"
          fill={isYellow ? "rgba(254, 240, 138, 0.82)" : "rgba(255, 255, 255, 0.86)"}
          stroke={isYellow ? "rgba(234, 179, 8, 0.4)" : "rgba(203, 213, 225, 0.5)"}
          strokeWidth="0.8"
        />
        {/* Subtle washi grid or fiber lines */}
        <line x1="25" y1="0" x2="25" y2="24" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1="50" y1="0" x2="50" y2="24" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1="75" y1="0" x2="75" y2="24" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1="0" y1="12" x2="100" y2="12" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="0.8" strokeDasharray="2 2" />
      </svg>
    </div>
  );
}

/**
 * ScrapbookCover: Detailed reproduction of the aesthetic pastel lavender journal / binder
 * from the reference image, rendered as rich scalable SVG & styled HTML.
 * Includes puffy 3D title, gingham photo frame with chibi avatar, botanical daisy flower,
 * gold paperclip, washi tapes, and 4 ticket-shaped tabs sticking out on the right.
 */
export default function ScrapbookCover({ onOpenBook, onSelectTab, projects = [], tabs: propTabs }) {
  // 4 bookmark tabs representing the 4 key sections/highlights from the user:
  // 1. Projects - Web and mobile projects I've built with code.
  // 2. Certificates & Achievements - My certifications and milestones along the way.
  // 3. My Designs - UI/UX designs and creative works made in Figma.
  // 4. Coming Soon - More cool stuff is on the way. Stay tuned!
  // Note: projects array in projects.js remains completely untouched.
  const defaultTabs = [
    {
      category: 'CODE & BUILD',
      titleLines: [
        'Projects',
        'Web & mobile projects',
        "I've built with code."
      ],
      highlightLineIndex: 1,
      iconType: 'cloche',
      onClick: () => {
        if (onOpenBook) onOpenBook(0);
      }
    },
    {
      category: 'MILESTONES',
      titleLines: [
        'Certificates',
        '& Achievements',
        'Milestones along the way.'
      ],
      highlightLineIndex: 1,
      iconType: 'hoodie',
      onClick: () => {
        const el = document.getElementById('certificates');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else if (onOpenBook) onOpenBook();
      }
    },
    {
      category: 'UI/UX & FIGMA',
      titleLines: [
        'My Designs',
        'UI/UX creative works',
        'Made in Figma.'
      ],
      highlightLineIndex: 1,
      iconType: 'house',
      onClick: () => {
        const el = document.getElementById('skills');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else if (onOpenBook) onOpenBook();
      }
    },
    {
      category: 'EXPLORATION',
      titleLines: [
        'Coming Soon',
        'More cool stuff is on',
        'the way. Stay tuned!'
      ],
      highlightLineIndex: 1,
      iconType: 'car',
      onClick: () => {
        if (onOpenBook) onOpenBook();
      }
    }
  ];
  const tabs = propTabs || defaultTabs;

  return (
    <div className="relative w-full max-w-[820px] mx-auto select-none py-6 flex items-center justify-center">

      {/* Anchor Container Sized to the Notebook with Room for Protruding Bookmarks */}
      <div className="relative w-[300px] sm:w-[400px] lg:w-[465px] h-[540px] sm:h-[580px] lg:h-[600px] flex-shrink-0">

        {/* ================= LAYER 1: BACK PAPER STACK, BINDER DIVIDERS & MESSY PAPERS ================= */}
        {/* Realistic Book Page Stack Thickness behind bookmarks 1 & 3, but in front of bookmarks 2 & 4 */}
        <div
          className="absolute left-[calc(100%-12px)] top-3.5 bottom-3.5 w-6 sm:w-7 rounded-r-2xl pointer-events-none z-10 shadow-sm border-y border-r border-[#d3cbb9]"
          style={{
            backgroundColor: '#f6f3eb',
            backgroundImage: `
              repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(140,120,95,0.12) 2px, rgba(140,120,95,0.12) 3px),
              linear-gradient(to right, #ded7c8 0%, #faf8f2 50%, #ded7c8 100%)
            `
          }}
        />

        {/* 1. RIGHT SIDE MESSY PAPER: Full-height Slate-Navy Folder Divider Sheet, tilted with top leaning into book */}
        <div
          className="absolute left-[calc(100%-14px)] sm:left-[calc(100%-16px)] top-1 bottom-3 w-10 sm:w-13 lg:w-14 z-0 pointer-events-none select-none drop-shadow-[0_6px_16px_rgba(25,20,50,0.25)]"
          style={{
            transform: 'rotate(1.8deg)',
            transformOrigin: 'bottom left',
          }}
        >
          <div
            className="w-full h-full rounded-r-2xl border-y border-r border-[#2c334d] relative overflow-hidden"
            style={{
              backgroundColor: '#3e4566',
              backgroundImage: `
                radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.09) 0%, transparent 60%),
                linear-gradient(to right, #303650 0%, #3e4566 40%, #4a5278 100%)
              `
            }}
          >
            {/* Faint dashed accent border running along the right edge */}
            <div className="absolute right-1.5 top-3 bottom-3 w-[1.5px] border-r border-dashed border-white/25" />

            {/* Top & Bottom index punch holes / scallops matching reference */}
            <div className="absolute top-8 right-2 w-2.5 h-2.5 rounded-full bg-[#24293d] border border-white/30" />
            <div className="absolute bottom-16 right-2 w-2.5 h-2.5 rounded-full bg-[#24293d] border border-white/30" />
          </div>
        </div>

        {/* 2. TOP BACK PAPER: "100 Flowers to Grow This Spring" spanning 80% width on the RIGHT side */}
        <div
          className="absolute -top-[28px] sm:-top-[34px] right-0 w-[80%] h-[40px] sm:h-[46px] rounded-tl-xl rounded-tr-3xl pointer-events-none select-none shadow-[0_2px_8px_rgba(50,40,90,0.12)] border-t border-x border-[#c8c4df]"
          style={{
            zIndex: 15,
            backgroundColor: '#eeebf6',
            backgroundImage: `
              repeating-linear-gradient(to bottom, transparent 0px, transparent 6px, rgba(140,130,175,0.18) 6px, rgba(140,130,175,0.18) 7px)
            `
          }}
        >
          <div className="pt-1.5 px-4 sm:px-6">
            <span
              className="text-[9px] sm:text-[10.5px] font-bold text-[#645e88]/70 tracking-wider whitespace-nowrap block"
              style={{ fontFamily: "'Caveat', 'Comic Sans MS', cursive, sans-serif" }}
            >
              100 Flowers to Grow This Spring
            </span>
          </div>
        </div>

        {/* 3. TOP WHITE MEMO NOTES PAPER: 40% width on the RIGHT side, tilted at angle with left corner tucked into book */}
        <div
          className="absolute pointer-events-none select-none drop-shadow-[0_4px_10px_rgba(40,30,80,0.15)]"
          style={{
            zIndex: 20,
            left: '52%',
            width: '40%',
            top: '1px',
            transform: 'rotate(-11deg)',
            transformOrigin: '0 0',
          }}
        >
          <div
            className="w-full h-[76px] sm:h-[86px] rounded-t-sm border border-[#e0d8c3] flex flex-col justify-start overflow-hidden"
            style={{
              backgroundColor: '#fffdf9',
              backgroundImage: `
                repeating-linear-gradient(to bottom, transparent 0px, transparent 13px, rgba(190,180,165,0.3) 13px, rgba(190,180,165,0.3) 14px)
              `
            }}
          >
            {/* Top decorative header aligned to the right where the paper sticks out */}
            <div className="w-full pt-1 px-2.5 sm:px-3 flex items-center justify-end gap-1.5">
              <span
                className="text-[7.5px] sm:text-[8.5px] font-bold tracking-wider text-[#7d7060] uppercase"
                style={{ fontFamily: "'Courier New', Courier, monospace" }}
              >
                MEMO ✦ NOTES
              </span>
              <span className="text-[6.5px] font-semibold text-[#a89d8d]">№01</span>
            </div>
          </div>
        </div>

        {/* ================= LAYER 2: 4 TICKET BOOKMARKS (ALTERNATING DEPTH & ANGLES) ================= */}
        {/* Bookmarks 2 & 4 are tucked behind the white paper stack (z-5), Bookmarks 1 & 3 sit in front (z-20) */}
        {/* Bookmark 2 is tilted downwards (3deg), Bookmark 3 is tilted upwards (-3deg) */}
        <div className="absolute left-[calc(100%-36px)] sm:left-[calc(100%-40px)] lg:left-[calc(100%-44px)] top-12 sm:top-14 bottom-14 flex flex-col justify-between w-[190px] sm:w-[240px] lg:w-[275px] pointer-events-none">
          {tabs.map((tab, idx) => {
            const isBehindPaper = idx === 1 || idx === 3;
            // Bookmark 2 (idx 1) tilted downwards, Bookmark 3 (idx 2) tilted upwards
            const rotationTransform =
              idx === 1 ? 'rotate(3.2deg)' :
                idx === 2 ? 'rotate(-3.2deg)' : 'none';

            return (
              <div
                key={idx}
                className="relative pointer-events-auto transition-transform duration-300"
                style={{
                  zIndex: isBehindPaper ? 5 : 20,
                  transform: rotationTransform,
                  transformOrigin: 'left center',
                }}
              >
                <BookmarkTicket
                  category={tab.category}
                  titleLines={tab.titleLines}
                  highlightLineIndex={tab.highlightLineIndex}
                  iconType={tab.iconType}
                  showChibi={idx === 1}
                  isActive={tab.isActive}
                  disabled={tab.disabled}
                  onClick={(e) => {
                    e?.stopPropagation();
                    if (tab.disabled) return;
                    if (tab.onClick) tab.onClick();
                    else if (onSelectTab) onSelectTab(idx);
                    else if (onOpenBook) onOpenBook();
                  }}
                />
              </div>
            );
          })}
        </div>


        {/* ================= LAYER 3: MAIN NOTEBOOK FRONT COVER (z-30, SITS IN FRONT OVER ALL BOOKMARKS) ================= */}
        <div
          onClick={onOpenBook}
          className="group relative w-full h-full rounded-3xl p-5 sm:p-6 lg:p-6.5 shadow-[0_22px_60px_-12px_rgba(20,80,120,0.45),0_8px_20px_-5px_rgba(0,0,0,0.22)] cursor-pointer transition-all duration-300 hover:shadow-[0_28px_70px_-10px_rgba(20,80,120,0.58)] overflow-visible flex flex-col justify-between z-30"
          style={{
            backgroundColor: '#299ee6',
            backgroundImage: `
              radial-gradient(ellipse at 50% 12%, rgba(255,255,255,0.45) 0%, transparent 55%),
              radial-gradient(circle at 85% 20%, rgba(210,245,255,0.3) 0%, transparent 45%),
              radial-gradient(circle at 20% 85%, rgba(5,90,56,0.35) 0%, transparent 60%),
              linear-gradient(175deg, #4cbbf8 0%, #299ee6 28%, #1c8ecc 55%, #1579b2 78%, #0f6191 100%)
            `
          }}
        >
          {/* ================= AUTHENTIC KERTAS BUFFALO EMBOSSED GRAIN TEXTURE ================= */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none z-0">
            <svg className="w-full h-full opacity-35 mix-blend-overlay">
              <filter id="buffaloGrainFilter">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" result="noise" />
                <feDiffuseLighting in="noise" lightingColor="#ffffff" surfaceScale="1.2" result="light">
                  <feDistantLight azimuth="45" elevation="55" />
                </feDiffuseLighting>
                <feBlend mode="multiply" in="SourceGraphic" in2="light" />
              </filter>
              <rect width="100%" height="100%" filter="url(#buffaloGrainFilter)" fill="#38adf6" />
            </svg>
          </div>

          {/* Subtle Spine Texture / Left Crease */}
          <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-r from-black/15 via-black/5 to-transparent rounded-l-[22px] pointer-events-none" />
          <div className="absolute left-5 sm:left-7 top-0 bottom-0 w-[1.5px] bg-white/25 pointer-events-none" />

          {/* Left Watermark Text "LOVE AND DEEPSPACE" matching the reference book */}
          <div className="absolute left-2.5 top-24 bottom-28 w-8 pointer-events-none select-none opacity-[0.06] overflow-hidden flex items-center justify-center">
            <span
              className="text-3xl font-black text-white uppercase tracking-widest -rotate-90 whitespace-nowrap"
              style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
            >
              Certificates & Achievements
            </span>
          </div>

          {/* Top Paperclip (SVG) - clips the right-side memo paper */}
          <div className="absolute -top-3.5 right-20 sm:right-28 z-40 pointer-events-none drop-shadow-md">
            <svg width="28" height="48" viewBox="0 0 28 48" fill="none">
              <path
                d="M 8 18 L 8 36 C 8 41 12 45 17 45 C 22 45 26 41 26 36 L 26 12 C 26 6 21 2 15 2 C 9 2 4 6 4 12 L 4 38"
                stroke="#eab308"
                strokeWidth="3.2"
                strokeLinecap="round"
                className="drop-shadow-xs"
              />
              <path
                d="M 8 18 L 8 36 C 8 41 12 45 17 45 C 22 45 26 41 26 36 L 26 12 C 26 6 21 2 15 2 C 9 2 4 6 4 12 L 4 38"
                stroke="#fef08a"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Top Left Cow Sticker */}
          <div
            className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-20 h-20 sm:w-24 sm:h-24 rotate-[-12deg] flex items-center justify-center z-40 pointer-events-none select-none"
            style={{
              filter: 'drop-shadow(0 0 2px #ffffff) drop-shadow(0 0 3px #ffffff) drop-shadow(0 5px 10px rgba(0,0,0,0.28))',
            }}
          >
            <img
              src="/images/cow-full.svg"
              alt="Dairy Cow Sticker"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Top Corner Cowbell & Milk Stickers */}
          <div className="absolute top-2.5 right-4 sm:right-5 flex items-center gap-1.5 pointer-events-none select-none z-20">
            <img
              src="/images/cowbell.svg"
              alt="Cowbell"
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain -rotate-12 drop-shadow-md"
            />
            <img
              src="/images/milk.svg?v=2"
              alt="Milk Bottle"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain rotate-12 drop-shadow-md"
            />
          </div>

            {/* ================= TITLE: "Projects to Fall For" (Puffy 3D Bubble Text with Rich Drop Shadow) ================= */}
            <div className="pt-2 sm:pt-4 pb-2 text-center relative z-10">
              <svg
                viewBox="0 0 340 110"
                className="w-full max-w-[310px] sm:max-w-[350px] mx-auto filter drop-shadow-[0_12px_20px_rgba(25,16,60,0.55)] drop-shadow-[0_4px_6px_rgba(20,10,45,0.4)]"
              >
                <defs>
                  {/* SVG Puffy Drop Shadow Filter */}
                  <filter id="puffyTitleShadow" x="-20%" y="-20%" width="150%" height="160%">
                    <feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="#1a0f40" floodOpacity="0.65" />
                    <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#10062a" floodOpacity="0.45" />
                  </filter>
                  {/* Yellow Butter Gradient */}
                  <linearGradient id="bubbleYellow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="25%" stopColor="#fff8db" />
                    <stop offset="70%" stopColor="#fef08a" />
                    <stop offset="100%" stopColor="#facc15" />
                  </linearGradient>
                  {/* 3D Extrusion Shadow Gradient */}
                  <linearGradient id="bubbleShadow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c2831f" />
                    <stop offset="100%" stopColor="#8d5612" />
                  </linearGradient>
                </defs>

                {/* Title: "My Highlights" */}
                <g filter="url(#puffyTitleShadow)">
                  {/* Deep Drop Shadow Base layer */}
                  <text
                    x="170"
                    y="95"
                    textAnchor="middle"
                    fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                    fontWeight="900"
                    fontSize="51"
                    fill="#2c1404"
                    stroke="#2c1404"
                    strokeWidth="8"
                    strokeLinejoin="round"
                    opacity="0.4"
                  >
                    My Highlights
                  </text>
                  {/* 3D Extrude layer */}
                  <text
                    x="170"
                    y="92"
                    textAnchor="middle"
                    fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                    fontWeight="900"
                    fontSize="51"
                    fill="url(#bubbleShadow)"
                    stroke="#7c4711"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  >
                    My Highlights
                  </text>
                  {/* White Outline Cushion */}
                  <text
                    x="170"
                    y="89"
                    textAnchor="middle"
                    fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                    fontWeight="900"
                    fontSize="51"
                    fill="#ffffff"
                    stroke="#ffffff"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  >
                    My Highlights
                  </text>
                  {/* Main Yellow Body */}
                  <text
                    x="170"
                    y="88"
                    textAnchor="middle"
                    fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                    fontWeight="900"
                    fontSize="51"
                    fill="url(#bubbleYellow)"
                    stroke="#78350f"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  >
                    My Highlights
                  </text>
                  {/* Yellow Heart Accents */}
                  <path
                    d="M 68 76 C 68 72 72 70 75 70 C 78 70 80 73 80 76 C 80 81 75 84 75 84 C 75 84 70 81 70 76 Z"
                    fill="#facc15"
                    stroke="#854d0e"
                    strokeWidth="1"
                  />
                  <path
                    d="M 276 68 C 276 65 279 63 282 63 C 285 63 286 65 286 68 C 286 72 282 75 282 75 C 282 75 278 72 278 68 Z"
                    fill="#facc15"
                    stroke="#854d0e"
                    strokeWidth="0.9"
                  />
                </g>
              </svg>
            </div>

            {/* ================= MAIN GINGHAM PHOTO FRAME ================= */}
            <div className="relative mx-auto w-[240px] sm:w-[275px] md:w-[295px] aspect-[1/0.92] rounded-3xl bg-amber-50 p-2 sm:p-2.5 shadow-xl border-2 border-white/80 rotate-[-1deg] z-10 my-auto">
              {/* Torn Washi Masking Tape 1 - Top Center: Sticks frame top to cover */}
              <WashiTape className="absolute -top-3 left-1/2 -translate-x-1/2 w-[80px] sm:w-[96px] h-[20px] sm:h-[24px] z-30 rotate-[1.5deg]" variant="white" />

              {/* Torn Washi Masking Tape 2 - Bottom Right: Diagonally tapes corner to cover */}
              <WashiTape className="absolute -bottom-2.5 -right-2.5 w-[70px] sm:w-[84px] h-[18px] sm:h-[22px] z-30 rotate-[-35deg]" variant="yellow" />

              {/* Gingham / Plaid Pattern Background */}
              <div
                className="w-full h-full rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-center relative overflow-hidden shadow-inner border border-amber-200/60"
                style={{
                  backgroundColor: '#fef3c7',
                  backgroundImage: `
                  repeating-linear-gradient(0deg, rgba(251, 191, 36, 0.22) 0px, rgba(251, 191, 36, 0.22) 14px, transparent 14px, transparent 28px),
                  repeating-linear-gradient(90deg, rgba(251, 191, 36, 0.22) 0px, rgba(251, 191, 36, 0.22) 14px, transparent 14px, transparent 28px)
                `
                }}
              >
                {/* Milking Cow SVG Illustration */}
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-md bg-white flex items-center justify-center p-1.5">
                  <img
                    src="/images/milking-cow.svg"
                    alt="Farmer milking cow illustration"
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                  />

                  {/* Golden Sparkle Star Badge on top-right of photo */}
                  <div className="absolute top-2 right-2 text-yellow-400 drop-shadow-md text-xl animate-pulse pointer-events-none">
                    ✦
                  </div>
                </div>

                {/* Terrarium Capsule Sticker on bottom-right */}
                <div className="absolute -bottom-1 -right-2 w-11 h-11 rounded-full bg-white/95 p-0.5 shadow-md border border-purple-200 rotate-[12deg] flex items-center justify-center pointer-events-none z-20">
                  <div className="w-full h-full rounded-full bg-gradient-to-b from-sky-100 to-indigo-100 flex items-center justify-center">
                    <span className="text-sm">🛸</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom spacer for vertical balance above the embossed lines */}
            <div className="h-8 sm:h-10 shrink-0 pointer-events-none" />

            {/* ================= BOTTOM LEFT DAISY BOUQUET (OVERLAPPING PHOTO FRAME) ================= */}
            <div className="absolute bottom-3 sm:bottom-6 md:bottom-8 -left-16 sm:-left-22 md:-left-26 w-[280px] sm:w-[330px] md:w-[370px] z-30 pointer-events-none select-none origin-bottom -rotate-[8deg]">
              <img
                src="/images/daisy.svg"
                alt="Daisy Bouquet"
                className="w-full h-auto object-contain drop-shadow-[0_10px_25px_rgba(40,30,70,0.35)]"
              />
            </div>
            {/* Washi Masking Tape taping the bouquet stems down to the cover */}
            <WashiTape className="absolute bottom-12 sm:bottom-16 md:bottom-20 left-6 sm:left-8 md:left-15 w-[95px] sm:w-[115px] h-[24px] sm:h-[28px] z-40 rotate-[7deg]" variant="white" />
            {/* ================= 3 EMBOSSED HORIZONTAL LINES AT BOTTOM OF COVER (MATCHING REFERENCE) ================= */}
            <div className="absolute bottom-5 sm:bottom-6 left-6 sm:left-8 right-6 sm:right-8 flex flex-col gap-1.5 pointer-events-none z-10">
              {/* Line 1 */}
              <div className="w-full h-[1.5px] bg-black/25 shadow-[0_1px_0_rgba(255,255,255,0.25)] rounded-full" />
              {/* Line 2 */}
              <div className="w-full h-[1.5px] bg-black/25 shadow-[0_1px_0_rgba(255,255,255,0.25)] rounded-full" />
              {/* Line 3 */}
              <div className="w-full h-[1.5px] bg-black/25 shadow-[0_1px_0_rgba(255,255,255,0.25)] rounded-full" />
            </div>

            {/* Bottom Watermark: "LOVE AND DEEPSPACE  ×  ☼" matching reference */}
            <div className="absolute bottom-1 sm:bottom-1.5 left-0 right-0 flex items-center justify-center gap-3 pointer-events-none z-10 select-none opacity-40">
              <span
                className="text-[7px] sm:text-[8px] font-bold text-white tracking-[0.25em] uppercase"
                style={{ fontFamily: "'Cinzel', 'Trajan Pro', serif, sans-serif" }}
              >
                Certificates & Achievements
              </span>
              <span className="text-[9px] text-white">×</span>
              <span className="text-[9px] text-white">☼</span>
            </div>

            {/* Interactive Floating "Click to Open Book" Hint Badge */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-40 bg-white text-[#055a38] px-4 py-1.5 rounded-full shadow-lg border-2 border-[#8ec63f] font-extrabold text-xs sm:text-sm tracking-wide flex items-center gap-2 group-hover:bg-[#8ec63f] group-hover:text-white group-hover:border-[#65a30d] group-hover:scale-105 transition-all">
              <BookOpen className="w-4 h-4 text-[#055a38] group-hover:text-white transition-colors" />
              <span>Click to Open Book 📖</span>
            </div>

        </div>

      </div>

    </div>
  )
}
