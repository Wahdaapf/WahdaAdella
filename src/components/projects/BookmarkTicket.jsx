import React from 'react';

/**
 * BookmarkTicket: 100% SVG Vector reproduction of the Love and Deepspace ticket bookmark.
 * Built with an extended left tab tongue so it stays physically tucked inside the book pages
 * even when hovered and animated.
 */
export default function BookmarkTicket({
  category = 'PLAN: ENTERPRISE',
  titleLines = ['Nova Dashboard', 'Realtime Analytics', '& Enterprise Suite.'],
  highlightLineIndex = 2, // 0, 1, or 2 (which line gets the yellow pastel marker)
  iconType = 'cloche', // 'cloche' | 'hoodie' | 'house' | 'car'
  showChibi = false,
  isActive = false,
  disabled = false,
  id,
  onClick,
  className = '',
}) {
  const uniqueId = React.useId().replace(/:/g, '');

  // Render the specific white icon for the left purple tab (centered at x = 48, y = 42)
  const renderIcon = () => {
    switch (iconType) {
      case 'hoodie':
      case 'clothing':
      case 'storefront':
        return (
          <path
            d="M 40 28 L 44 25 C 46 26 50 26 52 25 L 56 28 L 54 33 L 52 32 L 52 45 L 44 45 L 44 32 L 42 33 Z"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'house':
      case 'home':
      case 'workflow':
        return (
          <g transform="translate(38, 30)">
            <path
              d="M 2 11 L 10 3 L 18 11 L 18 20 C 18 21 17 22 16 22 L 4 22 C 3 22 2 21 2 20 Z"
              fill="#ffffff"
            />
            <path
              d="M 0 12 L 10 2 L 20 12"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      case 'car':
      case 'outings':
      case 'community':
        return (
          <g transform="translate(37, 33)">
            <path
              d="M 2 11 L 5 4 C 6 2 7 2 9 2 L 15 2 C 17 2 18 3 19 5 L 21 11 L 22 11 C 23 11 23 12 23 13 L 23 15 C 23 16 22 16 21 16 L 20 16 C 20 18 18 19 16 19 C 14 19 14 18 14 16 L 9 16 C 9 18 8 19 6 19 C 4 19 4 18 4 16 L 2 16 C 1 16 0 15 0 14 L 0 12 C 0 11 1 11 2 11 Z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="16" r="2.2" fill="#ffffff" />
            <circle cx="16" cy="16" r="2.2" fill="#ffffff" />
          </g>
        );
      case 'cloche':
      case 'food':
      case 'enterprise':
      default:
        return (
          <g transform="translate(37, 31)">
            <path d="M 11 2 L 11 5" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="11" cy="2" r="1.5" fill="#ffffff" />
            <path d="M 2 16 L 20 16" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 2 16 C 2 8 8 5 11 5 C 14 5 20 8 20 16" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
    }
  };

  // Watermark faint background icon
  const renderWatermark = () => {
    switch (iconType) {
      case 'house':
      case 'home':
      case 'workflow':
        return (
          <g transform="translate(202, 8) scale(1.6)" opacity="0.09" stroke="#5f7e65" strokeWidth="2" fill="none">
            <path d="M 2 15 L 15 3 L 28 15 L 28 30 L 2 30 Z" />
            <polyline points="10 30 10 18 20 18 20 30" />
          </g>
        );
      case 'hoodie':
      case 'clothing':
      case 'storefront':
        return (
          <g transform="translate(202, 10) scale(1.5)" opacity="0.09" stroke="#7e5f80" strokeWidth="2" fill="none">
            <path d="M 8 3 L 14 1 L 20 3 L 26 8 L 22 13 L 20 11 L 20 28 L 8 28 L 8 11 L 6 13 L 2 8 Z" />
          </g>
        );
      case 'car':
      case 'outings':
      case 'community':
        return (
          <g transform="translate(197, 16) scale(1.4)" opacity="0.09" stroke="#5f6780" strokeWidth="2" fill="none">
            <path d="M 2 14 L 6 4 L 20 4 L 26 14 L 29 16 L 29 22 L 25 22 C 25 25 22 27 19 27 C 16 27 15 25 15 22 L 10 22 C 10 25 8 27 5 27 C 2 27 1 25 1 22 L 0 22 L 0 16 Z" />
          </g>
        );
      case 'cloche':
      case 'food':
      case 'enterprise':
      default:
        return (
          <g transform="translate(199, 10) scale(1.5)" opacity="0.09" stroke="#806b5f" strokeWidth="2" fill="none">
            <path d="M 2 24 L 26 24" />
            <path d="M 2 24 C 2 12 8 8 14 8 C 20 8 26 12 26 24" />
            <circle cx="14" cy="5" r="3" />
          </g>
        );
    }
  };

  return (
    <div
      id={id}
      onClick={disabled ? (e) => e?.stopPropagation() : onClick}
      className={`group/ticket relative select-none transition-all duration-350 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform ${
        disabled
          ? 'cursor-not-allowed opacity-80'
          : isActive 
            ? 'cursor-pointer translate-x-3.5 sm:translate-x-5 drop-shadow-[0_8px_20px_rgba(110,95,190,0.38)]' 
            : 'cursor-pointer hover:translate-x-3 sm:hover:translate-x-4 opacity-90 hover:opacity-100'
      } ${className}`}
      style={{
        width: '100%',
        maxWidth: '290px',
        aspectRatio: '290 / 84',
      }}
    >
      {/* Optional Die-cut Vinyl Chibi Mascot Sticker */}
      {showChibi && (
        <div
          className="absolute -top-11 sm:-top-13 right-7 sm:right-9 w-14 sm:w-16 h-16 sm:h-18 z-30 pointer-events-none select-none transition-transform duration-300 ease-out group-hover/ticket:scale-120 group-hover/ticket:-translate-y-2 group-hover/ticket:-rotate-8"
          style={{
            filter: 'drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 0 2.5px #ffffff) drop-shadow(0 4px 8px rgba(0,0,0,0.28))',
          }}
        >
          <img
            src="/images/chibi-character.png"
            alt="Wahda Chibi Mascot"
            className="w-full h-full object-contain -rotate-[4deg]"
          />
        </div>
      )}

      {/* Main 100% SVG Ticket with Realistic Paper Drop Shadow */}
      <svg
        viewBox="0 0 290 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-[0_4px_10px_rgba(40,30,70,0.18)] group-hover/ticket:drop-shadow-[0_8px_16px_rgba(40,30,70,0.26)] transition-[filter] duration-300"
      >
        <defs>
          {/* Halftone / Dot Grid Pattern for Purple Tab */}
          <pattern
            id={`dotPattern-${uniqueId}`}
            x="0"
            y="0"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="3" r="1.1" fill="#ffffff" fillOpacity="0.28" />
          </pattern>

          {/* Mask for True Punch Hole Cutout on Right Tab */}
          <mask id={`punchHoleMask-${uniqueId}`}>
            <rect x="0" y="0" width="290" height="84" fill="#ffffff" />
            {/* Dark Circle = 100% Transparent Cutout */}
            <circle cx="273" cy="42" r="5.2" fill="#000000" />
          </mask>

          {/* Shimmer Light Beam Gradient */}
          <linearGradient id={`shimmerBeam-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ================= 1. LEFT PURPLE BASE TAB (TUCKED DEEP INSIDE BOOK) ================= */}
        {/* Extended to x = 0 so the left 32px stays securely tucked behind the front cover! */}
        <g id="purple-base-tab">
          {/* Purple base background */}
          <path
            d="M 0 0 L 66 0 L 66 84 L 0 84 Z"
            fill="#7973b5"
            className="group-hover/ticket:fill-[#827cb8] transition-colors duration-300"
          />
          {/* Halftone dot pattern overlay */}
          <path
            d="M 0 0 L 66 0 L 66 84 L 0 84 Z"
            fill={`url(#dotPattern-${uniqueId})`}
          />
          {/* White outline icon with micro-bounce effect (centered at x = 48) */}
          <g
            className="transition-transform duration-300 ease-out group-hover/ticket:scale-120 group-hover/ticket:-rotate-6"
            style={{ transformOrigin: '48px 42px' }}
          >
            {renderIcon()}
          </g>
        </g>

        {/* ================= 2. CREAM TICKET BODY ================= */}
        {/* Masked group so the right hole punch cuts completely through */}
        <g mask={`url(#punchHoleMask-${uniqueId})`}>
          {/* Main Cream Ticket Paper Shape with ALL 3 Notches:
              1) Top Semicircular Notch at x = 126
              2) Bottom Semicircular Notch at x = 126
              3) Left Semicircular Notch at x = 64, y = 42 (revealing purple tab underneath!)
              4) Rounded Right Corners
          */}
          <path
            d="M 64 0
               L 118 0
               A 8 8 0 0 1 134 0
               L 272 0
               Q 290 0 290 18
               L 290 66
               Q 290 84 272 84
               L 134 84
               A 8 8 0 0 1 118 84
               L 64 84
               L 64 50
               A 8 8 0 0 0 64 34
               L 64 0
               Z"
            fill="#fffdf7"
            stroke="#dfd4bf"
            strokeWidth="1.2"
            className="group-hover/ticket:fill-[#fffffb] transition-colors duration-300"
          />

          {/* Right Peach/Apricot Tag End Cap */}
          <path
            d="M 260 0
               L 272 0
               Q 290 0 290 18
               L 290 66
               Q 290 84 272 84
               L 260 84
               Z"
            fill="#faeedb"
            stroke="#ded1bc"
            strokeWidth="1"
            className="group-hover/ticket:fill-[#fce4c8] transition-colors duration-300"
          />

          {/* Right Tag Separator Line */}
          <line
            x1="260"
            y1="1"
            x2="260"
            y2="83"
            stroke="#e4d7c3"
            strokeWidth="0.9"
            strokeDasharray="2 2"
          />

          {/* Vertical Perforation Line between Top and Bottom Notch */}
          <line
            x1="126"
            y1="8"
            x2="126"
            y2="76"
            stroke="#dfd4bf"
            strokeWidth="1"
            strokeDasharray="2.5 2.5"
          />

          {/* Background Watermark Icon */}
          {renderWatermark()}

          {/* Hole Punch Border Ring (Enhances punched depth) */}
          <circle
            cx="273"
            cy="42"
            r="6.2"
            fill="none"
            stroke="#cfbeaa"
            strokeWidth="1"
            opacity="0.8"
          />

          {/* ================= 3. CONTENT TYPOGRAPHY & ARTWORK ================= */}

          {/* Cute Smiling Sun Icon (Perks up and tilts on hover!) */}
          <g
            transform="translate(82, 11)"
            className="transition-transform duration-500 ease-out group-hover/ticket:rotate-15 group-hover/ticket:scale-115"
            style={{ transformOrigin: '88px 17px' }}
          >
            {/* Sun Face */}
            <circle cx="6" cy="6" r="4.2" stroke="#8f7a65" strokeWidth="1.4" fill="none" className="group-hover/ticket:stroke-[#a68664] transition-colors" />
            {/* Two Eyes */}
            <circle cx="4.6" cy="5.2" r="0.6" fill="#8f7a65" />
            <circle cx="7.4" cy="5.2" r="0.6" fill="#8f7a65" />
            {/* Smile Arc */}
            <path d="M 4.6 6.8 Q 6 8.2 7.4 6.8" stroke="#8f7a65" strokeWidth="0.8" fill="none" strokeLinecap="round" />
            {/* 8 Sun Rays */}
            <line x1="6" y1="0.4" x2="6" y2="1.4" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="6" y1="10.6" x2="6" y2="11.6" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="0.4" y1="6" x2="1.4" y2="6" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="10.6" y1="6" x2="11.6" y2="6" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="2" y1="2" x2="2.8" y2="2.8" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="9.2" y1="9.2" x2="10" y2="10" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="2" y1="10" x2="2.8" y2="9.2" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="9.2" y1="2.8" x2="10" y2="2" stroke="#8f7a65" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Category Header Label */}
          <text
            x="99"
            y="20"
            fontFamily="'Fredoka', 'Quicksand', 'Nunito', 'Segoe UI', sans-serif"
            fontSize="9"
            fontWeight="800"
            letterSpacing="0.8"
            fill="#8a7560"
            className="select-none group-hover/ticket:fill-[#6d5b49] transition-colors"
          >
            {category}
          </text>

          {/* Yellow Pastel Marker Highlighter Stroke (Expands & glows softly on hover!) */}
          {highlightLineIndex === 0 && (
            <rect
              x="94"
              y="27"
              width="122"
              height="9"
              rx="4.5"
              fill="#fef08a"
              fillOpacity="0.6"
              className="transition-all duration-400 group-hover/ticket:fill-opacity-90 group-hover/ticket:width-[138px]"
            />
          )}
          {highlightLineIndex === 1 && (
            <rect
              x="94"
              y="44"
              width="142"
              height="9"
              rx="4.5"
              fill="#fef08a"
              fillOpacity="0.6"
              className="transition-all duration-400 group-hover/ticket:fill-opacity-90 group-hover/ticket:width-[155px]"
            />
          )}
          {highlightLineIndex === 2 && (
            <rect
              x="94"
              y="60"
              width="135"
              height="9"
              rx="4.5"
              fill="#fef08a"
              fillOpacity="0.6"
              className="transition-all duration-400 group-hover/ticket:fill-opacity-90 group-hover/ticket:width-[148px]"
            />
          )}

          {/* Line 1 */}
          {titleLines[0] && (
            <text
              x="97"
              y="36"
              fontFamily="'Fredoka', 'Quicksand', 'Nunito', 'Segoe UI', sans-serif"
              fontSize="13"
              fontWeight="800"
              fill="#38304c"
              className="select-none group-hover/ticket:fill-[#58459e] transition-colors duration-300"
            >
              {titleLines[0]}
            </text>
          )}

          {/* Line 2 */}
          {titleLines[1] && (
            <text
              x="97"
              y="52"
              fontFamily="'Fredoka', 'Quicksand', 'Nunito', 'Segoe UI', sans-serif"
              fontSize="12.5"
              fontWeight="800"
              fill="#38304c"
              className="select-none group-hover/ticket:fill-[#58459e] transition-colors duration-300"
            >
              {titleLines[1]}
            </text>
          )}

          {/* Line 3 */}
          {titleLines[2] && (
            <text
              x="97"
              y="68"
              fontFamily="'Fredoka', 'Quicksand', 'Nunito', 'Segoe UI', sans-serif"
              fontSize="12.5"
              fontWeight="800"
              fill="#38304c"
              className="select-none group-hover/ticket:fill-[#58459e] transition-colors duration-300"
            >
              {titleLines[2]}
            </text>
          )}

          {/* Twinkling Magical Sparkle Stars (✦ ✧) that light up on hover! */}
          <g className="opacity-0 group-hover/ticket:opacity-100 transition-opacity duration-300 pointer-events-none">
            {/* Sparkle Star 1 */}
            <path
              d="M 252 14 Q 252 18 256 18 Q 252 18 252 22 Q 252 18 248 18 Q 252 18 252 14 Z"
              fill="#facc15"
              className="animate-pulse"
            />
            {/* Sparkle Star 2 */}
            <path
              d="M 246 25 Q 246 27.5 248.5 27.5 Q 246 27.5 246 30 Q 246 27.5 243.5 27.5 Q 246 27.5 246 25 Z"
              fill="#fde047"
            />
          </g>

          {/* Glossy Sheen Sweep Ray Across Paper */}
          <rect
            x="64"
            y="0"
            width="226"
            height="84"
            fill={`url(#shimmerBeam-${uniqueId})`}
            className="opacity-0 group-hover/ticket:opacity-100 transition-opacity duration-500 pointer-events-none"
          />
        </g>
      </svg>
    </div>
  );
}
