import React, { useState } from 'react';
import { ExternalLink, Layers, Sparkles, Layout, Palette, Figma, ChevronLeft, ChevronRight, Check } from 'lucide-react';

/**
 * DesignPlaceholderCard:
 * Stylized Figma workspace / UI mockup fallback when image is not yet provided.
 */
function DesignPlaceholderCard({ design, pageNumber }) {
  const isMobile = design.category?.toLowerCase().includes('mobile');

  return (
    <div className="w-full h-full relative overflow-hidden rounded-lg bg-[#1e1e1e] p-3 sm:p-4 text-white flex flex-col justify-between border border-purple-500/30 shadow-inner select-none">
      {/* Figma Canvas UI Header */}
      <div className="flex items-center justify-between pb-2 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-2">
          {/* Figma color balls */}
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f24e1e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#a259ff]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#1abcfe]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#0acf83]" />
          </div>
          <span className="text-[10px] font-mono text-slate-300 font-bold">Figma Workspace</span>
        </div>
        <span className="text-[9px] font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800/60 font-semibold">
          100% Zoom
        </span>
      </div>

      {/* Center UI Preview Mockup */}
      <div className="relative z-10 my-auto py-1 flex items-center justify-center gap-3">
        {isMobile ? (
          // Mobile Phone UI Mockup
          <div className="w-32 h-28 rounded-2xl bg-[#0f172a] border-2 border-purple-400/40 p-2 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-[7px] text-slate-400 border-b border-white/10 pb-1">
              <span>9:41</span>
              <span className="text-emerald-400 font-bold">5G</span>
            </div>
            <div className="space-y-1 my-auto">
              <div className="w-3/4 h-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-sm" />
              <div className="w-1/2 h-1.5 bg-slate-700 rounded-sm" />
              <div className="grid grid-cols-2 gap-1 pt-1">
                <div className="h-6 rounded bg-slate-800/80 border border-purple-500/20 flex items-center justify-center text-[7px] text-purple-300 font-bold">Card A</div>
                <div className="h-6 rounded bg-slate-800/80 border border-purple-500/20 flex items-center justify-center text-[7px] text-purple-300 font-bold">Card B</div>
              </div>
            </div>
            <div className="h-2 w-12 bg-white/20 rounded-full mx-auto" />
          </div>
        ) : (
          // Desktop / Web UI Mockup
          <div className="w-44 h-28 rounded-xl bg-[#0f172a] border-2 border-indigo-400/40 p-2 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between text-[7px] text-slate-400 border-b border-white/10 pb-1">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[7.5px] font-mono text-indigo-300 truncate max-w-[90px]">dashboard.fig</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 my-auto">
              <div className="col-span-1 h-12 rounded bg-slate-800 border border-indigo-500/20 p-1 flex flex-col justify-between">
                <div className="w-full h-1.5 bg-indigo-500/50 rounded-xs" />
                <div className="w-2/3 h-1 bg-slate-700 rounded-xs" />
                <div className="w-1/2 h-1 bg-slate-700 rounded-xs" />
              </div>
              <div className="col-span-2 h-12 rounded bg-slate-800/90 border border-indigo-500/20 p-1 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="text-[6.5px] text-indigo-200 font-bold">Analytics & Flow</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400/30" />
                </div>
                <div className="w-full h-5 bg-gradient-to-r from-purple-500/20 via-indigo-500/30 to-emerald-500/20 rounded flex items-end px-1 pb-0.5 gap-1">
                  <div className="w-2 h-2 bg-indigo-400 rounded-xs" />
                  <div className="w-2 h-3.5 bg-purple-400 rounded-xs" />
                  <div className="w-2 h-4.5 bg-emerald-400 rounded-xs" />
                  <div className="w-2 h-3 bg-indigo-300 rounded-xs" />
                </div>
              </div>
            </div>
            <div className="flex justify-between text-[6.5px] text-slate-400">
              <span>Auto Layout 5.0</span>
              <span className="text-emerald-400">Tokens Ready</span>
            </div>
          </div>
        )}

        <div className="text-left space-y-1">
          <span className="text-[8.5px] uppercase font-mono tracking-wider text-purple-300 font-black block">
            {design.category}
          </span>
          <p className="text-[11px] font-bold text-white leading-tight max-w-[130px]">
            {design.subtitle}
          </p>
          <div className="inline-flex items-center gap-1 text-[8px] font-mono text-emerald-400 bg-emerald-950/70 px-1.5 py-0.5 rounded border border-emerald-800/50">
            <span>● Interactive Flow</span>
          </div>
        </div>
      </div>

      {/* Bottom Meta */}
      <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[9px] text-slate-400 font-mono relative z-10">
        <span className="text-purple-300 font-semibold">{design.role}</span>
        <span className="text-amber-300 font-bold">FIG. {pageNumber}</span>
      </div>
    </div>
  );
}

/**
 * DesignPage: Renders one Figma UI/UX project.
 */
export default function DesignPage({ design, pageNumber, totalDesigns = 2, isLeft = true, navControls }) {
  const [imageError, setImageError] = useState(false);

  if (!design) return null;

  return (
    <div
      className={`p-3.5 sm:p-5 lg:p-6 relative flex flex-col justify-between h-full w-full self-stretch ${
        isLeft ? 'border-b lg:border-b-0 lg:border-r border-stone-200' : ''
      }`}
      style={{
        backgroundColor: isLeft ? '#faf8f5' : '#fbfaf7',
        backgroundImage: `
          radial-gradient(circle at ${isLeft ? '10% 20%' : '90% 80%'}, ${
          isLeft ? 'rgba(230, 200, 255, 0.22)' : 'rgba(254, 240, 138, 0.22)'
        } 0%, transparent 40%),
          linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 18px 18px, 18px 18px'
      }}
    >
      {/* Decorative Washi Tape */}
      <div
        className={`absolute top-2.5 ${
          isLeft ? 'left-4 rotate-[-4deg]' : 'right-4 rotate-[4deg]'
        } w-20 h-4 sm:h-5 bg-purple-200/70 border border-purple-300/40 backdrop-blur-xs shadow-xs pointer-events-none z-20`}
      />

      {/* Main Content Area */}
      <div className="space-y-1.5 sm:space-y-2 flex-1 flex flex-col justify-start min-h-0">
        {/* Header stamp */}
        <div className="flex items-center justify-between relative z-10 flex-wrap gap-1 flex-shrink-0">
          <span className="font-mono text-[10.5px] font-black text-purple-900 tracking-wider uppercase px-2 py-0.5 rounded bg-purple-100 border border-purple-200 shadow-2xs">
            FIGMA WORK • {String(pageNumber).padStart(2, '0')} / {String(totalDesigns).padStart(2, '0')}
          </span>
          <span className="text-indigo-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200">
            {design.period}
          </span>
        </div>

        {/* Polaroid Mockup Frame */}
        <div className="relative mx-auto w-full aspect-[16/9.5] max-h-[190px] sm:max-h-[220px] lg:max-h-[250px] rounded-xl bg-white p-2 sm:p-2.5 shadow-md border border-stone-200 rotate-[-0.6deg] transition-transform hover:rotate-0 duration-300 flex flex-col flex-shrink">
          {/* Masking tape on top */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-amber-100/90 border border-amber-300/50 backdrop-blur-xs rotate-[1deg] shadow-xs pointer-events-none z-20" />

          <div className="w-full flex-1 rounded-lg overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center min-h-0 bg-slate-900">
            {!imageError && design.image ? (
              <img
                src={design.image}
                alt={design.title}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <DesignPlaceholderCard design={design} pageNumber={pageNumber} />
            )}
          </div>

          <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 font-mono font-medium flex-shrink-0">
            <span className="truncate max-w-[190px] sm:max-w-[230px] font-bold text-slate-700 flex items-center gap-1">
              <Layout className="w-3 h-3 text-purple-600 flex-shrink-0" />
              <span>{design.title.split(' - ')[0]}</span>
            </span>
            <span className="text-purple-600 font-bold">CASE #{pageNumber}</span>
          </div>
        </div>

        {/* Title, Subtitle & Description */}
        <div className="space-y-1 flex-shrink-0 mt-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-purple-100 text-purple-900 border border-purple-300/70">
              {design.category}
            </span>
            <span className="text-[10px] font-bold text-slate-500 font-mono">
              {design.role}
            </span>
          </div>

          <h3 className="text-sm sm:text-base lg:text-lg font-black text-slate-900 tracking-tight leading-snug line-clamp-1">
            {design.title}
          </h3>

          <p className="text-xs sm:text-[12.5px] text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {design.description}
          </p>

          {/* Key Deliverables Bullet Points */}
          {design.deliverables && (
            <div className="pt-1 hidden sm:grid grid-cols-2 gap-1 text-[10px] text-slate-700 font-medium">
              {design.deliverables.slice(0, 2).map((item, idx) => (
                <div key={idx} className="flex items-center gap-1 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section: Tags, Action Buttons & Navigation */}
      <div className="space-y-2 pt-2 border-t border-stone-200/80 mt-2 flex-shrink-0">
        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {design.tags?.slice(0, 4).map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-purple-900 border border-purple-200 shadow-2xs hover:bg-purple-100 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom Action Row */}
        <div className="flex items-center justify-between gap-2 pt-0.5 flex-wrap">
          <div className="flex items-center gap-1.5">
            <a
              href={design.figmaUrl || 'https://www.figma.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-xs hover:shadow-md hover:shadow-purple-500/25 transition-all hover:scale-102"
            >
              <Layout className="w-3.5 h-3.5" />
              <span>Open in Figma</span>
            </a>

            {design.prototypeUrl && (
              <a
                href={design.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all shadow-2xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Prototype</span>
              </a>
            )}
          </div>

          {/* Navigation Controls if Right Page */}
          {navControls && (
            <div className="flex items-center gap-1 bg-purple-100/80 border border-purple-200/90 px-2 py-1 rounded-xl shadow-2xs ml-auto">
              <button
                onClick={navControls.onPrev}
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold text-purple-900 hover:bg-purple-200/70 transition-colors"
                title="Previous Spread"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-purple-700" />
                <span className="hidden sm:inline">Close</span>
              </button>

              <div className="flex items-center gap-1 px-1">
                {Array.from({ length: navControls.totalSpreads }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => navControls.onSelectSpread(i)}
                    aria-label={`Spread ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      navControls.currentSpread === i
                        ? 'w-4 bg-purple-600'
                        : 'w-1.5 bg-purple-300 hover:bg-purple-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={navControls.onNext}
                disabled={navControls.currentSpread === navControls.totalSpreads - 1}
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${
                  navControls.currentSpread === navControls.totalSpreads - 1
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
