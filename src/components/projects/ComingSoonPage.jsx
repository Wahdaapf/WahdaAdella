import React from 'react';
import { Sparkles, Rocket, Mail, Github, Compass, Flame, Clock, Heart, Coffee, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * ComingSoonLeftPage: Left page of the Exploration / Coming Soon spread.
 */
export function ComingSoonLeftPage() {
  return (
    <div
      className="p-3.5 sm:p-5 lg:p-6 relative flex flex-col justify-between h-full w-full self-stretch border-b lg:border-b-0 lg:border-r border-stone-200"
      style={{
        backgroundColor: '#faf8f5',
        backgroundImage: `
          radial-gradient(circle at 10% 20%, rgba(200, 196, 240, 0.28) 0%, transparent 40%),
          linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 18px 18px, 18px 18px'
      }}
    >
      {/* Decorative Washi Tape */}
      <div className="absolute top-2.5 left-4 rotate-[-4deg] w-24 h-5 bg-purple-200/70 border border-purple-300/40 backdrop-blur-xs shadow-xs pointer-events-none z-20" />

      <div className="space-y-2.5 sm:space-y-3 flex-1 flex flex-col justify-start min-h-0">
        {/* Header stamp */}
        <div className="flex items-center justify-between relative z-10 flex-wrap gap-1 flex-shrink-0">
          <span className="font-mono text-[10.5px] font-black text-purple-900 tracking-wider uppercase px-2 py-0.5 rounded bg-purple-100 border border-purple-200 shadow-2xs">
            EXPLORATION • LAB EXPERIMENTS
          </span>
          <span className="text-amber-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 border border-amber-200 flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>COMING SOON</span>
          </span>
        </div>

        {/* Title & Intro */}
        <div className="space-y-1 flex-shrink-0">
          <div className="flex items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
              More Cool Stuff Coming! 🚀
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            Currently tinkering with new creative technologies, interactive playgrounds, and fullstack experiments in the lab.
          </p>
        </div>

        {/* 3 Sneak Peek Roadmap Cards */}
        <div className="space-y-2 flex-1 flex flex-col justify-center min-h-0">
          {/* Item 1 */}
          <div className="bg-white/85 p-2.5 sm:p-3 rounded-xl border border-purple-200/80 shadow-2xs hover:shadow-xs transition-shadow flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  3D WebGL &amp; Canvas Lab
                </h4>
                <span className="px-1.5 py-0.2 rounded text-[8.5px] font-bold bg-purple-100 text-purple-800 border border-purple-200 font-mono">
                  IN DEV
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-snug line-clamp-2">
                Experimenting with Three.js shaders, interactive particle dynamics, and physics-based web animations.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="bg-white/85 p-2.5 sm:p-3 rounded-xl border border-amber-200/80 shadow-2xs hover:shadow-xs transition-shadow flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <Rocket className="w-4 h-4" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  Flutter &amp; Edge AI Vision
                </h4>
                <span className="px-1.5 py-0.2 rounded text-[8.5px] font-bold bg-amber-100 text-amber-800 border border-amber-200 font-mono">
                  NEXT DROP
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-snug line-clamp-2">
                Cross-platform mobile apps featuring real-time camera inference and intelligent on-device computer vision models.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="bg-white/85 p-2.5 sm:p-3 rounded-xl border border-emerald-200/80 shadow-2xs hover:shadow-xs transition-shadow flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <Compass className="w-4 h-4" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  Tactile UI &amp; Micro-Interactions
                </h4>
                <span className="px-1.5 py-0.2 rounded text-[8.5px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 font-mono">
                  RESEARCH
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-snug line-clamp-2">
                A design system library focused on physics gestures, spring mechanics, and delightful sound design.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Note */}
      <div className="pt-2 border-t border-stone-200/80 mt-2 flex items-center justify-between text-xs text-slate-500 font-mono">
        <span className="flex items-center gap-1 text-purple-700 font-bold">
          <span>✦</span>
          <span>EST. 2026 ROADMAP</span>
        </span>
        <span className="text-slate-400">PAGE 01</span>
      </div>
    </div>
  );
}

/**
 * ComingSoonRightPage: Right page of the Exploration / Coming Soon spread.
 */
export function ComingSoonRightPage({ navControls }) {
  return (
    <div
      className="p-3.5 sm:p-5 lg:p-6 relative flex flex-col justify-between h-full w-full self-stretch"
      style={{
        backgroundColor: '#fbfaf7',
        backgroundImage: `
          radial-gradient(circle at 90% 80%, rgba(254, 240, 138, 0.28) 0%, transparent 45%),
          linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 18px 18px, 18px 18px'
      }}
    >
      {/* Decorative Washi Tape */}
      <div className="absolute top-2.5 right-6 w-24 h-5 bg-amber-100/90 border border-amber-300/50 backdrop-blur-xs rotate-[3deg] shadow-xs pointer-events-none z-20" />

      <div className="space-y-3 flex-1 flex flex-col justify-start min-h-0">
        {/* Header stamp */}
        <div className="flex items-center justify-between relative z-10 flex-wrap gap-1 flex-shrink-0">
          <span className="font-mono text-[10.5px] font-black text-purple-900 tracking-wider uppercase px-2 py-0.5 rounded bg-purple-100 border border-purple-200 shadow-2xs">
            STUDIO SNEAK PEEK • SPREAD FINALE
          </span>
          <span className="text-purple-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-purple-50 border border-purple-200">
            CONNECT WITH ME
          </span>
        </div>

        {/* Mystery Polaroid Preview */}
        <div className="relative mx-auto w-full aspect-[16/9.5] max-h-[175px] sm:max-h-[195px] rounded-xl bg-white p-2 shadow-md border border-stone-200 rotate-[1deg] flex flex-col flex-shrink">
          <div className="w-full flex-1 rounded-lg overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-4 text-center">
            <div className="space-y-1.5 relative z-10">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-mono font-bold animate-pulse">
                <span>✦ SECRET IN PROGRESS</span>
              </div>
              <h4 className="text-xs sm:text-sm font-black text-white">
                Something Awesome is Cooking! 🍳
              </h4>
              <p className="text-[10px] sm:text-[11px] text-slate-300 leading-tight max-w-[220px] mx-auto">
                Check back soon or follow my GitHub for early commits and prototypes.
              </p>
            </div>
          </div>
          <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 font-mono font-medium flex-shrink-0">
            <span className="font-bold text-slate-700">Mystery Project Drop</span>
            <span className="text-purple-600 font-bold">RELEASE 2026</span>
          </div>
        </div>

        {/* Sticky Note: Let's Connect sticker */}
        <div className="bg-amber-50/90 p-3 sm:p-3.5 rounded-2xl border border-amber-200 space-y-1.5 rotate-[-1deg] shadow-sm flex-shrink-0">
          <div className="text-xs font-black text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
            <Coffee className="w-3.5 h-3.5 text-amber-600" />
            <span>Have an idea to build?</span>
          </div>
          <p className="text-xs text-amber-950/85 leading-relaxed font-medium">
            Open for fullstack opportunities, collaborative open-source projects, and UI/UX engineering. Feel free to say hi!
          </p>
        </div>
      </div>

      {/* Bottom Action Row: Say Hello, GitHub & Navigation Controls */}
      <div className="pt-2 sm:pt-3 border-t border-stone-200/80 mt-2 flex items-center justify-between gap-2.5 flex-wrap flex-shrink-0">
        <div className="flex items-center gap-2">
          <a
            href="mailto:wahdaadella.ba@gmail.com"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs hover:shadow-md hover:shadow-purple-500/25 transition-all hover:scale-102"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Say Hello!</span>
          </a>

          <a
            href="https://github.com/Wahdaapf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-800 border-2 border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all shadow-2xs"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Navigation Controls in Bottom-Right Corner */}
        {navControls && (
          <div className="flex items-center gap-1 bg-purple-100/80 border border-purple-200/90 px-2.5 py-1 rounded-xl shadow-2xs ml-auto">
            <button
              onClick={navControls.onPrev}
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold text-purple-900 hover:bg-purple-200/70 transition-colors"
              title="Previous Spread"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-purple-700" />
              <span className="hidden sm:inline">Close</span>
            </button>

            <div className="flex items-center gap-1 px-1">
              <span className="w-4 h-1.5 rounded-full bg-purple-600" />
            </div>

            <button
              onClick={navControls.onClose}
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold text-purple-900 hover:bg-purple-200/70 transition-colors"
              title="Close Book"
            >
              <span className="hidden sm:inline">Close 📕</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
