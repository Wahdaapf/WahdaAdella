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
      className="relative min-h-[100dvh] py-4 sm:py-6 lg:py-8 px-3 sm:px-6 lg:px-8 flex flex-col justify-center items-center overflow-hidden select-none"
      style={{
        background: 'linear-gradient(135deg, #e3f2ec 0%, #f4faf7 50%, #d8eee5 100%)',
      }}
    >
      {/* Soft ambient lighting overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#56c6a9]/15 rounded-full blur-[140px] pointer-events-none -z-0" />

      <div className="w-full max-w-4xl xl:max-w-5xl my-auto relative z-10 flex flex-col justify-center">
        {/* Main Split-Card Container matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] sm:rounded-[36px] bg-white shadow-[0_20px_50px_rgba(25,75,60,0.1)] overflow-hidden border border-[#cde2da] grid grid-cols-1 lg:grid-cols-2"
        >
          {/* ================================================================ */}
          {/* LEFT COLUMN: Clean White Area with Brand & QR Code Card         */}
          {/* ================================================================ */}
          <div className="p-5 sm:p-6 lg:p-7 flex flex-col justify-between items-center text-center bg-[#fdfefe] relative">
            
            {/* Top Brand Logo / Title */}
            <div className="w-full flex flex-col items-center space-y-2">
              <div className="inline-flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-sans">
                  Wahda<span className="text-[#56c6a9]">Adella</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-[#56c6a9] animate-pulse" />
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
              <div className="relative group p-2 rounded-xl bg-white border-2 border-dashed border-[#56c6a9]/70 shadow-inner flex items-center justify-center">
                <img
                  src="/images/qr.png"
                  alt="Scan to Email Wahda Adella"
                  className="w-40 h-40 sm:w-44 sm:h-44 object-contain rounded-lg transition-transform duration-300 group-hover:scale-102"
                />
                
                {/* Subtle corner scanner accents */}
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-[#56c6a9] rounded-tl-sm pointer-events-none" />
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-[#56c6a9] rounded-tr-sm pointer-events-none" />
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-[#56c6a9] rounded-bl-sm pointer-events-none" />
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-[#56c6a9] rounded-br-sm pointer-events-none" />
              </div>

              {/* Status pill & copy email action */}
              <div className="space-y-1.5 w-full text-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10.5px] font-mono font-bold text-emerald-800">
                  <QrCode className="w-3 h-3 text-emerald-600" />
                  <span>Scan to Compose Email</span>
                </div>

                <div className="pt-0.5 flex items-center justify-center gap-1.5 text-xs text-slate-600 font-mono">
                  <span className="truncate max-w-[200px]">{email}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
                    title={copied ? 'Copied!' : 'Copy email address'}
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Primary Mint-Teal Button matching the reference "Contact Me!" */}
            <div className="w-full max-w-xs">
              <a
                href={`mailto:${email}?subject=Hello%20Wahda!&body=Hi%20Wahda,%20I%20visited%20your%20portfolio...`}
                className="w-full py-3 px-6 rounded-xl bg-[#56c6a9] hover:bg-[#47b699] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg hover:shadow-teal-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me!</span>
              </a>
            </div>

          </div>

          {/* ================================================================ */}
          {/* RIGHT COLUMN: Mint-Teal Area with Envelope & Paper Airplane      */}
          {/* ================================================================ */}
          <div className="bg-[#56c6a9] relative min-h-[320px] sm:min-h-[380px] lg:min-h-full flex items-center justify-center p-6 sm:p-8 lg:p-10 overflow-hidden select-none">
            
            {/* Top-Left Star */}
            <div className="absolute top-10 left-8 text-white/90 text-xl font-bold pointer-events-none">
              ★
            </div>

            {/* Small Plus Mark above-left */}
            <div className="absolute top-16 left-28 text-slate-900/70 text-lg font-black pointer-events-none">
              +
            </div>

            {/* Tiny Star middle-left */}
            <div className="absolute top-1/3 left-16 text-white/70 text-sm font-bold pointer-events-none">
              ★
            </div>

            {/* Top-Right Star */}
            <div className="absolute top-12 right-10 text-white/90 text-2xl font-bold pointer-events-none">
              ★
            </div>

            {/* Plus Mark in Center */}
            <div className="absolute top-24 right-32 text-slate-900/70 text-xl font-black pointer-events-none">
              +
            </div>

            {/* Plus Mark lower-right */}
            <div className="absolute bottom-28 right-12 text-slate-900/70 text-xl font-black pointer-events-none">
              +
            </div>

            {/* Bottom-Right White Star */}
            <div className="absolute bottom-16 right-24 text-white/90 text-2xl font-bold pointer-events-none">
              ★
            </div>

            {/* Tiny Star near bottom */}
            <div className="absolute bottom-6 left-1/3 text-white/80 text-sm font-bold pointer-events-none">
              ★
            </div>

            {/* Bottom-Right Big Yellow Circle Dot matching reference */}
            <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-[#fed44a] shadow-md pointer-events-none" />

            {/* Bottom-Left Dotted Matrix Grid matching reference */}
            <div className="absolute bottom-8 left-8 pointer-events-none opacity-85">
              <svg width="96" height="54" viewBox="0 0 96 54" fill="none">
                {Array.from({ length: 6 }).map((_, row) =>
                  Array.from({ length: 12 }).map((_, col) => (
                    <circle
                      key={`${row}-${col}`}
                      cx={col * 8 + 4}
                      cy={row * 8 + 4}
                      r="1.8"
                      fill="#1e293b"
                    />
                  ))
                )}
              </svg>
            </div>

            {/* ================= MAIN ILLUSTRATION GROUP ================= */}
            <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
              
              {/* User Avatar Silhouette above envelope */}
              <div className="absolute top-10 left-6 sm:left-8 z-10 pointer-events-none">
                <svg width="28" height="34" viewBox="0 0 28 34" fill="none">
                  {/* Head */}
                  <circle cx="14" cy="9" r="7" fill="#fed44a" stroke="#1e293b" strokeWidth="2.5" />
                  {/* Body/Shoulders */}
                  <path
                    d="M 3 31 C 3 23, 7 19, 14 19 C 21 19, 25 23, 25 31 Z"
                    fill="#fed44a"
                    stroke="#1e293b"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Flying Pink Paper Airplane with Speed Lines */}
              <motion.div
                animate={{
                  y: [-3, 3, -3],
                  x: [-2, 2, -2],
                  rotate: [-1, 2, -1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 pointer-events-none"
              >
                <div className="relative">
                  {/* 3 Black Speed Lines trailing behind */}
                  <svg
                    className="absolute -bottom-4 -left-7"
                    width="40"
                    height="32"
                    viewBox="0 0 40 32"
                    fill="none"
                  >
                    <line x1="8" y1="26" x2="18" y2="16" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
                    <line x1="16" y1="30" x2="26" y2="20" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
                    <line x1="22" y1="24" x2="30" y2="16" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
                  </svg>

                  {/* Pink Paper Airplane SVG */}
                  <svg width="68" height="60" viewBox="0 0 68 60" fill="none">
                    {/* Main Wing (Light Magenta/Pink) */}
                    <polygon
                      points="62,6 8,24 38,38"
                      fill="#ee5286"
                      stroke="#1e293b"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    {/* Shadow Wing / Fold (Darker Magenta) */}
                    <polygon
                      points="62,6 38,38 48,52"
                      fill="#d2376e"
                      stroke="#1e293b"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    {/* Center crease line */}
                    <line
                      x1="62"
                      y1="6"
                      x2="38"
                      y2="38"
                      stroke="#1e293b"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* The Open Yellow Envelope with Letter */}
              <motion.div
                animate={{
                  y: [2, -2, 2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative mt-12 sm:mt-16 z-10"
              >
                <svg width="220" height="175" viewBox="0 0 220 175" fill="none">
                  
                  {/* Upper Open Flap (Triangular yellow flap open at top) */}
                  <polygon
                    points="20,70 110,12 200,70"
                    fill="#fed44a"
                    stroke="#1e293b"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />

                  {/* Inside Letter / White Paper slipping out */}
                  <rect
                    x="38"
                    y="42"
                    width="144"
                    height="90"
                    rx="4"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="3"
                  />
                  {/* Horizontal text lines on letter */}
                  <line x1="58" y1="64" x2="134" y2="64" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="58" y1="76" x2="162" y2="76" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="58" y1="88" x2="114" y2="88" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

                  {/* Envelope Body (Yellow main body) */}
                  <rect
                    x="20"
                    y="70"
                    width="180"
                    height="95"
                    rx="2"
                    fill="#fed44a"
                    stroke="#1e293b"
                    strokeWidth="3.5"
                  />

                  {/* Lower Flap Folds (Triangular envelope pocket lines) */}
                  <polyline
                    points="20,70 110,140 200,70"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="20"
                    y1="165"
                    x2="85"
                    y2="120"
                    stroke="#1e293b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="200"
                    y1="165"
                    x2="135"
                    y2="120"
                    stroke="#1e293b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
