import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, BookCheck, Sparkles, Layers } from 'lucide-react';
import ScrapbookCover from './ScrapbookCover';
import ScrapbookOpen from './ScrapbookOpen';

/**
 * BookScrapbook: Main container with 3D animation to open/close the scrapbook.
 * Provides seamless transition between the closed aesthetic journal cover (with ticket tabs)
 * and the rich 2-page interior spread ("isian buku").
 */
export default function BookScrapbook({ projects = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOpenBook = () => {
    setIsOpen(true);
  };

  const handleCloseBook = () => {
    setIsOpen(false);
  };

  const handleSelectTab = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <div className="w-full relative">

      {/* Mode Switcher / Quick Action Controls */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <button
          onClick={() => setIsOpen(false)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shadow-sm ${
            !isOpen
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-purple-900/40 scale-105'
              : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Cover View</span>
        </button>

        <button
          onClick={() => setIsOpen(true)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shadow-sm ${
            isOpen
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-purple-900/40 scale-105'
              : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Open Pages (Isi Buku)</span>
        </button>
      </div>

      {/* Animated 3D Book Container */}
      <div className="relative min-h-[580px] sm:min-h-[640px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* ================= STATE 1: CLOSED COVER ================= */
            <motion.div
              key="closed-cover"
              initial={{ opacity: 0, rotateY: 35, scale: 0.92 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -35, scale: 0.92 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d', perspective: 1200 }}
              className="w-full flex justify-center"
            >
              <ScrapbookCover
                onOpenBook={handleOpenBook}
                onSelectTab={handleSelectTab}
                projects={projects}
              />
            </motion.div>
          ) : (
            /* ================= STATE 2: OPEN 2-PAGE SPREAD ================= */
            <motion.div
              key="open-pages"
              initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateX: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d', perspective: 1200 }}
              className="w-full flex justify-center"
            >
              <ScrapbookOpen
                projects={projects}
                currentIndex={currentIndex}
                onNext={handleNext}
                onPrev={handlePrev}
                onSelectIndex={setCurrentIndex}
                onCloseBook={handleCloseBook}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
