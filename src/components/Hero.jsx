import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowDown, Maximize2, Minimize2 } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Hero() {
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] h-[100dvh] max-h-[100dvh] flex flex-col justify-center items-center pt-14 pb-2 px-3 sm:px-6 bg-[#edf3f0] overflow-hidden select-none"
    >
      {/* Decorative Dotted Curves Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-0">
        {/* Upper dotted curve */}
        <svg
          className="absolute top-8 left-1/4 w-[450px] h-[240px] opacity-35 text-[#8aa99f]"
          fill="none"
          viewBox="0 0 500 300"
        >
          <path
            d="M 20 220 C 120 120, 280 80, 480 140"
            stroke="currentColor"
            strokeWidth="14"
            strokeDasharray="2 24"
            strokeLinecap="round"
          />
        </svg>

        {/* Lower right dotted trail */}
        <svg
          className="absolute bottom-4 right-6 w-[320px] h-[280px] opacity-40 text-[#8aa99f]"
          fill="none"
          viewBox="0 0 380 350"
        >
          <path
            d="M 30 50 C 180 60, 280 180, 320 320"
            stroke="currentColor"
            strokeWidth="18"
            strokeDasharray="2 32"
            strokeLinecap="round"
          />
          <path
            d="M 70 80 C 200 90, 290 200, 340 330"
            stroke="currentColor"
            strokeWidth="12"
            strokeDasharray="2 24"
            strokeLinecap="round"
          />
        </svg>

        {/* Bottom center decorative circle cluster */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2.5 opacity-25">
          <div className="w-4 h-4 rounded-full bg-[#729288]" />
          <div className="w-6 h-6 rounded-full bg-[#729288]" />
          <div className="w-8 h-8 rounded-full bg-[#729288]" />
          <div className="w-6 h-6 rounded-full bg-[#729288]" />
          <div className="w-4 h-4 rounded-full bg-[#729288]" />
        </div>
      </div>

      <div className="max-w-5xl lg:max-w-6xl w-full mx-auto relative z-10 flex flex-col justify-center my-auto">
        
        {/* Main Dashboard / Profile Card Container - Height Optimized to Fit 1 Screen in Both Non-F11 and F11 */}
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#718f86] text-white shadow-xl shadow-[#58736b]/25 p-4 sm:p-6 lg:p-7 border-[3px] border-[#ffffff]/40">
          
          {/* Top Row / Header Elements inside Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
            
            {/* LEFT COLUMN: Circular Avatar + Overlapping Doodles + INFP Box */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start relative -mt-10 sm:-mt-12 lg:-mt-14">
              
              {/* Circular Avatar Container with Multiple Rings */}
              <div className="relative group">
                
                {/* Yellow Hand-drawn Swirls / Halo Doodles (Left of Avatar) */}
                <svg
                  className="absolute -top-3 -left-5 w-16 h-16 sm:w-18 sm:h-18 text-[#edd277] pointer-events-none transform -rotate-12 z-20"
                  viewBox="0 0 100 100"
                  fill="none"
                >
                  <path
                    d="M 20 80 Q 15 30 65 20 Q 85 15 75 40"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 30 75 Q 25 40 55 35"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Outer Ring Structure */}
                <div className="w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 xl:w-44 xl:h-44 rounded-full p-1.5 bg-[#617e75] border-[3px] border-[#ffffff]/80 shadow-lg relative z-10">
                  <div className="w-full h-full rounded-full p-1.5 bg-[#8c5044] border border-white/50 overflow-hidden shadow-inner flex items-center justify-center">
                    <img
                      src="/images/aesthetic-portrait.jpg"
                      alt="Wahda Adella Profile Avatar"
                      className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Fluffy 3D Cloud Sticker Overlapping Right Side */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-1 -right-2 z-20 bg-white/95 rounded-full p-1 shadow-md border border-[#e2ece7]"
                >
                  <span className="text-2xl sm:text-3xl filter drop-shadow select-none">
                    ☁️
                  </span>
                </motion.div>

                {/* Small white circle dot sticker */}
                <div className="absolute top-1/2 -right-4 w-4 h-4 rounded-full bg-white shadow z-10 hidden sm:block" />
              </div>

              {/* Speech-Bubble Box: INFP / Role Card */}
              <div className="mt-2.5 sm:mt-3 w-full max-w-[260px] bg-[#5a766e] rounded-xl p-2.5 sm:p-3 border-2 border-[#4b645c] shadow relative">
                {/* Speech Bubble notch pointing up towards avatar */}
                <div className="absolute -top-1.5 left-8 w-3 h-3 bg-[#5a766e] border-t-2 border-l-2 border-[#4b645c] transform rotate-45" />

                <div className="flex items-center gap-1.5 mb-0.5">
                  <h3 className="text-base sm:text-lg font-black tracking-wide text-white font-sans">
                    INFP
                  </h3>
                  <span className="text-[#e2f1ec] text-xs select-none">✿ ❀</span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#d3e5df] font-medium leading-tight">
                  she tends to bring the logic &amp; aesthetic beauty into every line of code tho.
                </p>
              </div>

            </div>

            {/* MIDDLE & RIGHT COLUMNS */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-3 sm:space-y-4">
              
              {/* Top Greeting Header + Right Widgets */}
              <div className="flex items-center justify-between gap-3">
                
                {/* Title & Subtitle */}
                <div>
                  <span className="text-[11px] sm:text-xs font-medium tracking-wider text-[#b8d2c9] italic block">
                    profile entries
                  </span>
                  <div className="mt-0.5">
                    <span className="text-sm sm:text-lg font-bold tracking-widest text-[#d8eae4] uppercase block">
                      HEY, IT'S
                    </span>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-sm leading-tight">
                      WAHDA
                    </h1>
                  </div>
                </div>

                {/* Right Top Widget: See Full Chart & Seashell & F11 Button */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <button
                    onClick={toggleFullscreen}
                    className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#f7faf8] bg-[#5b7870] hover:bg-[#4d6a62] px-2.5 py-1 rounded-full border border-white/20 shadow-sm transition-colors"
                    title={isFullscreen ? "Keluar Layar Penuh (F11)" : "Layar Penuh (F11)"}
                  >
                    {isFullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                    <span>{isFullscreen ? "Kecilkan" : "F11"}</span>
                  </button>

                  <a
                    href="#skills"
                    className="group inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#f7faf8] hover:text-[#d3e9e1] transition-colors bg-[#5b7870] px-3 py-1 rounded-full border border-white/20 shadow-sm"
                  >
                    <span>see full chart</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </a>

                  {/* Cute Seashell Sticker */}
                  <span className="text-xl sm:text-2xl filter drop-shadow select-none">
                    🐚
                  </span>
                </div>

              </div>

              {/* Main Content Showcase Row (Cards, Character, Traits) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
                
                {/* Center 3D Chibi Mascot Character */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="md:col-span-5 flex justify-center order-1 md:order-2"
                >
                  <div className="relative group">
                    <div className="w-28 sm:w-32 lg:w-36 xl:w-40 h-32 sm:h-36 lg:h-40 xl:h-44 rounded-2xl overflow-hidden bg-white/95 p-1.5 shadow-xl border-[3px] border-white/80 flex items-center justify-center">
                      <img
                        src="/images/chibi-character.jpg"
                        alt="Chibi Character Avatar"
                        className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    {/* Subtle floating glow behind chibi */}
                    <div className="absolute -inset-1.5 bg-white/20 rounded-2xl blur-md -z-10" />
                  </div>
                </motion.div>

                {/* 3 Astrology / Skill Cards (sol en, asc en, luna en) */}
                <div className="md:col-span-7 flex flex-col gap-2 order-2 md:order-3">
                  <div className="grid grid-cols-3 gap-2">
                    
                    {/* Card 1: Pisces / Sol en */}
                    <div className="bg-white rounded-xl p-1.5 sm:p-2 text-center border-2 border-[#456157] shadow-sm flex flex-col items-center justify-between hover:-translate-y-0.5 transition-transform">
                      <span className="text-lg sm:text-xl text-[#2b443b] font-serif font-bold leading-none">
                        ♓
                      </span>
                      <span className="text-[10px] font-semibold text-[#5a766e] mt-0.5 font-sans">
                        sol en
                      </span>
                      <span className="text-[8px] sm:text-[9px] font-bold text-[#8ba89f] uppercase tracking-wider">
                        React.js
                      </span>
                    </div>

                    {/* Card 2: Aries / Asc en */}
                    <div className="bg-white rounded-xl p-1.5 sm:p-2 text-center border-2 border-[#456157] shadow-sm flex flex-col items-center justify-between hover:-translate-y-0.5 transition-transform">
                      <span className="text-lg sm:text-xl text-[#2b443b] font-serif font-bold leading-none">
                        ♈
                      </span>
                      <span className="text-[10px] font-semibold text-[#5a766e] mt-0.5 font-sans">
                        asc en
                      </span>
                      <span className="text-[8px] sm:text-[9px] font-bold text-[#8ba89f] uppercase tracking-wider">
                        Tailwind
                      </span>
                    </div>

                    {/* Card 3: Leo / Luna en */}
                    <div className="bg-white rounded-xl p-1.5 sm:p-2 text-center border-2 border-[#456157] shadow-sm flex flex-col items-center justify-between hover:-translate-y-0.5 transition-transform">
                      <span className="text-lg sm:text-xl text-[#2b443b] font-serif font-bold leading-none">
                        ♌
                      </span>
                      <span className="text-[10px] font-semibold text-[#5a766e] mt-0.5 font-sans">
                        luna en
                      </span>
                      <span className="text-[8px] sm:text-[9px] font-bold text-[#8ba89f] uppercase tracking-wider">
                        Vite &amp; UI
                      </span>
                    </div>

                  </div>

                  {/* Traits / Aesthetic Labels Row */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 px-2 py-1 rounded-lg bg-[#5d7c73]/60 border border-white/10 text-[10px] sm:text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-white tracking-wide">
                        bi(a)sexual
                      </span>
                      <span className="font-bold text-[#f59e0b] tracking-wide">
                        creative
                      </span>
                      <span className="font-bold text-[#fb7185] tracking-wide">
                        developer
                      </span>
                    </div>
                    <span className="text-[9px] text-[#cfe3dc] italic hidden sm:inline">
                      both aesthetically &amp; technically attractive
                    </span>
                  </div>

                </div>

              </div>

              {/* Bottom Row: Speech Bubble Bio + Right Note with Blue Star Mascot */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-end pt-1">
                
                {/* Left: White Speech Bubble Bio Card */}
                <div className="lg:col-span-7 relative">
                  
                  {/* Lotus Flower Sticker sitting on top-left of bubble */}
                  <div className="absolute -top-3.5 left-5 z-10 flex items-center gap-1 select-none">
                    <span className="text-xl filter drop-shadow">🪷</span>
                  </div>

                  {/* White Speech Bubble */}
                  <div className="bg-white text-[#385148] rounded-xl p-2.5 sm:p-3 pt-3.5 shadow-md border border-[#e1ece7] relative">
                    {/* Speech bubble tail pointer */}
                    <div className="absolute -bottom-2 left-6 w-3 h-3 bg-white border-b border-r border-[#e1ece7] transform rotate-45" />

                    <p className="text-[11px] sm:text-xs font-medium leading-relaxed font-sans">
                      Halo! Saya <strong>Wahda Adella</strong>, seorang Frontend Developer yang berfokus pada desain web modern, animasi interaktif, estetika visual, serta kode yang bersih dan scalable.
                    </p>
                  </div>
                </div>

                {/* Right: #actuallyautistic / #creative Note with Blue Star Mascot */}
                <div className="lg:col-span-5 relative mt-2 lg:mt-0">
                  
                  {/* Blue Star Mascot (Peeking from right corner) */}
                  <motion.div
                    animate={{ y: [0, -4, 0], rotate: [0, 2, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-7 -right-2 sm:-right-3 w-14 h-14 sm:w-16 sm:h-16 z-20 pointer-events-none"
                  >
                    <div className="w-full h-full rounded-xl overflow-hidden bg-white/95 p-0.5 border border-white shadow-md">
                      <img
                        src="/images/blue-star-mascot.jpg"
                        alt="Blue Star Mascot"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </motion.div>

                  {/* Note Card */}
                  <div className="bg-white/95 text-[#3b544b] rounded-xl p-2.5 pr-14 shadow-md border border-[#dee9e4]">
                    <div className="text-[10px] font-bold text-[#628479] mb-0.5">
                      #actuallyautistic #frontendcoder
                    </div>
                    <p className="text-[10px] leading-snug text-[#4f6d63] font-medium">
                      Este usuario es apasionado por el código y el diseño. Se agradece la comunicación clara y creatividad sin límites.
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Quick Action Navigation Bar on Bottom of Card */}
          <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/20 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span className="text-[11px] font-semibold text-[#d4eae1]">
                {profileData.contact.availability}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#projects"
                className="px-3 py-1 rounded-lg text-[11px] font-bold bg-white text-[#4f6f65] hover:bg-[#ebf3ef] shadow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1"
              >
                <span>Lihat Semua Proyek</span>
                <ChevronRight className="w-3 h-3" />
              </a>

              <a
                href="#contact"
                className="px-3 py-1 rounded-lg text-[11px] font-bold bg-[#58756c] text-white hover:bg-[#4a655d] border border-white/30 shadow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1"
              >
                <span>Hubungi Saya</span>
              </a>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-2 sm:mt-3">
          <a
            href="#about"
            className="flex items-center gap-1 text-[11px] font-semibold text-[#66867d] hover:text-[#425e55] transition-colors"
          >
            <span>Jelajahi Portofolio</span>
            <ArrowDown className="w-3 h-3 animate-bounce" />
          </a>
        </div>

      </div>
    </section>
  );
}
