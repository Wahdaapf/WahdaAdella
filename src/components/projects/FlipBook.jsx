import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2, ChevronLeft, ChevronRight, X, Sparkles, BookOpen, Heart } from 'lucide-react';
import ScrapbookCover from './ScrapbookCover';

/**
 * FlipBook: 3D interactive book.
 * - CLOSED STATE: Positioned on the RIGHT side, accompanied by the 3 words ("WELCOME HONKAI STAR RAIL")
 *   and connected mini badge on the LEFT side, matching the reference banner composition.
 * - OPEN STATE: Expands into the unmodified 2-page open spread (ScrapbookOpen) centered in full glory.
 */
export default function FlipBook({ projects = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0); // 0 to projects.length - 1
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next'); // 'next' or 'prev'

  const currentProject = projects[currentPage] || projects[0];

  // Open book to specific project
  const handleOpenToProject = (idx) => {
    setCurrentPage(idx);
    setIsOpen(true);
  };

  const handleNextPage = () => {
    if (isFlipping) return;
    if (currentPage < projects.length - 1) {
      setFlipDirection('next');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage((prev) => prev + 1);
        setIsFlipping(false);
      }, 550);
    }
  };

  const handlePrevPage = () => {
    if (isFlipping) return;
    if (currentPage > 0) {
      setFlipDirection('prev');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage((prev) => prev - 1);
        setIsFlipping(false);
      }, 550);
    } else {
      setIsOpen(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative w-full select-none">

      {/* 3D Perspective Scene Container */}
      <div
        className="relative transition-all duration-700 ease-out w-full"
        style={{
          perspective: '2500px',
        }}
      >
        {/* ========================================================================= */}
        {/* CASE 1: BOOK IS CLOSED -> 3 WORDS ON LEFT, BOOK ON RIGHT                 */}
        {/* ========================================================================= */}
        {!isOpen && (
          <motion.div
            key="closed-state-layout"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45 }}
            className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 py-2 sm:py-4"
          >
            {/* ---------------------------------------------------- */}
            {/* LEFT SIDE: 3 WORDS TYPOGRAPHY & CONNECTED MINI BADGE  */}
            {/* ---------------------------------------------------- */}
            <div className="flex flex-col items-start space-y-2 sm:space-y-3 flex-shrink-0 z-10">

              {/* Word 1: W E L C O M E */}
              <div className="font-mono text-xs sm:text-sm lg:text-base font-black tracking-[0.45em] text-[#3b75cb] uppercase drop-shadow-xs">
                R E C O R D \t O F
              </div>

              {/* Word 2: HONKAI (Tall bold condensed font with blue gradient) */}
              <h1
                className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#5c95eb] via-[#3d7bd9] to-[#225db7] leading-none select-none"
                style={{
                  fontFamily: "'Impact', 'Arial Black', sans-serif",
                  filter: 'drop-shadow(0 4px 12px rgba(59, 130, 246, 0.25))',
                }}
              >
                PROJECTS
              </h1>

              {/* Word 3: STAR RAIL */}
              <div className="text-xl sm:text-xl lg:text-2xl font-black tracking-[0.22em] text-[#3b75cb] uppercase">
                Certificate & Prestasi
              </div>

            </div>

            {/* ---------------------------------------------------- */}
            {/* RIGHT SIDE: THE CLOSED SCRAPBOOK BOOK (Tightly paired) */}
            {/* ---------------------------------------------------- */}
            <div className="flex justify-center flex-shrink-0 cursor-pointer group relative z-20">
              <motion.div
                whileHover={{ rotateY: -6, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                onClick={() => handleOpenToProject(0)}
                className="relative"
              >
                {/* Realistic Book Thickness / Stack Shadow */}
                <div className="absolute inset-x-4 -bottom-4 h-8 bg-black/35 rounded-3xl blur-xl pointer-events-none" />
                <div className="absolute right-1 sm:right-3 top-3 bottom-1 w-5 bg-gradient-to-r from-stone-300 via-stone-100 to-stone-300 rounded-r-xl shadow-md border-y border-r border-stone-400 pointer-events-none" />

                {/* The Scrapbook Cover with meai.png and 4 ticket tabs */}
                <ScrapbookCover
                  onOpenBook={() => handleOpenToProject(0)}
                  onSelectTab={(idx) => handleOpenToProject(idx)}
                  projects={projects}
                />
              </motion.div>
            </div>

          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* CASE 2: BOOK IS OPEN -> UNTOUCHED, CENTERED 2-PAGE SPREAD                 */}
        {/* ========================================================================= */}
        {isOpen && (
          <motion.div
            key="open-book-spread"
            initial={{ opacity: 0, scale: 0.92, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.92, rotateY: 15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[1020px] mx-auto px-2 sm:px-4 py-2"
          >
            {/* Book Spine Center Drop Shadow */}
            <div className="absolute inset-x-8 -bottom-6 h-12 bg-black/40 rounded-full blur-2xl pointer-events-none" />

            {/* Top Close Book Button */}
            <div className="flex justify-end mb-2 pr-2">
              <button
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-50 text-purple-900 font-bold text-xs shadow-md border border-purple-200 transition-all hover:scale-105"
              >
                <X className="w-3.5 h-3.5 text-purple-600" />
                <span>Close Book 📕</span>
              </button>
            </div>

            {/* ================= THE OPEN BOOK BINDER ================= */}
            <div className="relative rounded-3xl bg-[#fdfcfa] shadow-[0_30px_70px_rgba(0,0,0,0.4)] border-4 border-[#8e88c5] overflow-visible">

              {/* Outer paper edge thickness */}
              <div className="absolute -bottom-2 inset-x-4 h-3 bg-stone-300 rounded-b-2xl border border-stone-400 pointer-events-none" />

              {/* 2-Page Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 relative min-h-[540px] sm:min-h-[580px] lg:min-h-[600px]">

                {/* ================= LEFT PAGE (Mockup & Quick Info) ================= */}
                <div
                  className="p-5 sm:p-7 lg:p-8 border-b lg:border-b-0 lg:border-r border-stone-200 relative flex flex-col justify-between"
                  style={{
                    backgroundColor: '#faf8f5',
                    backgroundImage: `
                      radial-gradient(circle at 10% 20%, rgba(200, 196, 240, 0.22) 0%, transparent 40%),
                      linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
                    `,
                    backgroundSize: '100% 100%, 18px 18px, 18px 18px'
                  }}
                >
                  {/* Decorative Washi Tape */}
                  <div className="absolute top-3 left-4 w-20 h-5 bg-purple-200/60 border border-purple-300/40 backdrop-blur-xs rotate-[-5deg] shadow-xs pointer-events-none" />

                  {/* Header stamp */}
                  <div className="flex items-center justify-between mb-3 relative z-10">
                    <span className="font-mono text-xs font-black text-purple-900 tracking-wider uppercase px-2.5 py-0.5 rounded bg-purple-100 border border-purple-200 shadow-2xs">
                      PAGE 0{currentPage + 1} / 0{projects.length}
                    </span>
                    <span className="text-amber-600 font-mono text-xs font-bold">
                      {currentProject?.featured ? '★ FEATURED BUILD' : 'PROJECT'}
                    </span>
                  </div>

                  {/* Polaroid Frame with Mockup */}
                  <div className="relative mx-auto w-full aspect-[16/11] rounded-xl bg-white p-3 shadow-md border border-stone-200 rotate-[-1deg] mb-3">
                    {/* Washi Tape */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-24 h-4 bg-amber-100/80 border border-amber-300/40 backdrop-blur-xs rotate-[1deg] shadow-xs pointer-events-none z-20" />

                    <div className="w-full h-full rounded-lg bg-slate-900 overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center">
                      <img
                        src={currentProject?.image || '/images/project-dashboard.svg'}
                        alt={currentProject?.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono font-medium">
                      <span>{currentProject?.title?.split('-')[0]}</span>
                      <span className="text-purple-600 font-bold">FIG. {currentPage + 1}</span>
                    </div>
                  </div>

                  {/* Tech stack pills */}
                  <div className="pt-1">
                    <div className="text-[10px] font-black tracking-wider text-slate-500 uppercase mb-1.5 flex items-center gap-1">
                      <span>✦</span>
                      <span>Tech Stack</span>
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

                  <div className="mt-2 text-xs text-slate-400 font-mono">
                    ✦ Handcrafted fullstack architecture.
                  </div>
                </div>

                {/* ================= RIGHT PAGE (Story & Actions) ================= */}
                <div
                  className="p-5 sm:p-7 lg:p-8 relative flex flex-col justify-between"
                  style={{
                    backgroundColor: '#fbfaf7',
                    backgroundImage: `
                      radial-gradient(circle at 90% 80%, rgba(254, 240, 138, 0.22) 0%, transparent 40%),
                      linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
                    `,
                    backgroundSize: '100% 100%, 18px 18px, 18px 18px'
                  }}
                >
                  <div className="space-y-3">
                    <div className="border-b-2 border-purple-200 pb-2">
                      <span className="text-xs font-black text-purple-600 uppercase tracking-widest font-mono">
                        Case Study
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                        {currentProject?.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      {currentProject?.description}
                    </p>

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

                  {/* Actions & Turn Page Buttons */}
                  <div className="pt-4 border-t border-stone-200 space-y-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      {currentProject?.demoUrl && (
                        <a
                          href={currentProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-102"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {currentProject?.repositoryUrl && (
                        <a
                          href={currentProject.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-800 border-2 border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all shadow-xs"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub Repo</span>
                        </a>
                      )}
                    </div>

                    {/* Flipping Buttons */}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={handlePrevPage}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-purple-800 hover:bg-purple-100 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>{currentPage === 0 ? 'Close Book' : 'Previous Page'}</span>
                      </button>

                      {/* Dots */}
                      <div className="flex items-center gap-1.5">
                        {projects.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentPage(i)}
                            className={`w-2 h-2 rounded-full transition-all ${currentPage === i ? 'w-5 bg-purple-600' : 'bg-purple-200 hover:bg-purple-400'
                              }`}
                          />
                        ))}
                      </div>

                      <button
                        onClick={handleNextPage}
                        disabled={currentPage === projects.length - 1}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${currentPage === projects.length - 1
                          ? 'text-slate-400 cursor-not-allowed'
                          : 'text-purple-800 hover:bg-purple-100'
                          }`}
                      >
                        <span>Next Page</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* ================= CENTER BINDER RINGS ================= */}
                <div className="hidden lg:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 flex-col justify-between py-6 pointer-events-none z-30">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-center">
                      <div className="w-8 h-3.5 rounded-full bg-gradient-to-r from-stone-400 via-stone-100 to-stone-400 shadow-md border border-stone-400/80" />
                    </div>
                  ))}
                </div>

                {/* ================= 3D TURNING PAGE OVERLAY ANIMATION ================= */}
                <AnimatePresence>
                  {isFlipping && (
                    <motion.div
                      key={`flip-${currentPage}-${flipDirection}`}
                      initial={{
                        rotateY: flipDirection === 'next' ? 0 : -180,
                        boxShadow: '0 0 0 rgba(0,0,0,0)',
                      }}
                      animate={{
                        rotateY: flipDirection === 'next' ? -180 : 0,
                        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.645, 0.045, 0.355, 1.0] }}
                      style={{
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                      }}
                      className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-1/2 bg-[#faf9f6] border-y-4 border-r-4 border-[#8e88c5] rounded-r-3xl z-40 pointer-events-none shadow-2xl"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/10 rounded-r-3xl" />
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </div>

            {/* Bookmark tabs on the right edge */}
            <div className="hidden lg:flex absolute -right-12 top-16 bottom-16 flex-col justify-between z-10">
              {projects.map((proj, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={`px-3 py-1.5 rounded-r-xl text-[11px] font-bold shadow-md border border-l-0 border-purple-300 transition-all ${currentPage === idx
                    ? 'bg-purple-600 text-white translate-x-2'
                    : 'bg-white/90 text-purple-900 hover:bg-white hover:translate-x-1'
                    }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

          </motion.div>
        )}

      </div>

    </div>
  );
}
