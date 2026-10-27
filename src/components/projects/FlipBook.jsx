import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  BookOpen,
  Mail
} from 'lucide-react';
import ScrapbookCover from './ScrapbookCover';
import BookmarkTicket from './BookmarkTicket';
import { milestones } from '../../data/scrapbookMilestones';
import { designs } from '../../data/scrapbookDesigns';
import MilestonePage from './MilestonePage';
import DesignPage from './DesignPage';
import { ComingSoonLeftPage, ComingSoonRightPage } from './ComingSoonPage';

/**
 * ProjectPage: Renders an individual project inside one page (Left or Right) of the open spread.
 * Styled with realistic scrapbook touches: washi tape, polaroid photo frame, tech pills, and action links.
 * When isLeft is false (Right Page), houses the navigation controls in the bottom-right corner!
 */
function ProjectPage({ project, pageNumber, totalProjects, isLeft = true, navControls }) {
  if (!project) {
    // Bonus contact & closing note on the final right page
    return (
      <div
        className="p-4 sm:p-6 lg:p-7 relative flex flex-col justify-between h-full w-full self-stretch bg-[#fbfaf7]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 90% 80%, rgba(254, 240, 138, 0.28) 0%, transparent 45%),
            linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 18px 18px, 18px 18px'
        }}
      >
        {/* Washi Tape */}
        <div className="absolute top-3 right-6 w-24 h-5 bg-amber-100/90 border border-amber-300/50 backdrop-blur-xs rotate-[3deg] shadow-xs pointer-events-none" />

        <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-900 font-mono text-[11px] font-black">
            <span>SCRAPBOOK JOURNAL • FINALE</span>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              More Ideas Cooking! 🍳
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Thank you for exploring my project portfolio! I am continuously learning new technologies, experimenting with creative problem-solving, and developing responsive fullstack software.
            </p>
          </div>

          {/* Motivational note sticker */}
          <div className="bg-amber-50/80 p-3.5 sm:p-4 rounded-2xl border border-amber-200/80 space-y-1.5 sm:space-y-2 rotate-[-1deg] shadow-sm">
            <div className="text-xs font-black text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
              <span>✦</span>
              <span>Let's Build Together</span>
            </div>
            <p className="text-xs text-amber-950/80 leading-relaxed font-medium">
              Interested in collaborating, hiring for an internship, or discussing an exciting project? Feel free to connect!
            </p>
          </div>
        </div>

        {/* Bottom row: Contact links on the left, Navigation controls on the bottom-right */}
        <div className="pt-3 sm:pt-4 border-t border-stone-200/80 flex items-center justify-between gap-2.5 flex-wrap flex-shrink-0">
          <div className="flex items-center gap-2">
            <a
              href="mailto:wahdaadella.ba@gmail.com"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-102"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Say Hello!</span>
            </a>

            <a
              href="https://github.com/Wahdaapf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-800 border-2 border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all shadow-2xs"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Navigation Controls in Bottom-Right Corner of Right Page */}
          {navControls && (
            <div className="flex items-center gap-1 bg-purple-100/80 border border-purple-200/90 px-2.5 py-1 rounded-xl shadow-2xs ml-auto">
              <button
                onClick={navControls.onPrev}
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold text-purple-900 hover:bg-purple-200/70 transition-colors"
                title="Previous Spread"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-purple-700" />
                <span className="hidden sm:inline">{navControls.currentSpread === 0 ? 'Close' : 'Prev'}</span>
              </button>

              <div className="flex items-center gap-1 px-1">
                {Array.from({ length: navControls.totalSpreads }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => navControls.onSelectSpread(i)}
                    aria-label={`Spread ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${navControls.currentSpread === i
                      ? 'w-4 bg-purple-600'
                      : 'w-1.5 bg-purple-300 hover:bg-purple-400'
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={navControls.onNext}
                disabled={navControls.currentSpread === navControls.totalSpreads - 1}
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${navControls.currentSpread === navControls.totalSpreads - 1
                  ? 'text-slate-400 cursor-not-allowed'
                  : 'text-purple-900 hover:bg-purple-200/70'
                  }`}
                title="Next Spread"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5 text-purple-700" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-3.5 sm:p-5 lg:p-6 relative flex flex-col justify-between h-full w-full self-stretch ${isLeft ? 'border-b lg:border-b-0 lg:border-r border-stone-200' : ''
        }`}
      style={{
        backgroundColor: isLeft ? '#faf8f5' : '#fbfaf7',
        backgroundImage: `
          radial-gradient(circle at ${isLeft ? '10% 20%' : '90% 80%'}, ${isLeft ? 'rgba(200, 196, 240, 0.22)' : 'rgba(254, 240, 138, 0.22)'
          } 0%, transparent 40%),
          linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 18px 18px, 18px 18px'
      }}
    >
      {/* Decorative Washi Tape */}
      <div
        className={`absolute top-2.5 ${isLeft ? 'left-4 rotate-[-5deg]' : 'right-4 rotate-[4deg]'
          } w-20 h-4 sm:h-5 bg-purple-200/60 border border-purple-300/40 backdrop-blur-xs shadow-xs pointer-events-none`}
      />

      <div className="space-y-1.5 sm:space-y-2 flex-1 flex flex-col justify-start min-h-0">
        {/* Header stamp */}
        <div className="flex items-center justify-between relative z-10 flex-wrap gap-1 flex-shrink-0">
          <span className="font-mono text-[10.5px] font-black text-purple-900 tracking-wider uppercase px-2 py-0.5 rounded bg-purple-100 border border-purple-200 shadow-2xs">
            PAGE {String(pageNumber).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
          </span>
          <span className="text-amber-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
            {project.role} • {project.period}
          </span>
        </div>

        {/* Polaroid Frame with Mockup */}
        <div className="relative mx-auto w-full aspect-[16/9.5] max-h-[190px] sm:max-h-[220px] lg:max-h-[250px] rounded-xl bg-white p-2 sm:p-2.5 shadow-md border border-stone-200 rotate-[-0.8deg] transition-transform hover:rotate-0 duration-300 flex flex-col flex-shrink">
          {/* Masking tape on polaroid top */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-amber-100/80 border border-amber-300/40 backdrop-blur-xs rotate-[1deg] shadow-xs pointer-events-none z-20" />

          <div className="w-full flex-1 rounded-lg bg-slate-900 overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center min-h-0">
            <img
              src={project.image || '/images/project-bli-ocr.svg'}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 font-mono font-medium flex-shrink-0">
            <span className="truncate max-w-[180px] sm:max-w-[220px] font-bold text-slate-700">{project.title.split(' - ')[0]}</span>
            <span className="text-purple-600 font-bold">FIG. {pageNumber}</span>
          </div>
        </div>

        {/* Title & Description */}
        <div className="space-y-1 flex-shrink-0 mt-1">
          <h3 className="text-sm sm:text-base lg:text-lg font-black text-slate-900 tracking-tight leading-snug line-clamp-1">
            {project.title}
          </h3>
          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom Section: Tech Stack & Action Links + Navigation (if Right page) */}
      <div className="space-y-2 pt-2 border-t border-stone-200/80 mt-2 flex-shrink-0">
        {/* Tech stack pills */}
        <div className="flex flex-wrap gap-1">
          {project.technologies?.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-bold bg-white text-purple-900 border border-purple-200 shadow-2xs hover:bg-purple-100 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.technologies?.length > 4 && (
            <span className="px-1.5 py-0.5 rounded-full text-[9.5px] sm:text-[10px] font-semibold text-slate-500 bg-slate-100">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Bottom row: Action Buttons on Left, Nav Controls on Right (if Right page) */}
        <div className="flex items-center justify-between gap-2 pt-0.5 flex-wrap">
          {/* Action Buttons */}
          <div className="flex items-center gap-1.5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs hover:shadow-md hover:shadow-purple-500/25 transition-all hover:scale-102"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}

            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all shadow-2xs"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>

          {/* Navigation Controls Tucked in the Bottom-Right Corner of the Book */}
          {navControls && (
            <div className="flex items-center gap-1 bg-purple-100/80 border border-purple-200/90 px-2 py-1 rounded-xl shadow-2xs ml-auto">
              <button
                onClick={navControls.onPrev}
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold text-purple-900 hover:bg-purple-200/70 transition-colors"
                title="Previous Spread"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-purple-700" />
                <span className="hidden sm:inline">{navControls.currentSpread === 0 ? 'Close' : 'Prev'}</span>
              </button>

              <div className="flex items-center gap-1 px-1">
                {Array.from({ length: navControls.totalSpreads }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => navControls.onSelectSpread(i)}
                    aria-label={`Spread ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${navControls.currentSpread === i
                      ? 'w-4 bg-purple-600'
                      : 'w-1.5 bg-purple-300 hover:bg-purple-400'
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={navControls.onNext}
                disabled={navControls.currentSpread === navControls.totalSpreads - 1}
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${navControls.currentSpread === navControls.totalSpreads - 1
                  ? 'text-slate-400 cursor-not-allowed'
                  : 'text-purple-900 hover:bg-purple-200/70'
                  }`}
                title="Next Spread"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5 text-purple-700" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * FlipBook: 3D interactive scrapbook.
 * - CLOSED STATE: Positioned on the RIGHT side with Honkai Star Rail typography on the LEFT.
 * - OPEN STATE: Expands into an open 2-page spread showing TWO projects simultaneously
 *   (1 project on Left Page, 1 project on Right Page) with the original physical 3D turning page overlay animation!
 *   Navigation controls are tucked neatly inside the bottom-right corner of the Right Page.
 */
export default function FlipBook({ projects = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'certificates' | 'designs' | 'coming-soon'
  const [currentSpread, setCurrentSpread] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next'); // 'next' or 'prev'

  // Calculate total spreads based on current active tab
  const getTotalSpreadsForTab = (tab) => {
    switch (tab) {
      case 'projects':
        return Math.ceil(projects.length / 2); // 7 spreads
      case 'certificates':
        return Math.ceil(milestones.length / 2); // 5 spreads (10 items)
      case 'designs':
        return Math.ceil(designs.length / 2); // 1 spread (2 items)
      case 'coming-soon':
        return 1;
      default:
        return 1;
    }
  };

  const totalSpreads = getTotalSpreadsForTab(activeTab);

  // Switch between tabs or navigate within tab
  const handleSwitchSection = (tabKey, targetSpread = 0) => {
    if (!isOpen) {
      setActiveTab(tabKey);
      setCurrentSpread(targetSpread);
      setIsOpen(true);
      return;
    }

    if (activeTab === tabKey) {
      handleSelectSpread(targetSpread);
      return;
    }

    // Trigger page flipping animation to new section
    setFlipDirection('next');
    setIsFlipping(true);
    setTimeout(() => {
      setActiveTab(tabKey);
      setCurrentSpread(targetSpread);
      setIsFlipping(false);
    }, 450);
  };

  const handleNextPage = () => {
    if (isFlipping) return;
    if (currentSpread < totalSpreads - 1) {
      setFlipDirection('next');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentSpread((prev) => prev + 1);
        setIsFlipping(false);
      }, 500);
    }
  };

  const handlePrevPage = () => {
    if (isFlipping) return;
    if (currentSpread > 0) {
      setFlipDirection('prev');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentSpread((prev) => prev - 1);
        setIsFlipping(false);
      }, 500);
    } else {
      setIsOpen(false);
    }
  };

  const handleSelectSpread = (targetIdx) => {
    if (isFlipping || targetIdx === currentSpread) return;
    const dir = targetIdx > currentSpread ? 'next' : 'prev';
    setFlipDirection(dir);
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentSpread(targetIdx);
      setIsFlipping(false);
    }, 500);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // 4 bookmark tabs representing the 4 key sections/highlights:
  // 1. Projects - Web and mobile projects I've built with code.
  // 2. Certificates & Achievements - Milestones from user reference (10 items).
  // 3. My Designs - UI/UX creative works made in Figma (2 items).
  // 4. Coming Soon - Exploration and exciting lab roadmap.
  const bookmarkTabs = [
    {
      id: 'projects',
      category: 'CODE & BUILD',
      titleLines: [
        'Projects',
        'Web & mobile projects',
        "I've built with code."
      ],
      highlightLineIndex: 1,
      iconType: 'cloche',
      onClick: () => handleSwitchSection('projects', 0)
    },
    {
      id: 'certificates',
      category: 'MILESTONES',
      titleLines: [
        'Certificates',
        '& Achievements',
        'Milestones along the way.'
      ],
      highlightLineIndex: 1,
      iconType: 'hoodie',
      onClick: () => handleSwitchSection('certificates', 0)
    },
    {
      id: 'designs',
      category: 'UI/UX & FIGMA',
      titleLines: [
        'My Designs',
        'UI/UX creative works',
        'Made in Figma.'
      ],
      highlightLineIndex: 1,
      iconType: 'house',
      onClick: () => handleSwitchSection('designs', 0)
    },
    {
      id: 'coming-soon',
      category: 'EXPLORATION',
      titleLines: [
        'Coming Soon',
        'More cool stuff is on',
        'the way. Stay tuned!'
      ],
      highlightLineIndex: 1,
      iconType: 'car',
      onClick: () => handleSwitchSection('coming-soon', 0)
    }
  ];

  const navControls = {
    onPrev: handlePrevPage,
    onNext: handleNextPage,
    currentSpread,
    totalSpreads,
    onSelectSpread: handleSelectSpread,
    onClose: handleClose,
  };

  // Active spread item indices for current tab
  const leftIdx = currentSpread * 2;
  const rightIdx = currentSpread * 2 + 1;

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
              <div className="font-mono text-xs sm:text-sm lg:text-base font-black tracking-[0.45em] text-[#3b75cb] uppercase drop-shadow-xs flex items-center gap-4 sm:gap-6">
                <span>R E C O R D</span>
                <span>O F</span>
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
                Certificates &amp; Achievements
              </div>

            </div>

            {/* ---------------------------------------------------- */}
            {/* RIGHT SIDE: THE CLOSED SCRAPBOOK BOOK (Tightly paired) */}
            {/* ---------------------------------------------------- */}
            <div className="flex justify-center flex-shrink-0 cursor-pointer group relative z-20">
              <div
                onClick={() => handleSwitchSection(activeTab, 0)}
                className="relative"
              >
                {/* Realistic Book Shadow */}
                <div className="absolute inset-x-8 -bottom-3 h-8 bg-black/30 rounded-3xl blur-xl pointer-events-none" />

                {/* The Scrapbook Cover with meai.png and 4 ticket tabs */}
                <ScrapbookCover
                  onOpenBook={() => handleSwitchSection(activeTab, 0)}
                  onSelectTab={(idx) => handleSwitchSection(bookmarkTabs[idx].id, 0)}
                  projects={projects}
                  tabs={bookmarkTabs.map(tab => ({ ...tab, isActive: activeTab === tab.id }))}
                />
              </div>
            </div>

          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* CASE 2: BOOK IS OPEN -> 2 PAGES SHOWN AT ONCE ON 2-PAGE SPREAD            */}
        {/* ========================================================================= */}
        {isOpen && (
          <motion.div
            key="open-book-spread"
            initial={{ opacity: 0, scale: 0.92, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.92, rotateY: 15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[1120px] mx-auto px-2 sm:px-4 py-2"
          >
            {/* Book Spine Center Drop Shadow */}
            <div className="absolute inset-x-8 -bottom-6 h-12 bg-black/40 rounded-full blur-2xl pointer-events-none" />

            {/* Top Bar: Spread Counter & Close Button arranged to the right on desktop */}
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 mb-2.5 px-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/90 border border-purple-200/80 text-purple-900 font-mono text-[11px] font-bold shadow-2xs">
                <span>
                  {activeTab === 'projects' && `SPREAD ${String(currentSpread + 1).padStart(2, '0')} / ${String(totalSpreads).padStart(2, '0')}`}
                  {activeTab === 'certificates' && `SPREAD ${String(currentSpread + 1).padStart(2, '0')} / ${String(totalSpreads).padStart(2, '0')}`}
                  {activeTab === 'designs' && `SPREAD 01 / 01`}
                  {activeTab === 'coming-soon' && `SPREAD 01 / 01`}
                </span>
                <span className="text-purple-400">•</span>
                <span>
                  {activeTab === 'projects' && `PROJECTS ${leftIdx + 1}${projects[rightIdx] ? ` & ${rightIdx + 1}` : ''}`}
                  {activeTab === 'certificates' && `MILESTONES ${leftIdx + 1}${milestones[rightIdx] ? ` & ${rightIdx + 1}` : ''}`}
                  {activeTab === 'designs' && `FIGMA & UI/UX DESIGNS`}
                  {activeTab === 'coming-soon' && `EXPLORATION & COMING SOON`}
                </span>
              </div>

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

              {/* 4 Ticket Bookmarks protruding from the right page of the open binder */}
              <div className="hidden lg:flex absolute left-[calc(100%-34px)] xl:left-[calc(100%-40px)] top-12 sm:top-14 bottom-14 flex-col justify-between w-[190px] xl:w-[245px] pointer-events-none z-10">
                {bookmarkTabs.map((tab, idx) => {
                  const isCurrent = activeTab === tab.id;
                  const rotationTransform =
                    idx === 1 ? 'rotate(3deg)' :
                    idx === 2 ? 'rotate(-3deg)' : 'none';

                  return (
                    <div
                      key={tab.id}
                      className="relative pointer-events-auto transition-transform duration-300"
                      style={{
                        transform: rotationTransform,
                        transformOrigin: 'left center',
                      }}
                    >
                      <BookmarkTicket
                        id={`open-bookmark-${tab.id}`}
                        category={tab.category}
                        titleLines={tab.titleLines}
                        highlightLineIndex={tab.highlightLineIndex}
                        iconType={tab.iconType}
                        showChibi={idx === 1}
                        isActive={isCurrent}
                        onClick={(e) => {
                          e?.stopPropagation();
                          if (tab.onClick) tab.onClick();
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Outer paper edge thickness */}
              <div className="absolute -bottom-2 inset-x-4 h-3 bg-stone-300 rounded-b-2xl border border-stone-400 pointer-events-none" />

              {/* 2-Page Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 relative min-h-[540px] sm:min-h-[580px] lg:min-h-[600px] z-20">

                {/* 1. PROJECTS TAB (Bookmark 1) */}
                {activeTab === 'projects' && (
                  <>
                    <ProjectPage
                      project={projects[leftIdx]}
                      pageNumber={leftIdx + 1}
                      totalProjects={projects.length}
                      isLeft={true}
                    />
                    <ProjectPage
                      project={projects[rightIdx]}
                      pageNumber={rightIdx + 1}
                      totalProjects={projects.length}
                      isLeft={false}
                      navControls={navControls}
                    />
                  </>
                )}

                {/* 2. CERTIFICATES & ACHIEVEMENTS TAB (Bookmark 2) */}
                {activeTab === 'certificates' && (
                  <>
                    <MilestonePage
                      milestone={milestones[leftIdx]}
                      pageNumber={leftIdx + 1}
                      totalMilestones={milestones.length}
                      isLeft={true}
                    />
                    <MilestonePage
                      milestone={milestones[rightIdx]}
                      pageNumber={rightIdx + 1}
                      totalMilestones={milestones.length}
                      isLeft={false}
                      navControls={navControls}
                    />
                  </>
                )}

                {/* 3. FIGMA & UI/UX DESIGNS TAB (Bookmark 3) */}
                {activeTab === 'designs' && (
                  <>
                    <DesignPage
                      design={designs[0]}
                      pageNumber={1}
                      totalDesigns={designs.length}
                      isLeft={true}
                    />
                    <DesignPage
                      design={designs[1]}
                      pageNumber={2}
                      totalDesigns={designs.length}
                      isLeft={false}
                      navControls={navControls}
                    />
                  </>
                )}

                {/* 4. EXPLORATION & COMING SOON TAB (Bookmark 4) */}
                {activeTab === 'coming-soon' && (
                  <>
                    <ComingSoonLeftPage />
                    <ComingSoonRightPage navControls={navControls} />
                  </>
                )}

                {/* ================= CENTER BINDER RINGS ================= */}
                <div className="hidden lg:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 flex-col justify-between py-6 pointer-events-none z-30">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-center">
                      <div className="w-8 h-3.5 rounded-full bg-gradient-to-r from-stone-400 via-stone-100 to-stone-400 shadow-md border border-stone-400/80" />
                    </div>
                  ))}
                </div>

                {/* ================= ORIGINAL 3D TURNING PAGE OVERLAY ANIMATION ================= */}
                <AnimatePresence>
                  {isFlipping && (
                    <motion.div
                      key={`flip-${activeTab}-${currentSpread}-${flipDirection}`}
                      initial={{
                        rotateY: flipDirection === 'next' ? 0 : -180,
                        boxShadow: '0 0 0 rgba(0,0,0,0)',
                      }}
                      animate={{
                        rotateY: flipDirection === 'next' ? -180 : 0,
                        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.645, 0.045, 0.355, 1.0] }}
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

          </motion.div>
        )}

      </div>

    </div>
  );
}
