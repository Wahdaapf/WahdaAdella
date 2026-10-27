import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ImageOff, ZoomIn, X, ExternalLink, Maximize2 } from 'lucide-react';

/**
 * NoImageCard:
 * Realistic, high-aesthetic scrapbook placeholder card displayed when a project
 * has no image specified, uses /images/no-image.svg, or when an image fails to load.
 * Prominently features the caption "NO IMAGE" with blueprint/scrapbook styling.
 */
function NoImageCard({ alt = 'Project', figNumber }) {
  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col justify-between p-3 sm:p-4 text-center select-none bg-gradient-to-br from-[#0b0f19] via-[#171435] to-[#0b0f19]">
      {/* Blueprint Grid background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: '16px 16px',
        }}
      />

      {/* Outer Dashed Blueprint Frame */}
      <div className="absolute inset-2 sm:inset-2.5 rounded-lg border-2 border-dashed border-purple-400/35 pointer-events-none" />

      {/* Top Banner / Stamp */}
      <div className="relative z-10 flex items-center justify-between text-[9px] sm:text-[10px] font-mono font-bold">
        <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-500/40 text-purple-300 tracking-wider">
          ✦ NO PREVIEW
        </span>
        {figNumber && (
          <span className="text-slate-400/80 tracking-widest uppercase">
            FIG. {figNumber}
          </span>
        )}
      </div>

      {/* Center Graphic & Bold "NO IMAGE" Caption */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto py-1">
        <div className="relative mb-2">
          {/* Subtle glowing aura */}
          <div className="absolute -inset-1 rounded-2xl bg-purple-600/25 blur-sm" />
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-purple-950/90 border border-purple-400/40 flex items-center justify-center text-purple-300 shadow-md">
            <ImageOff className="w-5 h-5 sm:w-6 sm:h-6 text-purple-300" />
          </div>
        </div>

        {/* Primary Caption: NO IMAGE */}
        <h4 className="text-base sm:text-lg font-black tracking-wider text-slate-100 uppercase font-mono drop-shadow-sm">
          NO IMAGE
        </h4>

        {/* Subtitle / Context Note */}
        <p className="text-[10px] sm:text-[11px] text-slate-300/80 font-medium max-w-[200px] sm:max-w-[240px] truncate mt-0.5">
          {alt || 'Preview not available yet'}
        </p>

        {/* Mini Monospace Status Chip */}
        <div className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900/80 border border-slate-700/60 text-[9px] font-mono text-purple-300 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Code &amp; Demo Available</span>
        </div>
      </div>

      {/* Bottom Corner Archive Metadata */}
      <div className="relative z-10 flex items-center justify-between text-[8.5px] sm:text-[9px] text-slate-500 font-mono">
        <span className="truncate max-w-[140px] text-left">ARCHIVE SNAPSHOT</span>
        <span>STATUS: PENDING</span>
      </div>
    </div>
  );
}

/**
 * ProjectImagePreview:
 * High-aesthetic Polaroid image container with:
 * 1. Immediate animated skeleton loader upon page click/turn (clears old image instantly).
 * 2. Elegant "NO IMAGE" placeholder card when no image is provided or when image fails to load.
 * 3. Interactive Fullscreen Lightbox Modal when the image is clicked to view the full resolution image!
 */
export default function ProjectImagePreview({
  src,
  alt = 'Project Preview',
  figNumber,
  className = '',
  imgClassName = 'object-cover object-top',
  minLoadingMs = 280
}) {
  const isExplicitNoImage = !src || src.trim() === '' || src === '/images/no-image.svg';
  const [isLoading, setIsLoading] = useState(!isExplicitNoImage);
  const [hasError, setHasError] = useState(isExplicitNoImage);
  const [activeSrc, setActiveSrc] = useState(isExplicitNoImage ? null : src);
  const [isOpenModal, setIsOpenModal] = useState(false);

  // Whenever src changes (e.g. flipping pages), IMMEDIATELY switch to skeleton state
  // and clear the old image so the old image never flashes on the newly opened page!
  useEffect(() => {
    if (!src || src.trim() === '' || src === '/images/no-image.svg') {
      setIsLoading(false);
      setHasError(true);
      setActiveSrc(null);
      return;
    }

    // 1. Immediately reset to skeleton loading state & clear old image
    setIsLoading(true);
    setHasError(false);
    setActiveSrc(null);

    let isMounted = true;
    const startTime = Date.now();

    // 2. Preload the new image cleanly
    const img = new Image();
    img.src = src;

    img.onload = () => {
      if (!isMounted) return;
      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, minLoadingMs - elapsed);

      setTimeout(() => {
        if (!isMounted) return;
        setActiveSrc(src);
        setIsLoading(false);
      }, delay);
    };

    img.onerror = () => {
      if (!isMounted) return;
      setIsLoading(false);
      setHasError(true);
      setActiveSrc(null);
    };

    return () => {
      isMounted = false;
    };
  }, [src, minLoadingMs]);

  // Listen for Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpenModal(false);
      }
    };

    if (isOpenModal) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpenModal]);

  const canExpand = activeSrc && !hasError && !isLoading;

  return (
    <>
      <div
        onClick={() => {
          if (canExpand) {
            setIsOpenModal(true);
          }
        }}
        className={`w-full h-full rounded-lg bg-slate-900 overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center min-h-0 select-none ${
          canExpand ? 'cursor-zoom-in group' : ''
        } ${className}`}
        title={canExpand ? 'Click to view full image' : undefined}
      >
        {/* ================= SKELETON LOADER (Shown immediately on page turn) ================= */}
        {isLoading && !hasError && (
          <div
            className="absolute inset-0 bg-[#0f172a] z-20 flex flex-col justify-between p-3 sm:p-4 select-none overflow-hidden"
            aria-busy="true"
            aria-label="Loading preview"
          >
            {/* Top Fake Browser / App Header Bar */}
            <div className="flex items-center justify-between w-full pb-2 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-700/80 animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-slate-700/80 animate-pulse" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-slate-700/80 animate-pulse" style={{ animationDelay: '300ms' }} />
              </div>
              <div className="w-24 sm:w-28 h-2 rounded-full bg-slate-800 border border-slate-700/50 animate-pulse" />
            </div>

            {/* Center Blueprint / Skeleton Icon & Status */}
            <div className="flex flex-col items-center justify-center gap-2 my-auto py-2">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-300 shadow-inner animate-pulse">
                <Sparkles className="w-5 h-5 text-purple-300 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-950/60 border border-purple-800/40 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                <span className="text-[9.5px] font-mono tracking-wider text-purple-200 font-bold uppercase">
                  Loading Preview{figNumber ? ` • FIG. ${figNumber}` : ''}...
                </span>
              </div>
            </div>

            {/* Bottom Wireframe Layout Lines */}
            <div className="space-y-1.5 w-full pt-1">
              <div className="w-3/4 h-2 rounded-full bg-slate-800 animate-pulse" />
              <div className="w-1/2 h-1.5 rounded-full bg-slate-800/70 animate-pulse" />
            </div>

            {/* Animated Shimmer Sweep Highlight */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%)',
                animation: 'shimmer 1.8s infinite',
              }}
            />
          </div>
        )}

        {/* ================= NO IMAGE PLACEHOLDER CARD ================= */}
        {hasError ? (
          <NoImageCard alt={alt} figNumber={figNumber} />
        ) : activeSrc ? (
          /* ================= THE ACTUAL PROJECT IMAGE ================= */
          <img
            key={activeSrc}
            src={activeSrc}
            alt={alt}
            className={`w-full h-full ${imgClassName} transition-all duration-300 opacity-100 group-hover:scale-102`}
          />
        ) : null}

        {/* Subtle soft gradient overlay */}
        {!hasError && activeSrc && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none z-10" />
        )}

        {/* Hover Zoom-In Hint Overlay */}
        {canExpand && (
          <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center z-20 pointer-events-none">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-white text-xs font-semibold shadow-lg border border-white/25 transform group-hover:scale-105 transition-transform duration-200">
              <ZoomIn className="w-3.5 h-3.5 text-purple-300" />
              <span>Lihat Ukuran Penuh</span>
            </div>
          </div>
        )}
      </div>

      {/* ================= FULLSCREEN LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {isOpenModal && activeSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpenModal(false)}
            className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-6"
          >
            {/* Top Modal Header Bar */}
            <div
              className="w-full max-w-5xl flex items-center justify-between pb-2 text-white z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2">
                {figNumber && (
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-400/30 font-bold">
                    FIG. {figNumber}
                  </span>
                )}
                <h4 className="font-bold text-sm sm:text-base text-slate-100 truncate max-w-[240px] sm:max-w-md">
                  {alt}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  title="Buka gambar di tab baru"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setIsOpenModal(false)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-red-500 text-white font-bold text-xs transition-colors shadow-md"
                  title="Tutup (Esc)"
                >
                  <X className="w-4 h-4" />
                  <span>Tutup</span>
                </button>
              </div>
            </div>

            {/* Center Image Display */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[82vh] overflow-hidden rounded-2xl bg-slate-950 border border-white/20 shadow-2xl flex items-center justify-center p-1 sm:p-2 my-auto"
            >
              <img
                src={activeSrc}
                alt={alt}
                className="max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-xl select-none"
              />
            </motion.div>

            {/* Bottom Keyboard Hint */}
            <p className="text-slate-400 text-xs font-mono text-center select-none pt-2">
              Klik di luar gambar atau tekan <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white font-semibold">ESC</kbd> untuk menutup
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
