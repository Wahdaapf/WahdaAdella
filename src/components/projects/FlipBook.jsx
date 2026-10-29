import React, { useState, useEffect } from 'react';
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
import MilestonePage from './MilestonePage';
import ProjectImagePreview from './ProjectImagePreview';

/**
 * ProjectPage: Renders an individual project inside one page (Left or Right) of the open spread.
 * Styled with realistic scrapbook touches: washi tape, polaroid photo frame, tech pills, and action links.
 * When isLeft is false (Right Page), houses the navigation controls in the bottom-right corner!
 */
function ProjectPage({ project, pageNumber, totalProjects, isLeft = true }) {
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
        {/* Subtle Spine Crease Shadow */}
        <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-black/5 to-transparent pointer-events-none z-10" />

        {/* Washi Tape */}
        <div className="absolute top-3 right-6 w-24 h-5 bg-amber-100/90 border-y border-dashed border-amber-300/60 backdrop-blur-xs rotate-[2deg] shadow-2xs pointer-events-none" />

        <div className="space-y-4 pt-3 flex-1 flex flex-col justify-center max-w-md mx-auto text-center">

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              More Ideas Cooking! 🍳
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Thank you for exploring my project showcase! I am constantly learning new technologies, experimenting with creative UI/UX designs, and building responsive fullstack applications.
            </p>
          </div>

        </div>

        {/* Clean Editorial Footer */}
        <div className="pt-3 border-t border-stone-200/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>✦ END OF PROJECTS</span>
          <span className="font-bold tracking-widest">— {String(pageNumber).padStart(2, '0')} —</span>
        </div>
      </div>
    );
  }

  // Parse project title into Main Title & Subtitle for clean hierarchy
  const rawTitle = project.title || '';
  const titleParts = rawTitle.includes(' – ')
    ? rawTitle.split(' – ')
    : rawTitle.includes(' - ')
      ? rawTitle.split(' - ')
      : [rawTitle, ''];
  const mainTitle = titleParts[0].trim();
  const subTitle = titleParts.slice(1).join(' - ').trim();

  return (
    <div
      className={`py-6 sm:py-7 lg:py-8 relative flex flex-col justify-between h-full w-full self-stretch ${isLeft
        ? 'pl-6 sm:pl-7 lg:pl-8 pr-8 sm:pr-10 lg:pr-12 border-b lg:border-b-0 lg:border-r border-stone-200'
        : 'pl-8 sm:pl-10 lg:pl-12 pr-6 sm:pr-7 lg:pr-8'
        }`}
      style={{
        backgroundColor: isLeft ? '#faf8f5' : '#fbfaf7',
        backgroundImage: `
          radial-gradient(circle at ${isLeft ? '12% 18%' : '88% 82%'}, ${isLeft ? 'rgba(215, 210, 248, 0.22)' : 'rgba(254, 243, 199, 0.22)'
          } 0%, transparent 45%),
          linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 18px 18px, 18px 18px'
      }}
    >
      {/* Inner spine crease shadow for realistic 3D book depth */}
      <div
        className={`absolute top-0 bottom-0 pointer-events-none z-10 ${isLeft
          ? 'right-0 w-7 bg-gradient-to-l from-black/6 to-transparent'
          : 'left-0 w-7 bg-gradient-to-r from-black/6 to-transparent'
          }`}
      />

      {/* Main Page Content Flow */}
      <div className="space-y-3 flex-1 flex flex-col justify-start min-h-0">
        {/* Clean Editorial Header Bar */}
        <div className="flex items-center justify-between relative z-10 pb-2.5 border-b border-dashed border-stone-300 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-black text-[#055a38] tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-sky-100/90 border border-sky-200/90 shadow-2xs">
              PAGE {String(pageNumber).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
            </span>
            <span className="text-[11px] font-bold text-slate-700 tracking-tight">
              {project.role}
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold text-slate-600 bg-white/90 px-2.5 py-0.5 rounded-md border border-stone-200 shadow-2xs">
            {project.period}
          </span>
        </div>

        {/* Refined Polaroid Photo Frame with Authentic Washi Masking Tape */}
        <div className="relative mx-auto w-full aspect-[16/9.5] max-h-[200px] sm:max-h-[225px] rounded-xl bg-white p-2 sm:p-2.5 shadow-[0_8px_22px_rgba(30,20,60,0.08)] border border-stone-200/90 mt-5 mb-3 flex flex-col flex-shrink-0">
          {/* Authentic Washi Masking Tape with Sawtooth Torn Edges & Texture */}
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 sm:w-36 h-5.5 bg-[#fef08a]/85 backdrop-blur-[1.5px] border-y border-amber-300/60 shadow-[0_2px_6px_rgba(180,83,9,0.18)] rotate-[-1.2deg] pointer-events-none z-20"
            style={{
              clipPath:
                'polygon(0% 0%, 100% 0%, 98.5% 15%, 100% 30%, 98.5% 45%, 100% 60%, 98.5% 75%, 100% 90%, 98.5% 100%, 0% 100%, 1.5% 90%, 0% 75%, 1.5% 60%, 0% 45%, 1.5% 30%, 0% 15%)',
              backgroundImage:
                'repeating-linear-gradient(135deg, rgba(217, 119, 6, 0.12) 0px, rgba(217, 119, 6, 0.12) 2px, transparent 2px, transparent 6px)'
            }}
          />

          <ProjectImagePreview
            src={project.image || '/images/project-bli-ocr.png'}
            alt={project.title}
            figNumber={pageNumber}
            className="flex-1"
          />

          <div className="pt-2 px-1 flex items-center justify-between text-[10.5px] text-slate-500 font-mono font-medium flex-shrink-0">
            <span className="truncate max-w-[200px] sm:max-w-[240px] font-bold text-slate-700 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8ec63f] inline-block flex-shrink-0" />
              <span className="truncate">{mainTitle}</span>
            </span>
            <span className="text-[#055a38] font-mono font-black text-[10px] tracking-wider bg-sky-50 px-2 py-0.5 rounded border border-sky-200/80">
              FIG. {String(pageNumber).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Title & Description Section: Clear Hierarchy with comfortable padding */}
        <div className="space-y-1.5 flex-1 min-h-0 flex flex-col justify-start pt-1 px-1 sm:px-2">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-tight">
              {mainTitle}
            </h3>
            {subTitle && (
              <p className="text-[11.5px] sm:text-xs font-semibold text-[#055a38]/90 line-clamp-1 mt-0.5">
                {subTitle}
              </p>
            )}
          </div>
          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-3 sm:line-clamp-4 font-normal">
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom Section: Tech Stack & Page Number Aligned Harmoniously */}
      <div className="pt-3 border-t border-stone-200/80 mt-auto flex-shrink-0 flex items-center justify-between gap-3 flex-wrap">
        {/* Tech stack sticker pills */}
        <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
          <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-slate-400 mr-0.5">
            STACK:
          </span>
          {project.technologies?.slice(0, 5).map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-0.5 rounded-md text-[10px] sm:text-[10.5px] font-semibold bg-white text-slate-700 border border-stone-200/90 shadow-2xs hover:border-purple-300 hover:text-purple-900 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.technologies?.length > 5 && (
            <span className="px-1.5 py-0.5 rounded-md text-[9.5px] font-bold text-slate-500 bg-stone-100 border border-stone-200">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Page Watermark */}
        <span className="text-xs font-mono text-slate-400 tracking-widest font-bold flex-shrink-0">
          — {String(pageNumber).padStart(2, '0')} —
        </span>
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

  // Preload project images in background so navigating between spreads is instantaneous
  useEffect(() => {
    projects.forEach((proj) => {
      if (proj?.image) {
        const img = new window.Image();
        img.src = proj.image;
      }
    });
  }, [projects]);

  // Calculate total spreads based on current active tab
  const getTotalSpreadsForTab = (tab) => {
    switch (tab) {
      case 'projects':
        return Math.ceil(projects.length / 2);
      case 'certificates':
        return Math.ceil(milestones.length / 2);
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
      setCurrentSpread((prev) => prev + 1);
      setTimeout(() => {
        setIsFlipping(false);
      }, 500);
    }
  };

  const handlePrevPage = () => {
    if (isFlipping) return;
    if (currentSpread > 0) {
      setFlipDirection('prev');
      setIsFlipping(true);
      setCurrentSpread((prev) => prev - 1);
      setTimeout(() => {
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
    setCurrentSpread(targetIdx);
    setTimeout(() => {
      setIsFlipping(false);
    }, 500);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // 4 bookmark tabs:
  // 1. Projects - Web and mobile projects I've built with code (clickable).
  // 2. Certificates & Achievements - Milestones along the way (clickable).
  // 3. Coming Soon - Non-clickable teaser bookmark.
  // 4. Coming Soon - Non-clickable teaser bookmark.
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
      disabled: false,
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
      disabled: false,
      onClick: () => handleSwitchSection('certificates', 0)
    },
    {
      id: 'coming-soon-1',
      category: 'COMING SOON',
      titleLines: [
        'Coming Soon',
        'More cool stuff is on',
        'the way. Stay tuned!'
      ],
      highlightLineIndex: 1,
      iconType: 'house',
      disabled: true,
      onClick: undefined
    },
    {
      id: 'coming-soon-2',
      category: 'EXPLORATION',
      titleLines: [
        'Coming Soon',
        'More cool stuff is on',
        'the way. Stay tuned!'
      ],
      highlightLineIndex: 1,
      iconType: 'car',
      disabled: true,
      onClick: undefined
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
            className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 sm:gap-12 lg:gap-20 xl:gap-24 py-2 sm:py-4"
          >
            {/* ---------------------------------------------------- */}
            {/* LEFT SIDE: 3 WORDS TYPOGRAPHY & CONNECTED MINI BADGE  */}
            {/* ---------------------------------------------------- */}
            <div className="flex flex-col items-start space-y-2 sm:space-y-3 flex-shrink-0 z-10">

              {/* Word 1: R E C O R D  O F */}
              <div className="font-mono text-xs sm:text-sm lg:text-base font-black tracking-[0.45em] text-[#055a38] uppercase drop-shadow-xs flex items-center gap-4 sm:gap-6">
                <span>R E C O R D</span>
                <span>O F</span>
              </div>

              {/* Word 2: PROJECTS */}
              <h1
                className="relative inline-block text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none select-none"
                style={{
                  fontFamily: "'Impact', 'Arial Black', sans-serif",
                  filter: 'drop-shadow(0 3px 0px #8d5612) drop-shadow(0 5px 12px rgba(141, 86, 18, 0.3))',
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 text-white"
                  style={{
                    WebkitTextStroke: '10px #ffffff',
                    paintOrder: 'stroke fill',
                  }}
                >
                  PROJECTS
                </span>
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-[#fef08a] via-[#fde047] to-[#facc15]">
                  PROJECTS
                </span>
              </h1>

              {/* Word 3: Certificates & Achievements */}
              <div className="text-xl sm:text-xl lg:text-2xl font-black tracking-[0.22em] text-[#055a38] uppercase leading-snug">
                Certificates &amp;
                <br />
                Achievements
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
                  tabs={bookmarkTabs.map(tab => ({ ...tab, isActive: false }))}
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100/90 border border-sky-200/80 text-[#055a38] font-mono text-[11px] font-bold shadow-2xs">
                <span>
                  {activeTab === 'projects' && `SPREAD ${String(currentSpread + 1).padStart(2, '0')} / ${String(totalSpreads).padStart(2, '0')}`}
                  {activeTab === 'certificates' && `SPREAD ${String(currentSpread + 1).padStart(2, '0')} / ${String(totalSpreads).padStart(2, '0')}`}
                </span>
                <span className="text-[#8ec63f]">•</span>
                <span>
                  {activeTab === 'projects' && `PROJECTS ${leftIdx + 1}${projects[rightIdx] ? ` & ${rightIdx + 1}` : ''}`}
                  {activeTab === 'certificates' && `MILESTONES ${leftIdx + 1}${milestones[rightIdx] ? ` & ${rightIdx + 1}` : ''}`}
                </span>
              </div>

              <button
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-sky-50 text-[#055a38] font-bold text-xs shadow-md border border-sky-200 transition-all hover:scale-105"
              >
                <X className="w-3.5 h-3.5 text-[#055a38]" />
                <span>Close Book 📕</span>
              </button>
            </div>

            {/* ================= THE OPEN BOOK BINDER ================= */}
            <div className="relative rounded-3xl bg-[#fdfcfa] shadow-[0_30px_70px_rgba(0,0,0,0.4)] border-4 border-[#299ee6] overflow-visible">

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
                        disabled={tab.disabled}
                        onClick={(e) => {
                          e?.stopPropagation();
                          if (tab.disabled) return;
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
                      key={`project-page-${leftIdx}-${projects[leftIdx]?.id}`}
                      project={projects[leftIdx]}
                      pageNumber={leftIdx + 1}
                      totalProjects={projects.length}
                      isLeft={true}
                    />
                    <ProjectPage
                      key={`project-page-${rightIdx}-${projects[rightIdx]?.id || 'end'}`}
                      project={projects[rightIdx]}
                      pageNumber={rightIdx + 1}
                      totalProjects={projects.length}
                      isLeft={false}
                    />
                  </>
                )}

                {/* 2. CERTIFICATES & ACHIEVEMENTS TAB (Bookmark 2) */}
                {activeTab === 'certificates' && (
                  <>
                    <MilestonePage
                      key={`milestone-left-${leftIdx}-${milestones[leftIdx]?.id}`}
                      milestone={milestones[leftIdx]}
                      pageNumber={leftIdx + 1}
                      totalMilestones={milestones.length}
                      isLeft={true}
                    />
                    <MilestonePage
                      key={`milestone-right-${rightIdx}-${milestones[rightIdx]?.id || 'finale'}`}
                      milestone={milestones[rightIdx]}
                      pageNumber={rightIdx + 1}
                      totalMilestones={milestones.length}
                      isLeft={false}
                    />
                  </>
                )}

                {/* ================= CENTER BINDER RINGS & HOLE PUNCHES ================= */}
                <div className="hidden lg:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-12 flex-col justify-between py-6 pointer-events-none z-30">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between w-full px-0.5">
                      {/* Left Paper Hole Punch */}
                      <div className="w-2.5 h-2.5 rounded-full bg-[#181624]/70 shadow-[inset_0_1.5px_2px_rgba(0,0,0,0.6)] border border-stone-300/40" />
                      {/* Center Metallic Ring Bar */}
                      <div className="w-7 h-3 rounded-full bg-gradient-to-r from-stone-400 via-stone-100 to-stone-400 shadow-md border border-stone-400/80 -mx-1 relative z-10" />
                      {/* Right Paper Hole Punch */}
                      <div className="w-2.5 h-2.5 rounded-full bg-[#181624]/70 shadow-[inset_0_1.5px_2px_rgba(0,0,0,0.6)] border border-stone-300/40" />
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

            {/* ================= BOTTOM SPREAD CONTROLLER DOCK ================= */}
            <div className="mt-4 flex items-center justify-center">
              <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/95 backdrop-blur-md px-3 sm:px-4 py-2 rounded-2xl shadow-[0_10px_25px_rgba(30,20,60,0.12)] border border-purple-200/90">
                <button
                  onClick={handlePrevPage}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-purple-950 bg-purple-50 hover:bg-purple-100 transition-all hover:scale-102 active:scale-98 shadow-2xs"
                  title="Previous Spread"
                >
                  <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-700" />
                  <span>{currentSpread === 0 ? 'Close 📕' : 'Prev Spread'}</span>
                </button>

                <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-xl bg-purple-50/60 border border-purple-100/80">
                  <span className="text-[10.5px] sm:text-[11px] font-mono font-black text-purple-900 hidden sm:inline">
                    SPREAD {currentSpread + 1} / {totalSpreads}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalSpreads }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => handleSelectSpread(i)}
                        aria-label={`Spread ${i + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${currentSpread === i
                          ? 'w-5 bg-gradient-to-r from-purple-600 to-indigo-600 shadow-xs'
                          : 'w-2 bg-purple-200 hover:bg-purple-300'
                          }`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleNextPage}
                  disabled={currentSpread === totalSpreads - 1}
                  className={`inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${currentSpread === totalSpreads - 1
                    ? 'text-slate-400 bg-stone-100 cursor-not-allowed'
                    : 'text-white bg-gradient-to-r from-purple-600 to-indigo-600 shadow-xs hover:shadow-md hover:shadow-purple-500/25 hover:scale-102 active:scale-98'
                    }`}
                  title="Next Spread"
                >
                  <span>Next Spread</span>
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

          </motion.div>
        )}

      </div>

    </div>
  );
}
