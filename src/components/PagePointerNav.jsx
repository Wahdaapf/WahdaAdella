import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  { id: 'home', label: 'Home', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'projects', label: 'Projects', number: '03' },
  { id: 'contact', label: 'Contact', number: '04' },
];

export default function PagePointerNav() {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredSection, setHoveredSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.4;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i].id);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollTo = (id) => {
    const sectionEl = document.getElementById(id);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Page Sections Navigation"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 select-none hidden sm:flex flex-col items-center"
    >
      {/* Floating Glassmorphic Capsule */}
      <div className="relative py-3 px-2 rounded-full bg-white/70 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_30px_rgba(20,40,30,0.08)] flex flex-col items-center gap-3">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          const isHovered = hoveredSection === section.id;

          return (
            <div
              key={section.id}
              className="relative flex items-center justify-center group"
              onMouseEnter={() => setHoveredSection(section.id)}
              onMouseLeave={() => setHoveredSection(null)}
            >
              {/* Tooltip Label (Floating on the left) */}
              <AnimatePresence>
                {(isHovered || (isActive && hoveredSection === null && false)) && (
                  <motion.div
                    initial={{ opacity: 0, x: 6, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 4, scale: 0.92 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-8 px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-sm text-white text-[11px] font-bold tracking-wide shadow-lg pointer-events-none whitespace-nowrap flex items-center gap-1.5"
                  >
                    <span className="text-[#8ec63f] font-mono text-[9px] font-bold">
                      {section.number}
                    </span>
                    <span>{section.label}</span>
                    {/* Little triangle arrow pointing right */}
                    <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[4px] border-l-slate-900/90" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* The Interactive Pointer Button */}
              <button
                onClick={() => scrollTo(section.id)}
                className="relative p-1.5 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299ee6]"
                aria-label={`Scroll to ${section.label} section`}
                aria-current={isActive ? 'true' : undefined}
              >
                {/* Pointer Visual Indicator */}
                {isActive ? (
                  <motion.div
                    layoutId="activePointerPill"
                    className="w-2.5 h-6 rounded-full bg-[#299ee6] shadow-[0_0_12px_rgba(41,158,230,0.75)] flex items-center justify-center"
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 30,
                    }}
                  >
                    {/* Inner glowing dot inside active pill */}
                    <div className="w-1.5 h-1.5 rounded-full bg-[#a3e635] shadow-xs" />
                  </motion.div>
                ) : (
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      isHovered
                        ? 'bg-slate-700 scale-125'
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
