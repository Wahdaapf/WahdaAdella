import React from 'react';
import { Sparkles, ExternalLink, BookOpen, Star, Heart } from 'lucide-react';

/**
 * ScrapbookCover: Detailed reproduction of the aesthetic pastel lavender journal / binder
 * from the reference image, rendered as rich scalable SVG & styled HTML.
 * Includes puffy 3D title, gingham photo frame with chibi avatar, lavender flowers,
 * gold paperclip, washi tapes, and 4 ticket-shaped tabs sticking out on the right.
 */
export default function ScrapbookCover({ onOpenBook, onSelectTab, projects = [] }) {
  // 4 tabs matching the reference ticket aesthetic
  const tabs = [
    {
      category: 'PLAN: ENTERPRISE',
      title: projects[0]?.title || 'Nova Dashboard Analytics',
      icon: '📊',
      chibi: '🐱',
      accent: 'from-amber-100 to-amber-50',
    },
    {
      category: 'PLAN: STOREFRONT',
      title: projects[1]?.title || 'Aura Commerce Storefront',
      icon: '🛒',
      chibi: '🎀',
      accent: 'from-rose-100 to-rose-50',
    },
    {
      category: 'PLAN: WORKFLOW',
      title: projects[2]?.title || 'TaskFlow Kanban Board',
      icon: '⚡',
      chibi: '⭐',
      accent: 'from-indigo-100 to-indigo-50',
    },
    {
      category: 'PLAN: COMMUNITY',
      title: projects[3]?.title || 'DevPulse Tech Blog',
      icon: '🌐',
      chibi: '🍀',
      accent: 'from-emerald-100 to-emerald-50',
    },
  ];

  return (
    <div className="relative w-full max-w-[760px] mx-auto select-none py-6">
      
      {/* Outer Floating Container with Depth Shadows */}
      <div className="relative flex items-center justify-center">

        {/* ================= MAIN NOTEBOOK / JOURNAL COVER ================= */}
        <div
          onClick={onOpenBook}
          className="group relative w-[320px] sm:w-[420px] lg:w-[495px] h-[540px] sm:h-[580px] lg:h-[600px] rounded-3xl p-5 sm:p-6 lg:p-6.5 shadow-[0_20px_55px_-12px_rgba(65,55,120,0.45),0_8px_20px_-5px_rgba(0,0,0,0.2)] border-4 border-[#8e88c5] cursor-pointer transition-all duration-300 hover:shadow-[0_25px_65px_-10px_rgba(80,70,150,0.55)] hover:scale-[1.01] overflow-visible flex flex-col justify-between"
          style={{
            backgroundColor: '#918ed9',
            backgroundImage: `
              radial-gradient(ellipse at 50% 12%, rgba(255,255,255,0.48) 0%, transparent 60%),
              radial-gradient(circle at 82% 10%, rgba(255,255,255,0.25) 0%, transparent 40%),
              radial-gradient(circle at 15% 90%, rgba(100,90,165,0.25) 0%, transparent 50%),
              repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1.5px, transparent 1.5px, transparent 5px),
              linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px),
              linear-gradient(160deg, #a4a2ec 0%, #9593e0 35%, #8885d5 70%, #7875c6 100%)
            `,
            backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 5px, 20px 20px, 20px 20px, 100% 100%'
          }}
        >
          {/* Subtle Spine Texture / Left Crease */}
          <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-r from-black/15 via-black/5 to-transparent rounded-l-[22px] pointer-events-none" />
          <div className="absolute left-5 sm:left-7 top-0 bottom-0 w-[1.5px] bg-white/25 pointer-events-none" />

          {/* Left Watermark Text "LOVE AND DEEPSPACE" matching the reference book */}
          <div className="absolute left-2.5 top-24 bottom-28 w-8 pointer-events-none select-none opacity-[0.06] overflow-hidden flex items-center justify-center">
            <span
              className="text-3xl font-black text-white uppercase tracking-widest -rotate-90 whitespace-nowrap"
              style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
            >
              LOVE &amp; DEEPSPACE
            </span>
          </div>

          {/* Top Paperclip (SVG) */}
          <div className="absolute -top-3.5 left-24 sm:left-32 z-30 pointer-events-none drop-shadow-md">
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

          {/* Top Circular Stamp / Sticker - "100 Flowers to Grow" */}
          <div className="absolute -top-2.5 -left-2.5 sm:-left-3 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 p-1 shadow-md border-2 border-dashed border-purple-300 rotate-[-12deg] flex items-center justify-center z-20 pointer-events-none">
            <div className="w-full h-full rounded-full bg-purple-100 flex flex-col items-center justify-center text-center p-0.5">
              <span className="text-[14px]">🌸</span>
              <span className="text-[7px] font-black tracking-tighter text-purple-700 leading-none">SPRING</span>
            </div>
          </div>

          {/* Top Corner Star Sparkles */}
          <div className="absolute top-3 right-6 text-yellow-300 drop-shadow flex gap-1 pointer-events-none animate-pulse">
            <span className="text-xs">✦</span>
            <span className="text-lg">★</span>
          </div>

          {/* ================= TITLE: "Projects to Fall For" (Puffy 3D Bubble Text) ================= */}
          <div className="pt-2 sm:pt-4 pb-2 text-center relative z-10">
            <svg viewBox="0 0 340 110" className="w-full max-w-[310px] sm:max-w-[350px] mx-auto drop-shadow-[0_4px_10px_rgba(95,85,150,0.18)]">
              <defs>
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

              {/* Line 1: "Projects to" */}
              <g>
                {/* 3D Extrude layer */}
                <text
                  x="170"
                  y="46"
                  textAnchor="middle"
                  fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                  fontWeight="900"
                  fontSize="38"
                  fill="url(#bubbleShadow)"
                  stroke="#7c4711"
                  strokeWidth="6"
                  strokeLinejoin="round"
                >
                  Projects to
                </text>
                {/* White Outline Cushion */}
                <text
                  x="170"
                  y="43"
                  textAnchor="middle"
                  fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                  fontWeight="900"
                  fontSize="38"
                  fill="#ffffff"
                  stroke="#ffffff"
                  strokeWidth="5"
                  strokeLinejoin="round"
                >
                  Projects to
                </text>
                {/* Main Yellow Body */}
                <text
                  x="170"
                  y="42"
                  textAnchor="middle"
                  fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                  fontWeight="900"
                  fontSize="38"
                  fill="url(#bubbleYellow)"
                  stroke="#78350f"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                >
                  Projects to
                </text>
                {/* Cute Heart in letter 'o' */}
                <path
                  d="M 288 30 C 288 28 290 26 292 26 C 294 26 295 28 295 30 C 295 33 292 35 292 35 C 292 35 289 33 289 30 Z"
                  fill="#facc15"
                  stroke="#854d0e"
                  strokeWidth="0.8"
                />
              </g>

              {/* Line 2: "Fall For" */}
              <g>
                {/* 3D Extrude layer */}
                <text
                  x="170"
                  y="92"
                  textAnchor="middle"
                  fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                  fontWeight="900"
                  fontSize="48"
                  fill="url(#bubbleShadow)"
                  stroke="#7c4711"
                  strokeWidth="7"
                  strokeLinejoin="round"
                >
                  Fall For
                </text>
                {/* White Outline Cushion */}
                <text
                  x="170"
                  y="89"
                  textAnchor="middle"
                  fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                  fontWeight="900"
                  fontSize="48"
                  fill="#ffffff"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeLinejoin="round"
                >
                  Fall For
                </text>
                {/* Main Yellow Body */}
                <text
                  x="170"
                  y="88"
                  textAnchor="middle"
                  fontFamily="'Comic Sans MS', 'Fredoka', 'Quicksand', sans-serif"
                  fontWeight="900"
                  fontSize="48"
                  fill="url(#bubbleYellow)"
                  stroke="#78350f"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                >
                  Fall For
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

          {/* Subtitle Banner Pill: "A Beautiful Day / Selected Works" */}
          <div className="flex justify-center -mt-1 mb-3">
            <div className="inline-flex items-center gap-2 bg-white/95 px-3 sm:px-4 py-1 rounded-full shadow-sm border border-purple-200/60 backdrop-blur-xs">
              <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-xs shadow-xs">
                ✨
              </span>
              <span className="font-bold text-xs sm:text-sm text-purple-700 tracking-wide font-mono">
                A Beautiful Build • Selected Works
              </span>
            </div>
          </div>

          {/* ================= MAIN GINGHAM PHOTO FRAME ================= */}
          <div className="relative mx-auto w-[240px] sm:w-[275px] md:w-[295px] aspect-[1/0.92] rounded-3xl bg-amber-50 p-2 sm:p-2.5 shadow-xl border-2 border-white/80 rotate-[-1deg] z-10 my-auto">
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
              {/* Masking Tape - Top Center */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-stone-100/85 border border-stone-300/60 backdrop-blur-xs rotate-[1.5deg] shadow-xs pointer-events-none z-20" />

              {/* Masking Tape - Bottom Right */}
              <div className="absolute -bottom-2 -right-2 w-16 h-4.5 bg-amber-200/75 border border-amber-300/50 backdrop-blur-xs rotate-[-35deg] shadow-xs pointer-events-none z-20" />

              {/* Real Photo: meai.png (Wahda with Camera) */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-md bg-white flex items-center justify-center">
                <img
                  src="/images/meai.png"
                  alt="Wahda with camera"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />

                {/* Golden Sparkle Star Badge on top-right of photo */}
                <div className="absolute top-2 right-2 text-yellow-300 drop-shadow-md text-xl animate-pulse pointer-events-none">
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

          {/* ================= BOTTOM LEFT FLORAL LAVENDER SPRIG ================= */}
          <div className="absolute -bottom-2 -left-2 sm:-left-3 z-30 pointer-events-none">
            <svg width="84" height="96" viewBox="0 0 90 100" fill="none" className="drop-shadow-md">
              {/* Green stems and leaves */}
              <path d="M 30 95 C 32 75 35 55 40 25" stroke="#4ade80" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M 30 95 C 26 78 20 62 16 45" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 32 75 C 40 70 48 72 52 70" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
              <path d="M 28 65 C 18 60 12 62 8 60" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />

              {/* Lavender Purple Flower Petals */}
              <ellipse cx="40" cy="24" rx="4" ry="7" fill="#a855f7" />
              <ellipse cx="36" cy="32" rx="4" ry="6" fill="#c084fc" />
              <ellipse cx="44" cy="34" rx="4" ry="6" fill="#9333ea" />
              <ellipse cx="38" cy="42" rx="4.5" ry="7" fill="#a855f7" />
              <ellipse cx="45" cy="46" rx="4" ry="6" fill="#c084fc" />

              <ellipse cx="16" cy="44" rx="3.5" ry="6" fill="#a855f7" />
              <ellipse cx="12" cy="52" rx="3.5" ry="5.5" fill="#c084fc" />
              <ellipse cx="20" cy="54" rx="3.5" ry="5.5" fill="#9333ea" />

              {/* Checkered Grid Washi Tape holding the flower */}
              <g transform="translate(14, 76) rotate(-10)">
                <rect
                  x="0"
                  y="0"
                  width="44"
                  height="16"
                  fill="#ffffff"
                  fillOpacity="0.88"
                  stroke="#cbd5e1"
                  strokeWidth="0.8"
                />
                {/* Washi Grid Lines */}
                <line x1="11" y1="0" x2="11" y2="16" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="22" y1="0" x2="22" y2="16" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="33" y1="0" x2="33" y2="16" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="0" y1="8" x2="44" y2="8" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
              </g>
            </svg>
          </div>

          {/* Bottom Branding Tag: "LOVE AND CODE" & copyright */}
          <div className="absolute bottom-2 left-0 right-0 text-center pointer-events-none">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest text-white/80 uppercase">
              <span>✦</span>
              <span>DEV &amp; DESIGN</span>
              <span>✦</span>
            </div>
            <p className="text-[8px] text-white/50 tracking-wider font-mono">
              © 2026 WAHDA ADELLA. ALL WORKS CRAFTED.
            </p>
          </div>

          {/* Interactive Floating "Click to Open Book" Hint Badge */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-40 bg-white text-purple-900 px-4 py-1.5 rounded-full shadow-lg border-2 border-purple-300 font-extrabold text-xs sm:text-sm tracking-wide flex items-center gap-2 group-hover:bg-amber-300 group-hover:border-amber-400 group-hover:scale-105 transition-all">
            <BookOpen className="w-4 h-4 text-purple-700 group-hover:text-amber-950" />
            <span>Click to Open Book 📖</span>
          </div>

        </div>

        {/* ================= TICKET TABS STICKING OUT ON THE RIGHT ================= */}
        {/* Layered behind/beside the book cover edge */}
        <div className="absolute -right-16 sm:-right-24 md:-right-36 top-10 sm:top-14 bottom-12 flex flex-col justify-between z-0 w-44 sm:w-56 md:w-64 pointer-events-auto">
          {tabs.map((tab, idx) => (
            <div
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                if (onSelectTab) onSelectTab(idx);
                else if (onOpenBook) onOpenBook();
              }}
              className="group/tab relative flex items-center cursor-pointer transition-all duration-300 hover:translate-x-2.5 drop-shadow-md"
              style={{
                marginTop: idx === 0 ? 0 : '8px'
              }}
            >
              {/* Ticket Tab Body with Concave Cutout Notches */}
              <div className="relative w-full bg-gradient-to-r from-purple-100 via-white to-purple-50 hover:to-amber-50 rounded-r-2xl py-2 sm:py-2.5 px-3 sm:px-4 border-y border-r border-purple-200 shadow-sm flex items-center justify-between">
                
                {/* Left concave ticket notch */}
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#8885d5] border-r border-purple-300 pointer-events-none" />

                {/* Right concave ticket notch */}
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#dce9fc] border-l border-purple-200 pointer-events-none" />

                {/* Left Content */}
                <div className="flex-1 pr-2">
                  <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-black text-purple-600 tracking-wider uppercase">
                    <span>{tab.icon}</span>
                    <span>{tab.category}</span>
                  </div>
                  <h4 className="text-[11px] sm:text-xs font-bold text-slate-800 line-clamp-1 group-hover/tab:text-purple-900 transition-colors">
                    {tab.title}
                  </h4>
                </div>

                {/* Chibi Mini Mascot Sticker on Ticket corner */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-purple-100 border border-purple-300/80 shadow-xs flex items-center justify-center text-sm sm:text-base flex-shrink-0 group-hover/tab:scale-110 group-hover/tab:rotate-12 transition-transform">
                  {tab.chibi}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
