import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProjectsSection, setIsProjectsSection] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  // Detect whether user is currently viewing the Projects section
  useEffect(() => {
    const handleScrollCheck = () => {
      const section = document.getElementById('projects');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      // Active when projects section is covering the focal reading area of the screen
      const isInProjects = rect.top <= viewportHeight * 0.45 && rect.bottom >= viewportHeight * 0.35;
      setIsProjectsSection(isInProjects);
    };

    window.addEventListener('scroll', handleScrollCheck, { passive: true });
    window.addEventListener('resize', handleScrollCheck, { passive: true });
    handleScrollCheck();

    const checkHash = () => {
      if (window.location.hash === '#projects') {
        setIsProjectsSection(true);
      }
    };
    window.addEventListener('hashchange', checkHash);

    return () => {
      window.removeEventListener('scroll', handleScrollCheck);
      window.removeEventListener('resize', handleScrollCheck);
      window.removeEventListener('hashchange', checkHash);
    };
  }, []);

  // Primary navigation links displayed with Greenfields pastel pill borders
  const primaryLinks = [
    {
      name: 'Home',
      href: '#home',
      borderStyle: 'border-[1.8px] border-[#38bdf8] text-[#0284c7] bg-[#f0f9ff] hover:bg-[#e0f2fe] hover:border-[#0284c7]',
    },
    {
      name: 'About',
      href: '#about',
      borderStyle: 'border-[1.8px] border-[#8ec63f] text-[#3f6e16] bg-[#f7fee7] hover:bg-[#ecfccb] hover:border-[#65a30d]',
    },
    {
      name: 'Projects',
      href: '#projects',
      borderStyle: 'border-[1.8px] border-[#38bdf8] text-[#0284c7] bg-[#f0f9ff] hover:bg-[#e0f2fe] hover:border-[#0284c7]',
    },
    {
      name: 'Contact',
      href: '#contact',
      borderStyle: 'border-[1.8px] border-[#04442a] text-white bg-[#055a38] hover:bg-[#04442a] hover:border-[#022f1d] shadow-sm',
    },
  ];

  return (
    <header className="fixed top-5 sm:top-6 lg:top-7 left-0 right-0 z-50 pointer-events-none">
      {/* 
        Aligned to the LEFT when on Projects section, and RIGHT on other sections.
        No conflicting CSS transition on flex container so Framer Motion handles 100% of the movement smoothly.
      */}
      <div
        className={`w-full max-w-5xl lg:max-w-6xl mx-auto flex overflow-visible px-4 sm:px-0 ${
          isProjectsSection ? 'justify-start' : 'justify-end'
        }`}
      >
        <motion.div
          layout="position"
          transition={{
            type: 'spring',
            stiffness: 110,
            damping: 20,
            mass: 0.9,
          }}
          style={{ willChange: 'transform' }}
          className={`rounded-full bg-white/95 backdrop-blur-md border-[1.5px] border-[#bae6fd] shadow-xl shadow-[#0284c7]/10 px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-3 pointer-events-auto ${
            isProjectsSection
              ? '-ml-0 sm:-ml-8 md:-ml-14 lg:-ml-[76px] xl:-ml-[76px]'
              : '-mr-0 sm:-mr-8 md:-mr-14 lg:-mr-[76px] xl:-mr-[76px]'
          }`}
        >
          
          {/* Desktop Navigation Links - Individual Pill Borders */}
          <nav className="hidden sm:flex items-center gap-2 sm:gap-2.5">
            {primaryLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 sm:px-4.5 py-1.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-xs hover:scale-[1.03] active:scale-[0.98] transition-all ${link.borderStyle}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 rounded-full text-[#4a685e] hover:bg-[#edf4f0] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </motion.div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            className="sm:hidden w-full max-w-xs ml-auto mt-2.5 rounded-3xl bg-white/95 backdrop-blur-md border border-[#c4d6cd] shadow-2xl p-4 pointer-events-auto space-y-2 mr-4"
          >
            <div className="flex flex-col gap-2">
              {primaryLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-center py-2.5 rounded-xl text-xs font-bold ${link.borderStyle}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
