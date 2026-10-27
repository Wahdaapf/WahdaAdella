import React from 'react';

/**
 * ScrapMemo: Ripped memo note paper overlapping the bottom of the ID card.
 * Enlarged for clear visibility and prominent pop-out appearance.
 */
export default function ScrapMemo({ className = "" }) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Container with realistic drop shadow */}
      <div className="relative w-52 sm:w-56 lg:w-60 xl:w-64 bg-[#ffffff] text-slate-800 shadow-xl border-l-2 border-t border-slate-200 rotate-[5deg] hover:rotate-0 transition-transform duration-300">

        {/* Perforated Top Edge (Notebook Comb Teeth) */}
        <div className="absolute -top-3 left-0 right-0 h-3 flex justify-between px-2 overflow-hidden pointer-events-none">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-2.5 h-2.5 bg-slate-300/80 rounded-full" />
              <div className="w-0.5 h-1.5 bg-slate-300" />
            </div>
          ))}
        </div>

        {/* Note Content Area */}
        <div className="pt-2.5 sm:pt-3 pb-5 sm:pb-6 px-3.5 sm:px-4">

          {/* Top Tag: Name & Age Badge */}
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded bg-gradient-to-r from-[#055a38] to-[#04442a] text-white text-xs sm:text-[13px] font-black tracking-wide shadow-xs">
              Wahda Adella / 20 y/o
            </span>
            <span className="text-[10px] text-[#299ee6] font-mono font-bold">#PROFILE</span>
          </div>

          {/* Form fields with ruled dotted lines */}
          <div className="space-y-1.5 text-xs sm:text-[12.5px]">
            {/* Campus / School */}
            <div className="flex items-baseline gap-2 border-b border-dashed border-slate-300 pb-0.5">
              <span className="text-slate-500 font-semibold w-14 flex-shrink-0">School:</span>
              <span className="text-slate-800 font-medium truncate">State Poly of Malang</span>
            </div>

            {/* Major */}
            <div className="flex items-baseline gap-2 border-b border-dashed border-slate-300 pb-0.5">
              <span className="text-slate-500 font-semibold w-14 flex-shrink-0">Major:</span>
              <span className="text-slate-800 font-medium truncate">Informatics Engineering</span>
            </div>

            {/* Phone */}
            <div className="flex items-baseline gap-2 border-b border-dashed border-slate-300 pb-0.5">
              <span className="text-slate-500 font-semibold w-14 flex-shrink-0">Phone:</span>
              <span className="text-slate-800 font-mono font-medium truncate">+62 815-1538-5477</span>
            </div>

            {/* Email */}
            <div className="flex items-baseline gap-2 border-b border-dashed border-slate-300 pb-0.5">
              <span className="text-slate-500 font-semibold w-14 flex-shrink-0">Email:</span>
              <span className="text-slate-800 font-mono text-[10.5px] sm:text-[11.5px] truncate">wahdaaadella.ba@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Jagged Ripped Bottom Edge (SVG) */}
        <svg
          viewBox="0 0 288 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -bottom-3.5 left-0 w-full h-4 sm:h-5 text-white pointer-events-none drop-shadow-[0_3px_2px_rgba(0,0,0,0.06)]"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 0 
               L 12 10 L 22 4 L 35 12 L 48 2 L 60 11 L 74 3 L 88 14 L 102 5 L 115 13 L 130 3 L 145 12 L 160 4 L 174 14 L 190 2 L 205 13 L 218 5 L 232 12 L 246 3 L 260 11 L 274 4 L 288 10 
               L 288 0 Z"
            fill="currentColor"
          />
        </svg>

        {/* Scotch Tape Deco on top right */}
        <div className="absolute -top-2 right-2.5 w-9 sm:w-10 h-3.5 sm:h-4 bg-amber-100/60 border border-amber-200/50 backdrop-blur-[1px] rotate-[-12deg] shadow-xs pointer-events-none" />
      </div>
    </div>
  );
}
