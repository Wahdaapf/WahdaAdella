import React, { useState } from 'react';
import { Award, Medal, Sparkles, Building2, Calendar, ChevronLeft, ChevronRight, CheckCircle2, Mail, Github } from 'lucide-react';
import ProjectImagePreview from './ProjectImagePreview';

/**
 * CertificatePlaceholderCard:
 * Beautiful fallback certificate graphic rendered with SVG & gradient styling.
 * Used whenever a custom certificate photo/image hasn't been uploaded yet.
 */
function CertificatePlaceholderCard({ milestone, pageNumber }) {
  const isGold = milestone.badge?.includes('GOLD') || milestone.badge?.includes('MAPRES') || milestone.badge?.includes('1ST') || milestone.badge?.includes('CHAMPION');

  return (
    <div className="w-full h-full relative overflow-hidden rounded-lg bg-gradient-to-br from-[#1e1b4b] via-[#0f172a] to-[#1e293b] p-3 sm:p-4 text-white flex flex-col justify-between border border-purple-500/30 shadow-inner select-none">
      {/* Decorative Guilloche / Border Pattern */}
      <div className="absolute inset-1.5 border border-dashed border-amber-300/30 rounded pointer-events-none" />
      <div className="absolute inset-2 border border-purple-400/20 rounded pointer-events-none" />
      
      {/* Top Banner */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isGold ? 'bg-amber-400/20 text-amber-300' : 'bg-purple-400/20 text-purple-300'} border border-white/10 shadow-xs`}>
            {isGold ? <Medal className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5 text-purple-300" />}
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-purple-200/90 font-bold">
            OFFICIAL CERTIFICATE
          </span>
        </div>
        <span className="text-[9.5px] font-mono font-bold text-amber-300/90 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/30">
          {milestone.year}
        </span>
      </div>

      {/* Center Award Title & Institution */}
      <div className="relative z-10 text-center my-auto py-1">
        <p className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">Awarded To Wahda Adella For</p>
        <h4 className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug mt-0.5 drop-shadow-xs line-clamp-2">
          {milestone.title}
        </h4>
        <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[9.5px] text-purple-200 backdrop-blur-xs border border-white/10">
          <Building2 className="w-2.5 h-2.5 text-purple-300" />
          <span className="truncate max-w-[200px]">{milestone.institution}</span>
        </div>
      </div>

      {/* Bottom Ribbon & Badge Stamp */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-white/10 text-[9px] text-slate-400 font-mono">
        <span className="truncate max-w-[170px] text-purple-300 font-semibold">{milestone.badge}</span>
        <span className="text-amber-300 font-bold">FIG. {pageNumber}</span>
      </div>
    </div>
  );
}

/**
 * MilestonePage: Renders an individual achievement/certificate on Left or Right page.
 */
export default function MilestonePage({ milestone, pageNumber, totalMilestones, isLeft = true, navControls }) {
  const [imageError, setImageError] = useState(false);

  if (!milestone) {
    // Finale closing note on the final right page (matching user request & screenshot)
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
        {/* Top Washi Tape */}
        <div className="absolute top-3 right-6 w-24 h-5 bg-amber-100/90 border border-amber-300/50 backdrop-blur-xs rotate-[3deg] shadow-xs pointer-events-none" />

        <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-900 font-mono text-[11px] font-black">
            <span>MILESTONES JOURNAL • FINALE</span>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>More Milestones Ahead!</span>
              <span>🏆</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Thank you for exploring my journey of achievements and certifications! I am constantly striving for excellence, eager to embrace new challenges, and dedicated to continuous growth in technology and innovation.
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
    );
  }

  return (
    <div
      className={`p-3.5 sm:p-5 lg:p-6 relative flex flex-col justify-between h-full w-full self-stretch ${
        isLeft ? 'border-b lg:border-b-0 lg:border-r border-stone-200' : ''
      }`}
      style={{
        backgroundColor: isLeft ? '#faf8f5' : '#fbfaf7',
        backgroundImage: `
          radial-gradient(circle at ${isLeft ? '10% 20%' : '90% 80%'}, ${
          isLeft ? 'rgba(217, 196, 240, 0.22)' : 'rgba(254, 240, 138, 0.22)'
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
        } w-20 h-4 sm:h-5 bg-amber-100/80 border border-amber-300/40 backdrop-blur-xs shadow-xs pointer-events-none z-20`}
      />

      {/* Main Content Area */}
      <div className="space-y-1.5 sm:space-y-2 flex-1 flex flex-col justify-start min-h-0">
        {/* Header stamp */}
        <div className="flex items-center justify-between relative z-10 flex-wrap gap-1 flex-shrink-0">
          <span className="font-mono text-[10.5px] font-black text-purple-900 tracking-wider uppercase px-2 py-0.5 rounded bg-purple-100 border border-purple-200 shadow-2xs">
            MILESTONE {String(pageNumber).padStart(2, '0')} / {String(totalMilestones).padStart(2, '0')}
          </span>
          <span className="text-amber-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
            {milestone.category} • {milestone.year}
          </span>
        </div>

        {/* Polaroid Certificate Frame */}
        <div className="relative mx-auto w-full aspect-[16/9.5] max-h-[190px] sm:max-h-[220px] lg:max-h-[250px] rounded-xl bg-white p-2 sm:p-2.5 shadow-md border border-stone-200 rotate-[-0.6deg] transition-transform hover:rotate-0 duration-300 flex flex-col flex-shrink">
          {/* Masking tape on top */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-purple-100/90 border border-purple-300/50 backdrop-blur-xs rotate-[1deg] shadow-xs pointer-events-none z-20" />

          <div className="w-full flex-1 rounded-lg overflow-hidden relative border border-stone-200/80 shadow-inner flex items-center justify-center min-h-0 bg-slate-900">
            {milestone.image ? (
              <ProjectImagePreview
                src={milestone.image}
                alt={milestone.title}
                figNumber={pageNumber}
                imgClassName="object-cover object-center"
              />
            ) : (
              <CertificatePlaceholderCard milestone={milestone} pageNumber={pageNumber} />
            )}
          </div>

          <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 font-mono font-medium flex-shrink-0">
            <span className="truncate max-w-[190px] sm:max-w-[230px] font-bold text-slate-700 flex items-center gap-1">
              <Award className="w-3 h-3 text-amber-500 flex-shrink-0" />
              <span>{milestone.institution}</span>
            </span>
            <span className="text-purple-600 font-bold">DOC. #{pageNumber}</span>
          </div>
        </div>

        {/* Title, Activity & Details */}
        <div className="space-y-1 flex-shrink-0 mt-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300/70">
              {milestone.badge}
            </span>
            <span className="text-[10px] font-bold text-slate-500 font-mono">
              {milestone.year}
            </span>
          </div>
          
          <h3 className="text-sm sm:text-base lg:text-lg font-black text-slate-900 tracking-tight leading-snug line-clamp-1">
            {milestone.title}
          </h3>

          <p className="text-xs sm:text-[13px] text-purple-900 font-bold line-clamp-1">
            {milestone.event}
          </p>

          <p className="text-xs sm:text-[12.5px] text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {milestone.description}
          </p>
        </div>
      </div>

      {/* Bottom Section: Institution Info & Navigation */}
      <div className="pt-2 border-t border-stone-200/80 mt-2 flex items-center justify-between gap-2 flex-wrap flex-shrink-0">
        <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span className="text-[11px] font-mono text-slate-600">{milestone.institution}</span>
        </div>

        {/* Navigation Controls in Bottom-Right Corner if Right Page */}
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
  );
}
