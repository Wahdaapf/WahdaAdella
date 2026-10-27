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
    <div className="w-full h-full relative overflow-hidden rounded-lg bg-gradient-to-br from-[#0c4a6e] via-[#075985] to-[#055a38] p-3 sm:p-4 text-white flex flex-col justify-between border border-sky-400/40 shadow-inner select-none">
      {/* Decorative Guilloche / Border Pattern */}
      <div className="absolute inset-1.5 border border-dashed border-emerald-300/40 rounded pointer-events-none" />
      <div className="absolute inset-2 border border-sky-300/20 rounded pointer-events-none" />

      {/* Top Banner */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isGold ? 'bg-amber-400/20 text-amber-300' : 'bg-emerald-400/25 text-emerald-300'} border border-white/10 shadow-xs`}>
            {isGold ? <Medal className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5 text-emerald-300" />}
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-emerald-200/90 font-bold">
            OFFICIAL CERTIFICATE
          </span>
        </div>
        <span className="text-[9.5px] font-mono font-bold text-amber-300/90 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/30">
          {milestone.year}
        </span>
      </div>

      {/* Center Award Title & Institution */}
      <div className="relative z-10 text-center my-auto py-1">
        <p className="text-[9px] uppercase tracking-wider text-slate-300 font-mono">Awarded To Wahda Adella For</p>
        <h4 className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug mt-0.5 drop-shadow-xs line-clamp-2">
          {milestone.title}
        </h4>
        <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[9.5px] text-emerald-100 backdrop-blur-xs border border-white/10">
          <Building2 className="w-2.5 h-2.5 text-emerald-300" />
          <span className="truncate max-w-[200px]">{milestone.institution}</span>
        </div>
      </div>

      {/* Bottom Ribbon & Badge Stamp */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-white/10 text-[9px] text-slate-300 font-mono">
        <span className="truncate max-w-[170px] text-emerald-300 font-semibold">{milestone.badge}</span>
        <span className="text-amber-300 font-bold">FIG. {pageNumber}</span>
      </div>
    </div>
  );
}

/**
 * MilestonePage: Renders an individual achievement/certificate on Left or Right page.
 */
export default function MilestonePage({ milestone, pageNumber, totalMilestones, isLeft = true }) {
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
        {/* Subtle Spine Crease Shadow */}
        <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-black/5 to-transparent pointer-events-none z-10" />

        {/* Top Washi Tape */}
        <div className="absolute top-3 right-6 w-24 h-5 bg-amber-100/90 border-y border-dashed border-amber-300/60 backdrop-blur-xs rotate-[2deg] shadow-2xs pointer-events-none" />

        <div className="space-y-4 pt-3 flex-1 flex flex-col justify-center max-w-md mx-auto text-center">

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-2">
              <span>More Milestones Ahead!</span>
              <span>🏆</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Thank you for exploring my journey of achievements and certifications! I am constantly striving for excellence, eager to embrace new challenges, and dedicated to continuous growth in technology and innovation.
            </p>
          </div>
        </div>

        {/* Clean Editorial Footer */}
        <div className="pt-3 border-t border-stone-200/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>✦ END OF MILESTONES</span>
          <span className="font-bold tracking-widest">— {String(pageNumber).padStart(2, '0')} —</span>
        </div>
      </div>
    );
  }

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

      {/* Main Content Area */}
      <div className="space-y-3 flex-1 flex flex-col justify-start min-h-0">
        {/* Clean Editorial Header Bar */}
        <div className="flex items-center justify-between relative z-10 pb-2.5 border-b border-dashed border-stone-300 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-black text-purple-950 tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-purple-100/90 border border-purple-200/90 shadow-2xs">
              DOC. #{String(pageNumber).padStart(2, '0')} / {String(totalMilestones).padStart(2, '0')}
            </span>
            <span className="text-[11px] font-bold text-slate-700 tracking-tight">
              {milestone.category}
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold text-slate-600 bg-white/90 px-2.5 py-0.5 rounded-md border border-stone-200 shadow-2xs">
            {milestone.year}
          </span>
        </div>

        {/* Polaroid Certificate Frame with Authentic Washi Masking Tape */}
        <div className="relative mx-auto w-full aspect-[16/9.5] max-h-[200px] sm:max-h-[225px] rounded-xl bg-white p-2 sm:p-2.5 shadow-[0_8px_22px_rgba(30,20,60,0.08)] border border-stone-200/90 mt-5 mb-3 flex flex-col flex-shrink-0">
          {/* Authentic Masking tape with Sawtooth Torn Edges */}
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 sm:w-36 h-5.5 bg-purple-100/90 backdrop-blur-[1.5px] border-y border-purple-300/70 shadow-[0_2px_6px_rgba(147,51,234,0.18)] rotate-[-1.2deg] pointer-events-none z-20"
            style={{
              clipPath:
                'polygon(0% 0%, 100% 0%, 98.5% 15%, 100% 30%, 98.5% 45%, 100% 60%, 98.5% 75%, 100% 90%, 98.5% 100%, 0% 100%, 1.5% 90%, 0% 75%, 1.5% 60%, 0% 45%, 1.5% 30%, 0% 15%)',
              backgroundImage:
                'repeating-linear-gradient(135deg, rgba(147, 51, 234, 0.12) 0px, rgba(147, 51, 234, 0.12) 2px, transparent 2px, transparent 6px)'
            }}
          />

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

          <div className="pt-2 px-1 flex items-center justify-between text-[10.5px] text-slate-500 font-mono font-medium flex-shrink-0">
            <span className="truncate max-w-[200px] sm:max-w-[240px] font-bold text-slate-700 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              <span className="truncate">{milestone.institution}</span>
            </span>
            <span className="text-purple-700 font-mono font-black text-[10px] tracking-wider bg-purple-50 px-2 py-0.5 rounded border border-purple-200/60">
              DOC. #{String(pageNumber).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Title, Badge & Description */}
        <div className="space-y-1.5 flex-1 min-h-0 flex flex-col justify-start pt-1 px-1 sm:px-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-md text-[9.5px] font-black uppercase tracking-wider bg-amber-50 text-amber-900 border border-amber-300 shadow-2xs">
              {milestone.badge}
            </span>
            <span className="text-[11px] font-bold text-purple-900 line-clamp-1">
              {milestone.event}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-tight line-clamp-2">
            {milestone.title}
          </h3>

          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-3 sm:line-clamp-4 font-normal">
            {milestone.description}
          </p>
        </div>
      </div>

      {/* Bottom Section: Institution Info & Page Watermark */}
      <div className="pt-3 border-t border-stone-200/80 mt-auto flex items-center justify-between gap-2 flex-wrap flex-shrink-0">
        <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
          <span className="text-[11px] font-mono text-slate-700 truncate max-w-[240px]">{milestone.institution}</span>
        </div>

        <span className="text-xs font-mono text-slate-400 tracking-widest font-bold">
          — {String(pageNumber).padStart(2, '0')} —
        </span>
      </div>
    </div>
  );
}
