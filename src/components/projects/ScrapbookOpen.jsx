import React from 'react';
import { ExternalLink, Github, CheckCircle2, ChevronLeft, ChevronRight, X, Sparkles, BookMarked } from 'lucide-react';

/**
 * ScrapbookOpen: 2-page open scrapbook spread ("isian buku").
 * Features center binder rings, realistic paper textures, taped project previews,
 * story details, highlights, action buttons, and page flipping navigation.
 */
export default function ScrapbookOpen({
  projects = [],
  currentIndex = 0,
  onNext,
  onPrev,
  onSelectIndex,
  onCloseBook
}) {
  const currentProject = projects[currentIndex] || projects[0];

  return (
    <div className="relative w-full max-w-5xl mx-auto select-none py-2 px-2 sm:px-4">

      {/* Top Floating Controls Bar */}
      <div className="flex items-center justify-between mb-3 px-2">
        <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-semibold text-purple-200 backdrop-blur-md">
          <BookMarked className="w-3.5 h-3.5 text-purple-300" />
          <span>Project Journal • {currentIndex + 1} of {projects.length}</span>
        </div>

        {/* Close Book Button */}
        <button
          onClick={onCloseBook}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-purple-900 font-bold text-xs sm:text-sm shadow-md border border-purple-200 transition-all hover:scale-105"
        >
          <X className="w-3.5 h-3.5 text-purple-600" />
          <span>Close Book 📕</span>
        </button>
      </div>

      {/* ================= OPEN 2-PAGE SPREAD ================= */}
      <div className="relative rounded-3xl bg-[#fdfcfa] shadow-[0_30px_70px_rgba(0,0,0,0.45)] border-4 border-[#8e88c5] overflow-visible">

        {/* Outer Shadow Crease */}
        <div className="absolute inset-0 rounded-[1.4rem] pointer-events-none shadow-inner" />

        {/* Two-Column Grid: Left Page & Right Page */}
        <div className="grid grid-cols-1 lg:grid-cols-2 relative">

          {/* ================= LEFT PAGE ================= */}
          <div
            className="p-5 sm:p-7 lg:p-8 border-b lg:border-b-0 lg:border-r border-stone-200 relative flex flex-col justify-between"
            style={{
              backgroundColor: '#faf8f5',
              backgroundImage: `
                radial-gradient(circle at 10% 20%, rgba(200, 196, 240, 0.25) 0%, transparent 40%),
                linear-gradient(to right, rgba(148, 163, 184, 0.15) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(148, 163, 184, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: '100% 100%, 18px 18px, 18px 18px'
            }}
          >
            {/* Top Left Washi Tape Decor */}
            <div className="absolute top-3 left-4 w-20 h-5 bg-purple-200/60 border border-purple-300/40 backdrop-blur-xs rotate-[-6deg] shadow-xs pointer-events-none" />

            {/* Left Page Header / Stamp */}
            <div className="flex items-center justify-between mb-4 relative z-10">
              <span className="font-mono text-xs font-black text-purple-800 tracking-wider uppercase px-2.5 py-0.5 rounded bg-purple-100 border border-purple-200">
                NO. 0{currentIndex + 1} • {currentProject?.featured ? '★ FEATURED' : 'BUILD'}
              </span>
              <span className="text-amber-500 font-mono text-xs font-bold">
                {currentProject?.technologies?.[0]} Edition
              </span>
            </div>

            {/* Polaroid / Photo Mockup Card */}
            <div className="relative mx-auto w-full aspect-[16/11] rounded-xl bg-white p-3 shadow-lg border border-stone-200 rotate-[-1deg] transition-transform hover:rotate-0 duration-300 mb-4">
              
              {/* Top Masking Tape */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-24 h-4 bg-amber-100/80 border border-amber-300/40 backdrop-blur-xs rotate-[1deg] shadow-xs pointer-events-none z-20" />

              {/* Project Image Display */}
              <div className="w-full h-full rounded-lg bg-slate-900 overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center">
                <img
                  src={currentProject?.image || '/images/project-dashboard.svg'}
                  alt={currentProject?.title}
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Subtle soft gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Polaroid Bottom Caption Note */}
              <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono font-medium">
                <span>{currentProject?.title?.split('-')[0] || 'Build Preview'}</span>
                <span className="text-purple-600 font-bold">FIG. {currentIndex + 1}</span>
              </div>
            </div>

            {/* Tech Stack Pills Taped Down */}
            <div className="pt-2">
              <div className="text-[11px] font-black tracking-wider text-slate-500 uppercase mb-1.5 flex items-center gap-1">
                <span>✦</span>
                <span>Technologies Used</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentProject?.technologies?.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-purple-900 border border-purple-300 shadow-2xs hover:bg-purple-100 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom-left cute sticker */}
            <div className="mt-3 text-xs text-slate-400 font-mono">
              ✦ Handcrafted with precision &amp; modern standards.
            </div>
          </div>

          {/* ================= RIGHT PAGE ================= */}
          <div
            className="p-5 sm:p-7 lg:p-8 relative flex flex-col justify-between"
            style={{
              backgroundColor: '#fbfaf7',
              backgroundImage: `
                radial-gradient(circle at 90% 80%, rgba(254, 240, 138, 0.25) 0%, transparent 40%),
                linear-gradient(to right, rgba(148, 163, 184, 0.15) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(148, 163, 184, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: '100% 100%, 18px 18px, 18px 18px'
            }}
          >
            {/* Top Right Cute Sticker */}
            <div className="absolute top-4 right-5 text-yellow-400 pointer-events-none animate-bounce">
              ★
            </div>

            {/* Project Title & Overview */}
            <div className="space-y-3">
              <div className="border-b-2 border-purple-200 pb-2">
                <span className="text-xs font-black text-purple-600 uppercase tracking-widest font-mono">
                  Case Study
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                  {currentProject?.title}
                </h3>
              </div>

              {/* Story Description */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                {currentProject?.description}
              </p>

              {/* Highlights Checklist */}
              {currentProject?.highlights && (
                <div className="bg-purple-50/70 p-3 sm:p-4 rounded-2xl border border-purple-200/80 space-y-2">
                  <div className="text-[11px] font-black text-purple-900 uppercase tracking-wide flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    <span>Key Features &amp; Architecture</span>
                  </div>
                  <div className="space-y-1.5">
                    {currentProject.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons & Page Flipper */}
            <div className="pt-5 border-t border-stone-200 space-y-4">

              {/* Action Buttons (Demo & Github) */}
              <div className="flex items-center gap-3 flex-wrap">
                {currentProject?.demoUrl && (
                  <a
                    href={currentProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-black bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-102"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}

                {currentProject?.repositoryUrl && (
                  <a
                    href={currentProject.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white text-slate-800 border-2 border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all shadow-xs"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>

              {/* Bottom Page Navigation Controls */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={onPrev}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-purple-800 hover:bg-purple-100 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Page</span>
                </button>

                {/* Quick-Jump Project Page Dots */}
                <div className="flex items-center gap-1.5">
                  {projects.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => onSelectIndex(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        currentIndex === i
                          ? 'w-6 bg-purple-600 shadow-xs'
                          : 'bg-purple-200 hover:bg-purple-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={onNext}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-purple-800 hover:bg-purple-100 transition-colors"
                >
                  <span>Next Page</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

          {/* ================= CENTER BINDER SPIRAL / RINGS ================= */}
          <div className="hidden lg:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 flex-col justify-between py-6 pointer-events-none z-30">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="flex items-center justify-center">
                {/* Silver Metal Ring Loop */}
                <div className="w-8 h-3.5 rounded-full bg-gradient-to-r from-stone-400 via-stone-100 to-stone-400 shadow-md border border-stone-400/80" />
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
