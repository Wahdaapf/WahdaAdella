import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  // 3 Primary links displayed directly with pastel pill borders
  const primaryLinks = [
    {
      name: 'About',
      href: '#about',
      borderStyle: 'border-[1.8px] border-[#7da495] text-[#3b5e52] bg-[#f8faf8] hover:bg-[#eaf4ef] hover:border-[#679181]',
    },
    {
      name: 'Skills',
      href: '#skills',
      borderStyle: 'border-[1.8px] border-[#9bb6c8] text-[#3e6882] bg-[#f8fafc] hover:bg-[#ebf4fa] hover:border-[#80a4bb]',
    },
    {
      name: 'Projects',
      href: '#projects',
      borderStyle: 'border-[1.8px] border-[#deb98c] text-[#875d2b] bg-[#fefcf8] hover:bg-[#fbf3e6] hover:border-[#d1a673]',
    },
  ];

  // Secondary links inside dropdown
  const dropdownLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ];

  // Hover triggers with 200ms debounce for smooth cursor transition
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 200);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <header className="fixed top-5 sm:top-6 lg:top-7 left-0 right-0 z-50 pointer-events-none">
      {/* 
        Aligned to the RIGHT on desktop:
        Right margin exactly matches the avatar's left distance to the laptop edge!
      */}
      <div className="w-full max-w-5xl lg:max-w-6xl mx-auto flex justify-end overflow-visible px-4 sm:px-0">
        <div className="rounded-full bg-white/95 backdrop-blur-md border-[1.5px] border-[#c4d6cd] shadow-xl shadow-[#59786d]/15 px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-3 pointer-events-auto transition-all -mr-0 sm:-mr-8 md:-mr-14 lg:-mr-[76px] xl:-mr-[76px]">
          
          {/* Desktop Navigation Links - Individual Pill Borders matching reference image */}
          <nav className="hidden sm:flex items-center gap-2 sm:gap-2.5">
            {primaryLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:scale-[1.03] active:scale-[0.98] transition-all ${link.borderStyle}`}
              >
                {link.name}
              </a>
            ))}

            {/* Dropdown Menu "More" - Opens automatically on HOVER */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:scale-[1.03] active:scale-[0.98] transition-all border-[1.8px] border-[#a0acc7] text-[#495b80] bg-[#f9fafe] hover:bg-[#eef2fd] hover:border-[#8695b8] ${
                  dropdownOpen ? 'bg-[#eef2fd] border-[#8695b8] text-[#3a4b6f]' : ''
                }`}
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Popover on Hover */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 rounded-2xl bg-white/98 backdrop-blur-md border-[1.5px] border-[#c4d6cd] shadow-2xl p-2 space-y-1 text-xs sm:text-sm font-semibold z-50"
                  >
                    {dropdownLinks.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2 rounded-xl text-[#456359] hover:bg-[#edf4f0] hover:text-[#253b33] border border-transparent hover:border-[#c4d6cd] transition-all"
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Action Button: Contact */}
          <div className="hidden sm:block">
            <a
              href="#contact"
              className="px-4 sm:px-5 py-1.5 rounded-full bg-[#718f86] hover:bg-[#5a766e] text-white text-xs sm:text-sm font-bold tracking-wide shadow-md hover:shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98] border-[1.5px] border-[#5e7c72]"
            >
              Contact
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 rounded-full text-[#4a685e] hover:bg-[#edf4f0] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            className="sm:hidden w-full max-w-sm ml-auto mt-2.5 rounded-3xl bg-white/95 backdrop-blur-md border border-[#c4d6cd] shadow-2xl p-5 pointer-events-auto space-y-3"
          >
            <div className="grid grid-cols-3 gap-1.5 pb-2.5 border-b border-[#e1ece6]">
              {primaryLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-center py-2 rounded-xl text-xs font-bold ${link.borderStyle}`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-1 space-y-1">
              <span className="text-[11px] uppercase font-bold tracking-wider text-[#829e94] px-2 block">
                More Pages
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {dropdownLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[#456359] hover:bg-[#edf4f0]"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full block text-center py-2.5 rounded-xl bg-[#718f86] text-white text-xs sm:text-sm font-bold shadow"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
