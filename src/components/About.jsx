import React from 'react';
import IdBadge from './about/IdBadge';
import ScrapMemo from './about/ScrapMemo';
import CowMascot from './about/CowMascot';
import PixelTitle from './about/PixelTitle';
import StickyQr from './about/StickyQr';
import TechIcons from './about/TechIcons';

export default function About() {
  const experiences = [
    {
      period: "2025.12 - 2026.03",
      tag: "Bintang Mobil, Freelance Dev",
      desc: "Built a showroom management system with cash, DP, and credit transactions, an operational dashboard, import/export, and automated PDF reports."
    },
    {
      period: "2024.02 - 2025.01",
      tag: "Expinc, Full-Stack Developer",
      desc: "Developed web and mobile apps with React.js, Flutter, and NestJS. Deployed frontend on Vercel and backend via SSH and PM2, working in Scrum teams."
    },
    {
      period: "2023.01 - 2023.12",
      tag: "Full-Stack Developer Intern",
      desc: "Built a school website with Laravel and a ticketing site integrated with Tripay and Xendit payment gateways. Mentored vocational students in web basics."
    }
  ];

  const tags = [
    "Fullstack Dev",
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Laravel",
    "NestJS",
    "AdonisJS",
    "Flutter",
    "MySQL",
    "PostgreSQL",
    "Firebase",
    "REST API",
    "Git & GitHub",
    "Machine Learning"
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen lg:h-[100dvh] lg:max-h-[100dvh] py-3 sm:py-4 px-3 sm:px-6 lg:px-8 bg-[#259ae6] overflow-hidden select-none flex flex-col justify-center items-center"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 20%, rgba(255,255,255,0.2) 0%, transparent 60%),
          linear-gradient(to right, rgba(255, 255, 255, 0.2) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 36px 36px, 36px 36px'
      }}
    >
      {/* --- BLUEPRINT BACKGROUND DECORATIONS --- */}

      {/* Top Left Doodle Curved Arrow & Sparkle (SVG) pointing to the popped-out ID badge */}
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 lg:left-8 xl:left-14 pointer-events-none text-white/90 drop-shadow hidden lg:block z-10">
        <svg width="110" height="85" viewBox="0 0 120 90" fill="none">
          <path
            d="M 15 20 C 35 5, 75 15, 88 55"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 80 50 L 90 56 L 92 45"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 22 10 L 25 17 L 32 20 L 25 23 L 22 30 L 19 23 L 12 20 L 19 17 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Blueprint Annotations */}
      <div className="absolute top-2 left-4 text-white/40 font-mono text-[11px] hidden md:block">
        + REF: ABOUT_ME_BOARD_V2.0
      </div>
      <div className="absolute bottom-2 left-4 text-white/40 font-mono text-[11px] hidden md:block">
        [SCALE: 1:1] • 1920x1080 DP
      </div>

      {/* --- MAIN DESK BULLETIN BOARD CONTAINER (Overflow Visible for Pop-Out) --- */}
      <div className="relative w-full max-w-5xl xl:max-w-6xl mx-auto my-auto flex flex-col justify-center overflow-visible">

        {/* ================= WOODEN CLIPBOARD BACKING ================= */}
        <div
          className="relative w-full rounded-[2rem] sm:rounded-[2.6rem] p-2.5 sm:p-4 lg:p-5 shadow-[0_25px_60px_rgba(0,0,0,0.45)] border-[4px] sm:border-[6px] border-[#6d411f] overflow-visible"
          style={{
            background: `
              radial-gradient(circle at 50% 30%, #b87c4a 0%, #9e6435 60%, #875127 100%)
            `,
            boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.5), inset 0 2px 5px rgba(255,255,255,0.3), inset 0 -5px 10px rgba(0,0,0,0.4)'
          }}
        >
          {/* Subtle wood grain linear streaks overlay */}
          <div
            className="absolute inset-0 rounded-[1.8rem] sm:rounded-[2.3rem] opacity-25 pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 2px, transparent 2px, transparent 8px)'
            }}
          />

          {/* Top Right Cow Mascot Duo (Mother & Calf) - Positioned OUTSIDE the brown wooden clipboard */}
          <div className="absolute -top-1 sm:-top-4 lg:-top-5 xl:-top-20 -right-12 sm:-right-16 lg:-right-20 xl:-right-24 z-30 pointer-events-auto w-52 sm:w-60 md:w-68 lg:w-[310px] xl:w-[450px] hover:scale-105 transition-transform duration-300">
            <CowMascot />
          </div>

          {/* ================= TORN SPIRAL GRAPH PAPER (Overflow Visible) ================= */}
          <div className="relative w-full bg-[#fbfbfa] text-slate-800 rounded-t-xl shadow-2xl pt-5 sm:pt-6 pb-6 sm:pb-8 px-3 sm:px-5 lg:px-6 overflow-visible">

            {/* Fine Graph Paper Grid Background */}
            <div
              className="absolute inset-0 pointer-events-none opacity-45 rounded-t-xl overflow-hidden"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(148, 163, 184, 0.28) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(148, 163, 184, 0.28) 1px, transparent 1px)
                `,
                backgroundSize: '16px 16px'
              }}
            />

            {/* Top Notebook Punch Holes (Perforated Comb Rip) */}
            <div className="absolute top-1 left-0 right-0 flex justify-between px-3 sm:px-6 pointer-events-none">
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-0.5 h-1 bg-slate-300/80" />
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#875127] shadow-inner border border-stone-300" />
                </div>
              ))}
            </div>



            {/* ================= PAPER CONTENT GRID ================= */}
            <div className="relative z-10 pt-2 sm:pt-3 overflow-visible">

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start overflow-visible">

                {/* --- Left Column: ID Badge + Scrap Note popping out beyond the paper & wooden board --- */}
                <div className="lg:col-span-2 flex flex-col items-center lg:items-start relative overflow-visible">

                  {/* ID Badge Container - shifted up & left to hang over the wood border onto blue bg */}
                  <div className="relative -mt-7 sm:-mt-9 lg:-mt-2 -ml-5 sm:-ml-8 lg:-ml-15 xl:-ml-24 mb-2 sm:mb-3 z-30">
                    <IdBadge photoUrl="/images/about-id-photo.jpeg" />
                  </div>

                  {/* Scrap Memo Note - shifted left to stick out past the white paper border */}
                  <div className="relative -mt-7 sm:-mt-9 lg:-mt-1 -ml-3 sm:-ml-6 lg:-ml-20 xl:-ml-24 z-40">
                    <ScrapMemo />
                  </div>

                </div>

                {/* --- Right Section: Header + 2 Columns (lg:col-span-9) --- */}
                <div className="lg:col-span-10 flex flex-col justify-between">

                  {/* Title Row: "ABOUT ME" Pixel Title */}
                  <div className="mb-2 sm:mb-4 flex justify-center lg:justify-start">
                    <PixelTitle />
                  </div>

                  {/* 2-Columns for Experience & Bio/Skills (Experience shifted left, About Me widened) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">

                    {/* Column A: Experience (shifted left, width maintained) */}
                    <div className="lg:col-span-5 space-y-2.5 sm:space-y-3">
                      {/* Section Title */}
                      <div className="flex items-center gap-1.5 text-slate-900 font-extrabold text-base sm:text-lg tracking-wide border-b border-slate-300/80 pb-1">
                        <span className="text-slate-900">Experience</span>
                        <span className="text-sky-500 text-xs">▼</span>
                      </div>

                      {/* Experience Timeline Cards */}
                      <div className="space-y-2.5 sm:space-y-3">
                        {experiences.map((exp, idx) => (
                          <div key={idx} className="group relative">
                            {/* Period & Tag Badge */}
                            <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                              <span className="font-mono font-bold text-xs sm:text-[13px] text-slate-900 tracking-tight">
                                {exp.period}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded text-white text-[11px] sm:text-xs font-bold shadow-xs ${idx === 0
                                  ? 'bg-[#055a38]'
                                  : idx === 1
                                    ? 'bg-[#299ee6]'
                                    : 'bg-[#70a827]'
                                  }`}
                              >
                                {exp.tag}
                              </span>
                            </div>
                            {/* Description */}
                            <p className="text-xs sm:text-[12.5px] lg:text-[13px] text-slate-700 leading-normal font-normal">
                              {exp.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Column B: About Me & Skills (Wider column) */}
                    <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">

                      {/* Section 1: About Me */}
                      <div>
                        <div className="flex items-center gap-1.5 text-slate-900 font-extrabold text-base sm:text-lg tracking-wide border-b border-slate-300/80 pb-1 mb-2">
                          <span className="text-slate-900">About Me</span>
                          <span className="text-sky-500 text-xs">▼</span>
                        </div>

                        <div className="space-y-1.5 text-xs sm:text-[12.5px] lg:text-[13px] text-slate-700 leading-relaxed font-normal">
                          <p>• Passionate about fullstack development and creative problem-solving, combining solid engineering with a clean, user-friendly interface. I enjoy turning complex requirements into working web and mobile products.</p>
                          <p>• Structured, responsible, and result-driven, with good team communication and experience working in Scrum teams. Always curious and eager to keep learning new technologies.</p>
                          <p>• Strong foundation in computer science and software engineering, with 15+ projects delivered and multiple wins in tech and creative competitions, including a Gold Medal at Tech and Trade Competition 2025.</p>
                        </div>
                      </div>

                      {/* Section 2: Skills */}
                      <div>
                        <div className="flex items-center gap-1.5 text-slate-900 font-extrabold text-base sm:text-lg tracking-wide border-b border-slate-300/80 pb-1 mb-2">
                          <span className="text-slate-900">Skills</span>
                          <span className="text-sky-500 text-xs">▼</span>
                        </div>

                        {/* Glossy App Icons Row */}
                        <TechIcons />
                      </div>

                    </div>

                  </div>

                  {/* Bottom Row: Tags + QR Code Note */}
                  <div className="mt-3 sm:mt-4 pt-2 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 relative">
                    {/* Outlined Pill Tags */}
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap max-w-full sm:max-w-[60%] lg:max-w-[64%]">
                      {tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-0.5 rounded-full border border-sky-400 bg-sky-50/70 text-sky-700 font-medium text-xs sm:text-[12.5px] hover:bg-sky-500 hover:text-white transition-colors cursor-pointer shadow-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Right Sticky QR Note - fills empty area beside Skills without overlapping icons */}
                    <div className="self-end sm:self-auto -mt-6 sm:-mt-8 lg:-mt-9 sm:mr-1 lg:mr-2 z-30 relative translate-x-1 sm:translate-x-3">
                      <StickyQr />
                    </div>
                  </div>

                </div>

              </div>

            </div>

            {/* ================= REALISTIC TORN PAPER BOTTOM EDGE (SVG) ================= */}
            <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
              <svg
                viewBox="0 0 1200 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-5 sm:h-7 text-[#9e6435]"
                preserveAspectRatio="none"
              >
                {/* Drop shadow behind the ripped edge */}
                <path
                  d="M 0 0 
                     L 40 20 L 85 8 L 130 24 L 180 6 L 230 22 L 280 10 L 340 24 L 400 12 L 470 28 L 540 8 L 610 24 L 680 10 L 750 26 L 820 10 L 890 24 L 960 8 L 1030 24 L 1100 10 L 1160 22 L 1200 12 
                     L 1200 32 L 0 32 Z"
                  fill="#784720"
                  opacity="0.5"
                />
                {/* Main Wood-revealing rip */}
                <path
                  d="M 0 3 
                     L 35 18 L 75 6 L 120 20 L 170 4 L 220 18 L 270 8 L 330 22 L 390 10 L 460 25 L 530 6 L 600 20 L 670 8 L 740 22 L 810 8 L 880 22 L 950 8 L 1020 20 L 1090 8 L 1150 18 L 1200 10 
                     L 1200 32 L 0 32 Z"
                  fill="#9e6435"
                />
              </svg>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
