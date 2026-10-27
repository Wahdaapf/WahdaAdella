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
    }, 3200);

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
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#eef7fd] select-none overflow-hidden"
    >
      {/* Soft background ambient glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-[#299ee6]/20 blur-[120px] pointer-events-none" />
      <div className="absolute w-[350px] h-[350px] rounded-full bg-[#8ec63f]/25 blur-[100px] pointer-events-none" />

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
                    char === '!' || char === 'M'
                      ? 'text-[#055a38]'
                      : char === '.'
                      ? 'text-[#8ec63f]'
                      : 'text-[#299ee6]'
                  }`}
                  style={{
                    textShadow: '0 4px 12px rgba(41,158,230,0.15)',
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
                scale: [0, 1.15, 1],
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
              {/* Animated Cow Face GIF */}
              <motion.div
                animate={{
                  y: [-3, 3, -3],
                  rotate: [-2, 2, -2],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <img
                  src="/images/Cow%20Face.gif"
                  alt="Cow Face"
                  className="w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-[0_12px_24px_rgba(30,45,35,0.14)]"
                />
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
