import React, { useState, useEffect } from 'react';
import { Sparkles, ImageOff } from 'lucide-react';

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

  return (
    <div
      className={`w-full h-full rounded-lg bg-slate-900 overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center min-h-0 ${className}`}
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
          className={`w-full h-full ${imgClassName} transition-opacity duration-300 opacity-100`}
        />
      ) : null}

      {/* Subtle soft gradient overlay */}
      {!hasError && activeSrc && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none z-10" />
      )}
    </div>
  );
}
