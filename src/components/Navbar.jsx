import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Sparkles, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // 3 Menu paling awal ditampilkan langsung
  const primaryLinks = [
    { name: 'Tentang', href: '#about' },
    { name: 'Keahlian', href: '#skills' },
    { name: 'Proyek', href: '#projects' },
  ];

  // Sisa menu dimasukkan ke dalam dropdown
  const dropdownLinks = [
    { name: 'Pengalaman', href: '#experience' },
    { name: 'Pendidikan', href: '#education' },
    { name: 'Sertifikat', href: '#certificates' },
    { name: 'Kontak', href: '#contact' },
  ];

  // Close dropdown when clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-2.5 sm:top-3 left-0 right-0 z-50 px-4 pointer-events-none">
      {/* 60% Width Floating Pill Container */}
      <div className="w-[94%] sm:w-[80%] md:w-[60%] max-w-2xl mx-auto rounded-full bg-white/90 backdrop-blur-md border border-[#c4d6cd] shadow-lg shadow-[#59786d]/10 px-4 sm:px-6 py-2.5 flex items-center justify-between pointer-events-auto transition-all">
        
        {/* Brand / Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group text-[#3d5a50] hover:text-[#253932] transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-[#718f86] text-white flex items-center justify-center text-xs font-bold shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-xs sm:text-sm tracking-wide">
            Wahda<span className="text-[#718f86]">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden sm:flex items-center gap-1.5 md:gap-3 text-xs font-semibold text-[#4e6c62]">
          {/* 3 Menu Paling Awal */}
          {primaryLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-2.5 py-1.5 rounded-full hover:bg-[#edf4f0] hover:text-[#283e36] transition-colors"
            >
              {link.name}
            </a>
          ))}

          {/* Dropdown Menu untuk Sisa Menu */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors ${
                dropdownOpen
                  ? 'bg-[#e2ede7] text-[#283e36]'
                  : 'hover:bg-[#edf4f0] hover:text-[#283e36]'
              }`}
            >
              <span>Lainnya</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Dropdown Popover */}
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-44 rounded-2xl bg-white/95 backdrop-blur-md border border-[#c4d6cd] shadow-xl p-1.5 space-y-0.5 text-xs font-medium"
                >
                  {dropdownLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-[#456359] hover:bg-[#edf4f0] hover:text-[#253b33] transition-colors"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Action Button: Hubungi */}
        <div className="hidden sm:block">
          <a
            href="#contact"
            className="px-3.5 py-1.5 rounded-full bg-[#718f86] hover:bg-[#5a766e] text-white text-xs font-bold tracking-wide shadow-sm hover:shadow transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Hubungi
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden p-1.5 rounded-full text-[#4a685e] hover:bg-[#edf4f0] transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            className="sm:hidden w-[94%] mx-auto mt-2 rounded-3xl bg-white/95 backdrop-blur-md border border-[#c4d6cd] shadow-2xl p-4 pointer-events-auto space-y-1.5"
          >
            {/* Primary links */}
            <div className="grid grid-cols-3 gap-1 pb-2 border-b border-[#e1ece6]">
              {primaryLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 rounded-xl text-xs font-semibold text-[#456359] hover:bg-[#edf4f0]"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Dropdown links */}
            <div className="pt-1 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#829e94] px-2 block">
                Menu Lainnya
              </span>
              <div className="grid grid-cols-2 gap-1">
                {dropdownLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-xl text-xs font-medium text-[#456359] hover:bg-[#edf4f0]"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile Contact Button */}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full block text-center py-2 rounded-xl bg-[#718f86] text-white text-xs font-bold"
              >
                Hubungi Saya
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
