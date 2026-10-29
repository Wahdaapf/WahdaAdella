import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, QrCode, ArrowUpRight, Sparkles } from 'lucide-react';
import { profileData } from '../data/profile';

/**
 * Contact Component:
 * Faithfully re-creates the split-card design from the user's reference screenshot:
 * - Left Column: Clean white background with header, instruction, high-res QR code card (public/images/qr.png),
 *   copyable email, and mint-teal "Contact Me!" direct mailto action button.
 * - Right Column: Vibrant mint-teal background featuring the exact playful illustration:
 *   open yellow envelope with letter, flying pink paper airplane with speed lines,
 *   dotted matrix grid, white starbursts, plus marks, and yellow circle accent.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = profileData?.contact?.email || 'wahdaadella.ba@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative min-h-[100dvh] py-4 sm:py-6 lg:py-8 px-3 sm:px-6 lg:px-8 flex flex-col justify-center items-center overflow-hidden select-none bg-[#2ba2ef]"
    >
      {/* ================================================================ */}
      {/* OUTER SKY DECORATIONS: ROTATING SUN WITH RAYS, CLOUDS & BIRDS   */}
      {/* ================================================================ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft ambient lighting overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/15 rounded-full blur-[140px]" />

        {/* Rotating Sun with Radiating Lines on the Left */}
        <div className="absolute top-6 left-6 sm:top-10 sm:left-12 lg:top-12 lg:left-20 w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center">
          {/* Soft warm outer glow */}
          <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#fef08a]/35 blur-md" />

          {/* Rotating Sun Rays (Garis-garis matahari berputar) */}
          <motion.svg
            viewBox="0 0 140 140"
            className="w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = i * 30;
              const isLong = i % 2 === 0;
              return (
                <line
                  key={i}
                  x1="70"
                  y1={isLong ? '6' : '13'}
                  x2="70"
                  y2="26"
                  stroke="#fde047"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  transform={`rotate(${angle} 70 70)`}
                />
              );
            })}
          </motion.svg>

          {/* Center Sun Disc */}
          <div className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#fef08a] via-[#fde047] to-[#facc15] shadow-[0_0_25px_rgba(250,204,21,0.65)] border-2 border-white/60" />
        </div>

        {/* Floating Cloud 1 (Top Left-Center, above Left Card) */}
        <motion.svg
          viewBox="0 0 140 70"
          className="absolute top-5 left-[20%] sm:left-[22%] w-28 sm:w-36 h-auto text-white/90 drop-shadow-sm"
          animate={{ x: [0, 14, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            fill="currentColor"
            d="M 25 56 C 12 56, 8 42, 18 34 C 22 18, 46 15, 56 29 C 66 12, 96 15, 102 33 C 115 33, 120 46, 110 56 Z"
          />
        </motion.svg>

        {/* Floating Cloud 2 (Top Right, outside Card) */}
        <motion.svg
          viewBox="0 0 140 70"
          className="absolute top-14 right-[2%] sm:right-[4%] w-32 sm:w-40 h-auto text-white/90 drop-shadow-sm"
          animate={{ x: [0, -12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            fill="currentColor"
            d="M 25 56 C 12 56, 8 42, 18 34 C 22 18, 46 15, 56 29 C 66 12, 96 15, 102 33 C 115 33, 120 46, 110 56 Z"
          />
        </motion.svg>

        {/* Floating Cloud 3 (Mid-Left below Sun, outside Card) */}
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute top-[38%] left-2 sm:left-5 w-24 sm:w-32 h-auto text-white/85"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <path
            fill="currentColor"
            d="M 20 48 C 10 48, 7 37, 15 30 C 19 17, 38 15, 46 26 C 55 13, 78 15, 84 29 C 94 29, 98 39, 90 48 Z"
          />
        </motion.svg>

        {/* Floating Cloud 4 (Top Center, above Card) */}
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute top-3 left-[47%] w-24 sm:w-28 h-auto text-white/85"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <path
            fill="currentColor"
            d="M 20 48 C 10 48, 7 37, 15 30 C 19 17, 38 15, 46 26 C 55 13, 78 15, 84 29 C 94 29, 98 39, 90 48 Z"
          />
        </motion.svg>

        {/* Floating Cloud 5 (Far Left Lower-Middle, outside Card) */}
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute top-[64%] left-3 sm:left-8 w-20 sm:w-28 h-auto text-white/80 hidden sm:block"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <path
            fill="currentColor"
            d="M 20 48 C 10 48, 7 37, 15 30 C 19 17, 38 15, 46 26 C 55 13, 78 15, 84 29 C 94 29, 98 39, 90 48 Z"
          />
        </motion.svg>

        {/* Floating Cloud 6 (Far Right Middle, outside Card) */}
        <motion.svg
          viewBox="0 0 140 70"
          className="absolute top-[48%] right-1 sm:right-3 w-24 sm:w-32 h-auto text-white/80 hidden sm:block"
          animate={{ x: [0, -8, 0] }}
          transition={{ duration: 8.8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          <path
            fill="currentColor"
            d="M 25 56 C 12 56, 8 42, 18 34 C 22 18, 46 15, 56 29 C 66 12, 96 15, 102 33 C 115 33, 120 46, 110 56 Z"
          />
        </motion.svg>

        {/* Floating Cloud 7 (Bottom Left, below Card) */}
        <motion.svg
          viewBox="0 0 140 70"
          className="absolute bottom-6 left-6 sm:left-12 w-28 sm:w-36 h-auto text-white/85 hidden sm:block"
          animate={{ x: [0, 14, 0] }}
          transition={{ duration: 10.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        >
          <path
            fill="currentColor"
            d="M 25 56 C 12 56, 8 42, 18 34 C 22 18, 46 15, 56 29 C 66 12, 96 15, 102 33 C 115 33, 120 46, 110 56 Z"
          />
        </motion.svg>

        {/* Floating Cloud 8 (Bottom Center-Left, below Card) */}
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute bottom-3 left-[36%] w-24 sm:w-28 h-auto text-white/80 hidden sm:block"
          animate={{ x: [0, 12, 0] }}
          transition={{ duration: 9.2, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
        >
          <path
            fill="currentColor"
            d="M 20 48 C 10 48, 7 37, 15 30 C 19 17, 38 15, 46 26 C 55 13, 78 15, 84 29 C 94 29, 98 39, 90 48 Z"
          />
        </motion.svg>

        {/* Floating Cloud 9 (Bottom Right, below Card) */}
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute bottom-5 right-6 sm:right-12 w-24 sm:w-32 h-auto text-white/85 hidden sm:block"
          animate={{ x: [0, -12, 0] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <path
            fill="currentColor"
            d="M 20 48 C 10 48, 7 37, 15 30 C 19 17, 38 15, 46 26 C 55 13, 78 15, 84 29 C 94 29, 98 39, 90 48 Z"
          />
        </motion.svg>

        {/* Floating Cloud 10 (Behind Left Card Area) */}
        <motion.svg
          viewBox="0 0 140 70"
          className="absolute top-[22%] left-[25%] w-28 sm:w-36 h-auto text-white/90 drop-shadow-xs"
          animate={{ x: [0, 14, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        >
          <path
            fill="currentColor"
            d="M 25 56 C 12 56, 8 42, 18 34 C 22 18, 46 15, 56 29 C 66 12, 96 15, 102 33 C 115 33, 120 46, 110 56 Z"
          />
        </motion.svg>

        {/* Floating Cloud 11 (Behind Right Card Upper-Left Sky Area) */}
        <motion.svg
          viewBox="0 0 140 70"
          className="absolute top-[19%] right-[32%] sm:right-[35%] w-28 sm:w-36 h-auto text-white/95 drop-shadow-xs"
          animate={{ x: [0, 16, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <path
            fill="currentColor"
            d="M 25 56 C 12 56, 8 42, 18 34 C 22 18, 46 15, 56 29 C 66 12, 96 15, 102 33 C 115 33, 120 46, 110 56 Z"
          />
        </motion.svg>

        {/* Floating Cloud 12 (Behind Right Card Upper-Right Sky Area) */}
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute top-[28%] right-[16%] sm:right-[18%] w-24 sm:w-30 h-auto text-white/90 drop-shadow-xs"
          animate={{ x: [0, -14, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        >
          <path
            fill="currentColor"
            d="M 20 48 C 10 48, 7 37, 15 30 C 19 17, 38 15, 46 26 C 55 13, 78 15, 84 29 C 94 29, 98 39, 90 48 Z"
          />
        </motion.svg>

        {/* Floating Cloud 13 (Behind Right Card Mid-Left Sky Area) */}
        <motion.svg
          viewBox="0 0 120 60"
          className="absolute top-[36%] right-[40%] sm:right-[42%] w-20 sm:w-24 h-auto text-white/85"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        >
          <path
            fill="currentColor"
            d="M 20 48 C 10 48, 7 37, 15 30 C 19 17, 38 15, 46 26 C 55 13, 78 15, 84 29 C 94 29, 98 39, 90 48 Z"
          />
        </motion.svg>

        {/* Flying Birds Group 1 (Top Center-Left, above Card) */}
        <motion.svg
          viewBox="0 0 120 50"
          className="absolute top-10 left-[35%] w-20 sm:w-24 h-auto text-white/90"
          animate={{ y: [0, -5, 0], x: [0, 6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M 12 28 Q 20 18 28 28 Q 36 18 44 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M 55 16 Q 61 8 67 16 Q 73 8 79 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 86 30 Q 91 23 96 30 Q 101 23 106 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Flying Birds Group 2 (Behind Right Card Sky Area) */}
        <motion.svg
          viewBox="0 0 120 50"
          className="absolute top-[21%] right-[24%] sm:right-[26%] w-20 sm:w-24 h-auto text-white/95"
          animate={{ y: [0, -5, 0], x: [0, -6, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <path
            d="M 12 28 Q 20 18 28 28 Q 36 18 44 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M 55 16 Q 61 8 67 16 Q 73 8 79 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 86 30 Q 91 23 96 30 Q 101 23 106 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </motion.svg>
      </div>

      <div className="w-full max-w-5xl xl:max-w-6xl mx-auto my-auto relative z-10 flex flex-col justify-center">
        {/* Main Split-Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] sm:rounded-[36px] bg-transparent shadow-[0_20px_50px_rgba(2,100,160,0.22)] overflow-hidden border border-white/60 grid grid-cols-1 lg:grid-cols-2"
        >
          {/* ================================================================ */}
          {/* LEFT COLUMN: White with 25% Opacity (bg-white/25)                */}
          {/* ================================================================ */}
          <div className="p-5 sm:p-6 lg:p-7 flex flex-col justify-between items-center text-center bg-white/55 backdrop-blur-xs relative">

            {/* Top Brand Logo / Title */}
            <div className="w-full flex flex-col items-center space-y-2">
              <div className="inline-flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-sans">
                  Wahda<span className="text-[#055a38]">Adella</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-[#8ec63f] animate-pulse" />
              </div>

              <div className="space-y-1 max-w-sm">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug">
                  Please scan the QR code to contact me:
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed font-normal">
                  Point your smartphone camera or scanner at the QR code below to compose an email directly.
                </p>
              </div>
            </div>

            {/* Center Floating White Card with QR Code */}
            <div className="w-full max-w-xs my-4 p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-[0_10px_30px_rgba(20,40,30,0.06)] flex flex-col items-center space-y-3">

              {/* QR Image Container */}
              <div className="relative group p-2 rounded-xl bg-white border-2 border-dashed border-[#299ee6]/70 shadow-inner flex items-center justify-center">
                <img
                  src="/images/qr.png"
                  alt="Scan to Email Wahda Adella"
                  className="w-40 h-40 sm:w-44 sm:h-44 object-contain rounded-lg transition-transform duration-300 group-hover:scale-102"
                />

                {/* Subtle corner scanner accents in forest green */}
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-[#055a38] rounded-tl-sm pointer-events-none" />
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-[#055a38] rounded-tr-sm pointer-events-none" />
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-[#055a38] rounded-bl-sm pointer-events-none" />
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-[#055a38] rounded-br-sm pointer-events-none" />
              </div>

              {/* Status pill & copy email action */}
              <div className="space-y-1.5 w-full text-center">

                <div className="pt-0.5 flex items-center justify-center gap-1.5 text-xs text-slate-600 font-mono">
                  <span className="truncate max-w-[200px]">{email}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
                    title={copied ? 'Copied!' : 'Copy email address'}
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#055a38]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Primary Button in Dark Forest Green matching Greenfields */}
            <div className="w-full max-w-xs">
              <a
                href={`mailto:${email}?subject=Hello%20Wahda!&body=Hi%20Wahda,%20I%20visited%20your%20portfolio...`}
                className="w-full py-3 px-6 rounded-xl bg-[#055a38] hover:bg-[#03442a] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg hover:shadow-emerald-950/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me!</span>
              </a>
            </div>

          </div>

          {/* ================================================================ */}
          {/* RIGHT COLUMN: Dairy Cow Farm (5% White Opacity: bg-white/5)      */}
          {/* ================================================================ */}
          <div className="bg-white/5 relative min-h-[340px] sm:min-h-[400px] lg:min-h-full flex items-end justify-center overflow-hidden select-none">

            {/* Vector Dairy Farm Ground & Buildings (Transparent top) */}
            <svg
              viewBox="0 0 500 520"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a3dc5c" />
                  <stop offset="100%" stopColor="#7cb832" />
                </linearGradient>
                <linearGradient id="midHillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8ec63f" />
                  <stop offset="100%" stopColor="#5e9918" />
                </linearGradient>
                <linearGradient id="frontPastureGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7ab82d" />
                  <stop offset="100%" stopColor="#497d0f" />
                </linearGradient>
              </defs>

              {/* 1. DISTANT ROLLING HILL & WINDMILL */}
              <path d="M -20 285 Q 120 220 290 265 Q 410 295 520 245 L 520 400 L -20 400 Z" fill="url(#farHillGrad)" />

              {/* Distant Trees on Left Hill */}
              <g transform="translate(38, 212)">
                <rect x="11" y="28" width="4" height="14" fill="#78350f" />
                <circle cx="13" cy="20" r="13" fill="#4d7c0f" />
                <circle cx="7" cy="24" r="9" fill="#65a30d" />
                <circle cx="19" cy="24" r="9" fill="#3f6212" />
              </g>
              <g transform="translate(68, 218)">
                <rect x="8" y="22" width="3.5" height="12" fill="#78350f" />
                <circle cx="10" cy="15" r="10" fill="#65a30d" />
                <circle cx="15" cy="18" r="8" fill="#4d7c0f" />
              </g>

              {/* Farm Windmill on Right Hill */}
              <g transform="translate(415, 175)">
                {/* Tower legs */}
                <line x1="12" y1="90" x2="22" y2="22" stroke="#64748b" strokeWidth="2.5" />
                <line x1="36" y1="90" x2="26" y2="22" stroke="#64748b" strokeWidth="2.5" />
                <line x1="15" y1="70" x2="33" y2="70" stroke="#64748b" strokeWidth="1.8" />
                <line x1="18" y1="50" x2="30" y2="50" stroke="#64748b" strokeWidth="1.8" />
                <line x1="20" y1="34" x2="28" y2="34" stroke="#64748b" strokeWidth="1.8" />
                {/* Turbine Blades */}
                <g transform="translate(24, 22)">
                  <circle cx="0" cy="0" r="18" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2" />
                  <line x1="-18" y1="0" x2="18" y2="0" stroke="#e2e8f0" strokeWidth="2" />
                  <line x1="0" y1="-18" x2="0" y2="18" stroke="#e2e8f0" strokeWidth="2" />
                  <line x1="-13" y1="-13" x2="13" y2="13" stroke="#e2e8f0" strokeWidth="2" />
                  <line x1="13" y1="-13" x2="-13" y2="13" stroke="#e2e8f0" strokeWidth="2" />
                  <circle cx="0" cy="0" r="3.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.2" />
                </g>
              </g>

              {/* 5. GRAIN SILO & RED DAIRY BARN */}
              {/* Tall Grain Silo (Behind/Left of Barn) */}
              <g transform="translate(262, 148)">
                {/* Silo Dome Roof */}
                <path d="M 4 32 C 4 8, 44 8, 44 32 Z" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
                <path d="M 10 32 C 10 12, 34 12, 38 32 Z" fill="#cbd5e1" />
                {/* Silo Cylinder Body */}
                <rect x="4" y="32" width="40" height="115" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                <rect x="28" y="32" width="16" height="115" fill="#cbd5e1" />
                {/* Horizontal Silo Rings */}
                <line x1="4" y1="52" x2="44" y2="52" stroke="#64748b" strokeWidth="1.8" />
                <line x1="4" y1="74" x2="44" y2="74" stroke="#64748b" strokeWidth="1.8" />
                <line x1="4" y1="96" x2="44" y2="96" stroke="#64748b" strokeWidth="1.8" />
                <line x1="4" y1="118" x2="44" y2="118" stroke="#64748b" strokeWidth="1.8" />
              </g>

              {/* Classic Red Gambrel Dairy Barn */}
              <g transform="translate(292, 165)">
                {/* Barn Main Red Wall */}
                <polygon points="12,52 58,14 104,52 104,125 12,125" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.2" />
                {/* Barn Right Side Extension Shadow */}
                <polygon points="104,52 132,68 132,125 104,125" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2.2" />
                {/* Vertical Wood Planks Texture */}
                <line x1="30" y1="38" x2="30" y2="125" stroke="#b91c1c" strokeWidth="1.2" />
                <line x1="48" y1="24" x2="48" y2="125" stroke="#b91c1c" strokeWidth="1.2" />
                <line x1="68" y1="24" x2="68" y2="125" stroke="#b91c1c" strokeWidth="1.2" />
                <line x1="86" y1="38" x2="86" y2="125" stroke="#b91c1c" strokeWidth="1.2" />

                {/* Gambrel Roof Trim (Crisp White) */}
                <polyline
                  points="4,58 24,26 58,8 92,26 112,58"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="4,58 24,26 58,8 92,26 112,58"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Hayloft Upper Window */}
                <rect x="45" y="32" width="26" height="22" rx="2" fill="#451a03" stroke="#ffffff" strokeWidth="2.8" />
                <line x1="58" y1="32" x2="58" y2="54" stroke="#ffffff" strokeWidth="2" />
                <line x1="45" y1="43" x2="71" y2="43" stroke="#ffffff" strokeWidth="2" />

                {/* Double Barn Doors with White X-Bracing */}
                <rect x="32" y="68" width="52" height="57" fill="#991b1b" stroke="#ffffff" strokeWidth="3" />
                <line x1="58" y1="68" x2="58" y2="125" stroke="#ffffff" strokeWidth="2.5" />
                <line x1="32" y1="68" x2="58" y2="125" stroke="#ffffff" strokeWidth="2.2" />
                <line x1="58" y1="68" x2="32" y2="125" stroke="#ffffff" strokeWidth="2.2" />
                <line x1="58" y1="68" x2="84" y2="125" stroke="#ffffff" strokeWidth="2.2" />
                <line x1="84" y1="68" x2="58" y2="125" stroke="#ffffff" strokeWidth="2.2" />
              </g>

              {/* 6. MIDGROUND GREEN PASTURE HILL */}
              <path d="M -20 315 Q 150 265 340 295 Q 435 310 520 285 L 520 430 L -20 430 Z" fill="url(#midHillGrad)" />

              {/* White Wooden Ranch Fence along Midground */}
              <g id="white-ranch-fence">
                {/* Horizontal Fence Rails */}
                <rect x="-10" y="286" width="320" height="5.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                <rect x="-10" y="300" width="320" height="5.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                {/* Vertical Fence Posts */}
                {[18, 62, 106, 150, 194, 238, 282].map((xPos) => (
                  <rect
                    key={xPos}
                    x={xPos}
                    y="276"
                    width="7"
                    height="38"
                    rx="1.5"
                    fill="#ffffff"
                    stroke="#cbd5e1"
                    strokeWidth="1"
                  />
                ))}
              </g>

              {/* Golden Hay Bales near Barn */}
              <g transform="translate(415, 278)">
                <ellipse cx="18" cy="14" rx="18" ry="12" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
                <ellipse cx="12" cy="14" rx="6" ry="8" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
                <ellipse cx="42" cy="18" rx="16" ry="11" fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
                <ellipse cx="37" cy="18" rx="5" ry="7" fill="#fde047" stroke="#b45309" strokeWidth="1.2" />
              </g>

              {/* Stainless Milk Cans */}
              <g transform="translate(300, 276)">
                <rect x="0" y="8" width="14" height="20" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
                <path d="M 2 8 L 4 3 L 10 3 L 12 8 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
                <rect x="3" y="1" width="8" height="2.5" rx="1" fill="#64748b" />
                <rect x="17" y="11" width="12" height="17" rx="2" fill="#f1f5f9" stroke="#475569" strokeWidth="1.5" />
                <path d="M 19 11 L 20.5 6.5 L 25.5 6.5 L 27 11 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
              </g>

              {/* 7. FOREGROUND LUSH MEADOW HILL & DIRT PATH */}
              <path d="M -20 390 Q 190 345 375 375 Q 455 388 520 370 L 520 530 L -20 530 Z" fill="url(#frontPastureGrad)" />

              {/* Winding Warm Dirt Path from Barn */}
              <path
                d="M 350 295 C 335 335, 395 365, 370 420 C 350 465, 270 495, 250 525 L 355 525 C 375 490, 430 465, 425 415 C 420 365, 365 335, 372 295 Z"
                fill="#e7c590"
                opacity="0.7"
              />

              {/* Grass Tuft Details & Little White Daisies */}
              <g stroke="#3f6212" strokeWidth="2" strokeLinecap="round" fill="none">
                <path d="M 45 435 L 42 426 M 48 435 L 49 424 M 51 435 L 55 427" />
                <path d="M 195 362 L 192 354 M 198 362 L 199 352 M 201 362 L 205 355" />
                <path d="M 445 445 L 442 436 M 448 445 L 449 434 M 451 445 L 455 437" />
                <path d="M 135 482 L 132 474 M 138 482 L 139 472 M 141 482 L 145 475" />
              </g>

              {/* Meadow Daisies */}
              {[
                { x: 65, y: 455 },
                { x: 92, y: 470 },
                { x: 225, y: 465 },
                { x: 432, y: 412 },
                { x: 462, y: 468 },
                { x: 148, y: 382 },
              ].map((fl, i) => (
                <g key={i} transform={`translate(${fl.x}, ${fl.y})`}>
                  <circle cx="0" cy="-4" r="3" fill="#ffffff" />
                  <circle cx="4" cy="0" r="3" fill="#ffffff" />
                  <circle cx="0" cy="4" r="3" fill="#ffffff" />
                  <circle cx="-4" cy="0" r="3" fill="#ffffff" />
                  <circle cx="0" cy="0" r="2.5" fill="#facc15" />
                </g>
              ))}
            </svg>

            {/* 8. FOREGROUND ANIMATED HOLSTEIN DAIRY COWS IN THE PASTURE */}
            <div className="relative z-10 w-full h-full min-h-[340px] sm:min-h-[400px] flex items-end justify-between p-4 sm:p-6 pointer-events-none">

              {/* Distant Grazing Cow on Left Midground Hill */}
              <motion.img
                src="/images/cow-baby.svg"
                alt="Grazing Calf"
                animate={{ y: [0, -3, 0], rotate: [0, 1.5, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[52%] left-[12%] w-24 sm:w-28 h-auto object-contain drop-shadow-md -scale-x-100"
              />

              {/* Main Adult Dairy Cow in Foreground Pasture */}
              <motion.img
                src="/images/cow-full.svg"
                alt="Dairy Cow in Farm"
                animate={{ y: [0, -5, 0], rotate: [0, -1, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="relative ml-auto mr-2 sm:mr-6 mb-2 sm:mb-4 w-56 sm:w-64 lg:w-72 h-auto object-contain drop-shadow-[0_12px_20px_rgba(20,50,10,0.35)]"
              />

              {/* Farm Wooden Signboard on Bottom Left */}
              <div className="absolute bottom-4 left-5 sm:bottom-6 sm:left-7 flex flex-col items-center">
                <div className="px-3 py-1.5 rounded-lg bg-[#854d0e] border-2 border-[#fef08a] shadow-md text-center -rotate-3">
                  <span className="block font-mono text-[9px] sm:text-[10px] font-black tracking-widest text-[#fef08a] uppercase">
                    🐄 DAIRY FARM
                  </span>
                </div>
                <div className="w-2 h-6 bg-[#713f12] -mt-0.5 rounded-b" />
              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
