import React from 'react';

/**
 * IdBadge: Yellow lanyard badge with photo, top clip, and playful stars.
 * Enlarged for clear visibility and prominent pop-out appearance.
 */
export default function IdBadge({ className = "", photoUrl = "/images/about-id-photo.jpeg" }) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* --- Lanyard Top Strap & Clip Mechanism hanging high up --- */}
      <div className="absolute -top-14 sm:-top-16 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
        {/* Yellow fabric lanyard ribbon extending up past the wooden board */}
        <div className="w-7 sm:w-8 h-12 sm:h-16 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 rounded-t shadow-md border-x border-amber-600/60" />
        {/* Metal rivet / ring */}
        <div className="w-4 h-4 rounded-full bg-slate-300 border-2 border-slate-400 shadow flex items-center justify-center -mt-1 z-10">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
        </div>
        {/* Yellow / Chrome Clip Clasp */}
        <div className="w-6 sm:w-7 h-7 sm:h-8 bg-gradient-to-b from-yellow-400 to-amber-500 rounded-md border border-amber-600/80 shadow-lg flex items-center justify-center -mt-1">
          <div className="w-3 h-1.5 bg-amber-700/60 rounded-full" />
        </div>
      </div>

      {/* --- Main Yellow Badge Card with rich pop-out shadow --- */}
      <div className="relative w-48 sm:w-52 lg:w-56 xl:w-60 bg-gradient-to-br from-[#ffd53d] via-[#f7be16] to-[#e5a800] p-3 sm:p-3.5 rounded-2xl sm:rounded-[1.6rem] shadow-[0_22px_40px_-10px_rgba(0,0,0,0.55)] border-[3px] border-[#d89700] rotate-[-7deg] hover:rotate-[-2deg] transition-transform duration-300">

        {/* Top slot cutout hole */}
        <div className="w-11 sm:w-13 h-2.5 sm:h-3 mx-auto mb-2.5 bg-[#b37600] rounded-full border border-yellow-200/50 shadow-inner" />

        {/* Top-left Sparkle Star */}
        <div className="absolute top-3.5 left-3.5 text-white drop-shadow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
        </div>

        {/* Small secondary sparkle */}
        <div className="absolute top-8 left-2 text-white/80 drop-shadow">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
        </div>

        {/* Photo Frame Container with White Dashed Stitching */}
        <div className="relative rounded-xl p-1.5 border-2 border-dashed border-white/90 bg-amber-400/30">
          <div className="relative w-full aspect-[4/4.7] rounded-lg overflow-hidden bg-slate-900 border border-black/20 shadow-inner">
            <img
              src={photoUrl}
              alt="Developer Profile Avatar"
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
              }}
            />

            {/* Subtle gloss reflection overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none" />
          </div>
        </div>

        {/* Bottom subtle badge notch */}
        <div className="mt-2 text-center">
          <span className="text-[9px] sm:text-[10px] tracking-widest uppercase font-black text-amber-900/75 font-mono">
            ★ ID BADGE • VERIFIED ★
          </span>
        </div>
      </div>
    </div>
  );
}
