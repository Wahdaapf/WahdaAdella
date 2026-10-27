import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  // Phase 1: 'text' ("M o o o . . !"), Phase 2: 'cow' (Cute Cow Head), Phase 3: 'complete'
  const [stage, setStage] = useState('text');

  useEffect(() => {
    // Step 1: Show "M o o o . . !" text animation
    const textTimer = setTimeout(() => {
      setStage('cow');
    }, 1400);

    // Step 2: Show Cow Head animation then finish
    const cowTimer = setTimeout(() => {
      setStage('complete');
      if (onComplete) onComplete();
    }, 2800);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(cowTimer);
    };
  }, [onComplete]);

  // Letters of "M o o o . . !"
  const letters = ['M', 'o', 'o', 'o', '.', '.', '!'];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#edf3f0] select-none overflow-hidden"
    >
      {/* Soft background ambient glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-[#56c6a9]/20 blur-[120px] pointer-events-none" />
      <div className="absolute w-[350px] h-[350px] rounded-full bg-[#fed44a]/20 blur-[100px] pointer-events-none" />

      {/* Main Animated Stage Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[220px]">
        <AnimatePresence mode="wait">
          {stage === 'text' && (
            <motion.div
              key="text-stage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: 0.85,
                y: -15,
                transition: { duration: 0.25 },
              }}
              className="flex items-center gap-2 sm:gap-3"
            >
              {letters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    y: [0, -14, 0],
                    scale: [0.8, 1.15, 1],
                  }}
                  transition={{
                    delay: index * 0.12,
                    duration: 0.6,
                    times: [0, 0.5, 1],
                    ease: 'easeOut',
                  }}
                  className={`text-4xl sm:text-6xl font-black font-sans tracking-wider ${
                    char === '!'
                      ? 'text-[#ee5286]'
                      : char === '.'
                      ? 'text-[#56c6a9]'
                      : 'text-slate-800'
                  }`}
                  style={{
                    textShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          )}

          {stage === 'cow' && (
            <motion.div
              key="cow-stage"
              initial={{ scale: 0, rotate: -15, opacity: 0 }}
              animate={{
                scale: [0, 1.2, 1],
                rotate: [-15, 5, 0],
                opacity: 1,
              }}
              exit={{
                scale: 1.15,
                opacity: 0,
                transition: { duration: 0.3 },
              }}
              transition={{
                duration: 0.5,
                ease: [0.34, 1.56, 0.64, 1], // Spring bounce
              }}
              className="flex flex-col items-center justify-center relative"
            >
              {/* Cute Cow Mascot Head SVG */}
              <motion.div
                animate={{
                  y: [-3, 3, -3],
                  rotate: [-2, 2, -2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <svg
                  width="130"
                  height="130"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-[0_12px_24px_rgba(30,45,35,0.14)]"
                >
                  {/* Left Horn */}
                  <path
                    d="M 32,32 C 26,16 38,10 42,20 Z"
                    fill="#fed44a"
                    stroke="#1e293b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {/* Right Horn */}
                  <path
                    d="M 88,32 C 94,16 82,10 78,20 Z"
                    fill="#fed44a"
                    stroke="#1e293b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />

                  {/* Left Ear */}
                  <g>
                    <ellipse
                      cx="20"
                      cy="42"
                      rx="14"
                      ry="8"
                      transform="rotate(-25 20 42)"
                      fill="#ffffff"
                      stroke="#1e293b"
                      strokeWidth="3"
                    />
                    <ellipse
                      cx="20"
                      cy="42"
                      rx="8"
                      ry="4.5"
                      transform="rotate(-25 20 42)"
                      fill="#ffb4c6"
                    />
                  </g>

                  {/* Right Ear */}
                  <g>
                    <ellipse
                      cx="100"
                      cy="42"
                      rx="14"
                      ry="8"
                      transform="rotate(25 100 42)"
                      fill="#ffffff"
                      stroke="#1e293b"
                      strokeWidth="3"
                    />
                    <ellipse
                      cx="100"
                      cy="42"
                      rx="8"
                      ry="4.5"
                      transform="rotate(25 100 42)"
                      fill="#ffb4c6"
                    />
                  </g>

                  {/* Main Head Base */}
                  <rect
                    x="28"
                    y="24"
                    width="64"
                    height="60"
                    rx="28"
                    fill="#ffffff"
                    stroke="#1e293b"
                    strokeWidth="3.5"
                  />

                  {/* Cow Spot 1 (Top Left Ear/Forehead) */}
                  <path
                    d="M 32,26 C 42,26 48,32 46,44 C 40,48 30,42 29,36 Z"
                    fill="#1e293b"
                  />

                  {/* Cow Spot 2 (Right cheek) */}
                  <path
                    d="M 88,38 C 84,48 76,48 78,60 C 86,62 92,54 91,42 Z"
                    fill="#1e293b"
                  />

                  {/* Left Eye */}
                  <circle cx="44" cy="50" r="4.5" fill="#1e293b" />
                  <circle cx="42.5" cy="48.5" r="1.5" fill="#ffffff" />

                  {/* Right Eye */}
                  <circle cx="76" cy="50" r="4.5" fill="#1e293b" />
                  <circle cx="74.5" cy="48.5" r="1.5" fill="#ffffff" />

                  {/* Cute Rosy Blushing Cheeks */}
                  <ellipse cx="36" cy="62" rx="4.5" ry="2.8" fill="#ff8da1" opacity="0.75" />
                  <ellipse cx="84" cy="62" rx="4.5" ry="2.8" fill="#ff8da1" opacity="0.75" />

                  {/* Big Pink Snout / Muzzle */}
                  <rect
                    x="30"
                    y="60"
                    width="60"
                    height="38"
                    rx="19"
                    fill="#ffb4c6"
                    stroke="#1e293b"
                    strokeWidth="3"
                  />

                  {/* Left Nostril */}
                  <ellipse cx="48" cy="78" rx="3.5" ry="5" fill="#1e293b" />

                  {/* Right Nostril */}
                  <ellipse cx="72" cy="78" rx="3.5" ry="5" fill="#1e293b" />

                  {/* Smiling Mouth */}
                  <path
                    d="M 55,87 Q 60,91 65,87"
                    stroke="#1e293b"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Little Cow Bell on bottom */}
                  <g transform="translate(60, 102)">
                    <circle cx="0" cy="0" r="7" fill="#fed44a" stroke="#1e293b" strokeWidth="2.2" />
                    <line x1="-3" y1="2" x2="3" y2="2" stroke="#1e293b" strokeWidth="1.8" />
                    <circle cx="0" cy="3" r="1.5" fill="#1e293b" />
                  </g>
                </svg>
              </motion.div>

              {/* Cheerful Speech Badge "Moo!" */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3, type: 'spring' }}
                className="mt-3 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#56c6a9] animate-pulse" />
                <span className="text-xs font-black text-slate-800 tracking-wider font-mono">
                  MOO!
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick skip button on bottom right */}
      <button
        onClick={() => {
          if (onComplete) onComplete();
        }}
        className="absolute bottom-6 right-6 text-xs text-slate-400 hover:text-slate-700 transition-colors font-mono tracking-wider"
      >
        Skip →
      </button>
    </motion.div>
  );
}
