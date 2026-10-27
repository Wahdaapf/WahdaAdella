import React from 'react';

/**
 * StickyQr: Square sticky note / polaroid with enlarged QR Code, translucent tape,
 * and cute hand-drawn doodle arrow with translated text ("Scan QR / Give an Offer! 💼").
 */
export default function StickyQr({ className = "" }) {
  return (
    <div className={`relative flex items-center select-none ${className}`}>

      {/* Hand-drawn doodle arrow and translated text to the right of the QR */}
      <div className="flex items-center gap-1.5 mr-4 pointer-events-none">

        {/* Translated Doodle Caption */}
        <div className="text-[11px] sm:text-xs font-black leading-tight text-slate-800">
          <p className="text-sky-600 font-extrabold tracking-wide uppercase">Scan QR</p>
          <p className="text-[#055a38] font-extrabold whitespace-nowrap">Give an Offer! 💼</p>
        </div>

        {/* Doodle Curved Arrow pointing Right towards QR */}
        <svg width="40" height="28" viewBox="0 0 45 30" fill="none" className="text-sky-600 drop-shadow-xs rotate-[-55deg]">
          <path
            d="M 5 8 C 15 5, 33 10, 39 20"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          {/* Arrowhead pointing to QR */}
          <path
            d="M 39 12 L 40 21 L 31 20"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Main Square Sticky Note / Polaroid - Enlarged */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-40 lg:h-40 bg-[#faf9f5] p-2 sm:p-2.5 rounded-xl shadow-xl border border-stone-200 rotate-[4deg] hover:rotate-[1deg] transition-transform duration-300 flex flex-col items-center justify-center flex-shrink-0 -mt-16">

        {/* Frosted Translucent Tape - Top-Left */}
        <div className="absolute -top-1 right-32 w-9 sm:w-14 h-4 sm:h-4.5 bg-stone-100/75 border border-stone-300/40 backdrop-blur-[2px] rotate-[-35deg] shadow-xs pointer-events-none" />

        {/* Frosted Translucent Tape - Bottom-Right */}
        <div className="absolute -bottom-2 left-28 w-9 sm:w-14 h-4 sm:h-4.5 bg-stone-100/75 border border-stone-300/40 backdrop-blur-[2px] rotate-[-30deg] shadow-xs pointer-events-none" />

        {/* Real QR Code Image - Crisp and Large */}
        <div className="w-full h-full bg-white p-1 rounded-lg border border-stone-200/80 shadow-inner flex items-center justify-center overflow-hidden">
          <img
            src="/images/qr.png"
            alt="Scan QR Code"
            className="w-full h-full object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
      </div>

    </div>
  );
}
