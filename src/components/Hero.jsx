import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowDown, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col justify-center items-center pt-14 pb-4 px-3 sm:px-6 bg-[#eef7fd] overflow-x-hidden select-none"
    >
      {/* Decorative Dotted Curves Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-0">
        {/* Upper dotted curve */}
        <svg
          className="absolute top-8 left-10 w-[420px] h-[240px] opacity-35 text-[#7ec6f8]"
          fill="none"
          viewBox="0 0 500 300"
        >
          <path
            d="M 20 220 C 120 100, 260 70, 480 130"
            stroke="currentColor"
            strokeWidth="16"
            strokeDasharray="2 26"
            strokeLinecap="round"
          />
        </svg>

        {/* Lower right dotted trail behind cards */}
        <svg
          className="absolute bottom-2 right-4 w-[360px] h-[320px] opacity-40 text-[#7ec6f8]"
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

        {/* Bottom circle cluster */}
        <div className="absolute -bottom-6 left-1/4 flex items-center gap-2 opacity-25">
          <div className="w-4 h-4 rounded-full bg-[#299ee6]" />
          <div className="w-6 h-6 rounded-full bg-[#8ec63f]" />
          <div className="w-8 h-8 rounded-full bg-[#299ee6]" />
          <div className="w-6 h-6 rounded-full bg-[#8ec63f]" />
          <div className="w-4 h-4 rounded-full bg-[#299ee6]" />
        </div>
      </div>

      {/* 
        MAIN OUTER WHITE CARD: 
        Reverted to max-w-5xl / max-w-6xl (bukan 90%)
        overflow-visible to allow avatar and chibi head to poke out from top!
      */}
      <div className="relative max-w-5xl lg:max-w-6xl w-full mx-auto rounded-[2.8rem] bg-white border-[2px] border-[#cce5f7] shadow-2xl p-3 sm:p-5 lg:p-6 mt-16 sm:mt-20 my-auto overflow-visible">

        {/* Main Content Layout: Sage Green Card on Left/Center + Outside Widgets on Right */}
        <div className="relative flex flex-col lg:flex-row items-stretch gap-4 sm:gap-6 overflow-visible">

          {/* 
            SAGE GREEN CARD:
            Starts from the LEFT and sits directly UNDER the circular profile avatar!
            Contains:
            - Circular Avatar overlapping the top-left of the green card & white card
            - INFP Box below the avatar on the left
            - "profile entries" and "HEY, IT'S WAHDA"
            - Large transparent Chibi with head protruding above the top of the card!
            - White bio speech bubble with lotus flower
            - Traits • creative • developer)
            - Availability badge and quick buttons
          */}
          {/* Wrapper for SAGE GREEN CARD with 3D Layered Under-Shadow */}
          <div className="relative w-full lg:w-[74%] xl:w-[75%] overflow-visible">
            {/* 3D Solid Layer Underneath (Extruded Shadow Shape) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-y-2 translate-x-3 sm:translate-y-2.5 sm:translate-x-4 rounded-[2.2rem] bg-[#bae6fd] border-[2px] border-[#7dd3fc] pointer-events-none -z-0"
            />


            {/* FRESH SKY BLUE CARD (Foreground) */}
            <div className="relative rounded-[2.2rem] bg-gradient-to-br from-[#2ea5ec] to-[#1c92df] text-white p-4 sm:p-6 lg:p-7 border-[2px] border-white/60 flex flex-col justify-between overflow-visible z-10 shadow-lg">

              {/* Main Content inside Green Card: Left Column (Avatar + Inside Box) + Right Column (Heading, Chibi, Kotak 4 Bio, Traits) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start overflow-visible">

                {/* 
                LEFT COLUMN INSIDE GREEN CARD:
                Avatar Circle protruding OUT of top & left, 
                while the FULL-STACK DEVELOPER box sits securely INSIDE the green card!
              */}
                <div className="lg:col-span-5 flex flex-col items-center lg:items-start relative z-20">

                  {/* Large Circular Profile Avatar with negative margin so it protrudes out top and left */}
                  <div className="relative group -mt-20 sm:-mt-24 lg:-mt-32 -ml-6 sm:-ml-14 md:-ml-24 lg:-ml-28 xl:-ml-36">
                    {/* Golden Doodles on Upper Left */}
                    <svg
                      className="absolute -top-6 -left-8 w-24 h-24 sm:w-28 sm:h-28 text-[#ebd475] pointer-events-none transform -rotate-12 z-20"
                      viewBox="0 0 100 100"
                      fill="none"
                    >
                      <path
                        d="M 20 80 Q 15 30 65 20 Q 85 15 75 40"
                        stroke="currentColor"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 30 75 Q 25 40 55 35"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Concentric Multi-Ring Structure - Outer forest green border (#055a38), slim middle white ring, slim inner meadow green ring */}
                    <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[26rem] xl:h-[26rem] rounded-full p-[3px] sm:p-1 bg-white border-[10px] sm:border-[12px] border-[#055a38] relative z-10">
                      <div className="w-full h-full rounded-full p-[3px] sm:p-1 bg-[#8ec63f] border border-white/40 overflow-hidden flex items-center justify-center">
                        <img
                          src="/images/profile-photo.jpg"
                          alt="Wahda Adella Profile"
                          className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Descending Dots SVG - attached right on the avatar border, peeking into the green card */}
                    <img
                      src="/images/avatar-dots.svg"
                      alt=""
                      aria-hidden="true"
                      className="absolute top-10 sm:top-14 lg:top-18 -right-24 sm:-right-28 lg:-right-32 w-32 sm:w-36 lg:w-44 h-auto pointer-events-none select-none z-0"
                    />

                    {/* 2 Bubble chat circles: 1 fairly large circle centered on profile border + 1 smaller circle joined below it */}
                    <div className="absolute top-[50%] sm:top-[81%] right-14 translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-white shadow-md z-20 hidden sm:block" />
                    <div className="absolute top-[62%] sm:top-[93%] -right-4 sm:-right-5 lg:-right-6 w-4.5 h-4.5 sm:w-6 sm:h-6 lg:w-5.5 lg:h-5.5 rounded-full bg-white shadow-md z-20 hidden sm:block" />
                  </div>

                  {/* Full-Stack Section: Directly on Green Card (No box), with bubbly Fredoka font & flower.svg flowers */}
                  <div className="mt-3 sm:mt-5 w-full max-w-[360px] relative px-1 sm:px-2">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 flex-nowrap">
                      <h3 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-[800] tracking-wide text-[#fcd34d] font-['Fredoka',sans-serif] select-none leading-none whitespace-nowrap">
                        Full-Stack
                      </h3>
                      <div className="flex items-center -space-x-2 select-none shrink-0">
                        <img
                          src="/images/white-daisy.svg?v=2"
                          alt="Daisy decoration"
                          className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 object-contain transform -rotate-12 filter drop-shadow-sm pointer-events-none hover:rotate-45 transition-transform"
                        />
                        <img
                          src="/images/white-daisy.svg?v=2"
                          alt="Daisy decoration"
                          className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 object-contain transform rotate-12 filter drop-shadow-sm pointer-events-none hover:-rotate-45 transition-transform"
                        />
                      </div>
                    </div>
                    <p className="text-sm sm:text-base lg:text-[1.05rem] text-white font-medium font-['Fredoka',sans-serif] leading-snug tracking-wide">
                      building things for the web,<br />one line of code at a time.
                    </p>
                  </div>

                </div>

                {/* 
                RIGHT COLUMN INSIDE GREEN CARD:
                - Heading on left: developer entries, HEY, IT'S, WAHDA ADELLA
                - Chibi Character: Positioned BESIDE text WAHDA, with head poking out above top outer white card,
                  and bottom resting so ONLY the feet touch the white speech bubble!
                - White Speech Bubble Bio ('kotak putih di dalam hijau')
                - Traits row & Action Buttons
              */}
                <div className="lg:col-span-7 flex flex-col justify-between overflow-visible relative min-h-[380px] lg:min-h-[420px]">

                  {/* Top Section: Heading + Chibi beside it */}
                  <div className="relative overflow-visible z-20 pt-1 sm:pt-2">
                    {/* Heading Text */}
                    <div className="z-10 relative max-w-[55%] sm:max-w-[48%]">
                      <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#bae6fd] italic block mb-3 sm:mb-4">
                        developer entries
                      </span>
                      <span className="text-sm sm:text-base font-bold tracking-widest text-[#e0f2fe] uppercase block mb-2 sm:mb-3">
                        HEY, IT'S
                      </span>
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white tracking-tight drop-shadow-sm leading-tight">
                        WAHDA<br />ADELLA
                      </h1>
                    </div>
                  </div>

                  {/* Bottom Section: Speech Bubble + Traits */}
                  <div className="space-y-3 z-20 relative mt-6 sm:mt-8">

                    {/* 
                    Kotak Putih yang di dalam hijau (Speech Bubble):
                    Chibi is positioned directly on top of this card so ONLY its feet touch the top edge!
                  */}
                    <div className="relative">
                      {/* 
                      CHIBI CHARACTER:
                      - Beside text 'WAHDA' (starts ~15px to right of heading)
                      - Head pokes out slightly above the outer white card (top ~110px, outer card is 140px)
                      - Bottom positioned so ONLY the feet (shoes) touch the top of this white card!
                    */}
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="absolute bottom-[calc(100%-13px)] sm:bottom-[calc(100%-18px)] lg:bottom-[calc(100%-22px)] xl:bottom-[calc(100%-24px)] left-[101px] sm:left-[118px] lg:left-[105px] xl:left-[132px] z-30 pointer-events-none select-none"
                      >
                        <img
                          src="/images/chibi-character.png"
                          alt="Wahda Chibi Character"
                          className="max-w-none w-[194px] h-[194px] sm:w-[256px] sm:h-[256px] lg:w-[316px] lg:h-[316px] xl:w-[353px] xl:h-[353px] object-contain filter drop-shadow-2xl pointer-events-auto hover:scale-105 transition-transform"
                        />
                      </motion.div>

                      {/* Cartoon Milk Bottle (replaces previous star) */}
                      <motion.div
                        animate={{ y: [0, -4, 0], rotate: [0, 2, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -top-10 sm:-top-8 left-2 sm:left-3.5 z-20 w-[46px] sm:w-[54px] lg:w-[60px] h-auto select-none pointer-events-none filter drop-shadow-md"
                      >
                        <img
                          src="/images/milk.svg?v=2"
                          alt="Milk Bottle"
                          className="w-full h-full object-contain"
                        />
                      </motion.div>

                      <div
                        className="text-[#064e3b] px-8 sm:px-10 py-7 sm:py-8 relative z-10 text-center"
                        style={{ backgroundImage: 'url(/images/bio-bubble.svg)', backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))' }}
                      >

                        <p className="text-xs sm:text-[13px] font-medium leading-relaxed font-sans max-w-full">
                          Hi! I'm <strong>Wahda Adella</strong>, a Fullstack Developer and 5th-semester Information Technology student passionate about building modern web applications, scalable backends, clean code, and intuitive user experiences.
                        </p>
                      </div>
                    </div>

                    {/* Traits Row & Quick Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 pt-1">
                      {/* Traits Row */}
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#055a38]/85 border border-white/20 text-xs font-semibold">
                        <span className="text-white">fullstack</span>
                        <span className="text-[#a3e635]">creative</span>
                        <span className="text-[#bae6fd]">developer</span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        <a
                          href="#projects"
                          className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-[#055a38] hover:bg-[#f0fdf4] shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1"
                        >
                          <span>View Projects</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href="#contact"
                          className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#055a38] text-white hover:bg-[#03442a] border border-white/30 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                          Contact Me
                        </a>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* 
            RIGHT SECTION: Outside the Green Card (on the White Card canvas)
            Contains:
            - Top: 'see full chart >' + seashell 🐚
            - Middle: 3 Technology Cards (Enlarged React js, Nest js, Firebase)
            - Bottom: Note card + Transparent Blue Star Mascot!
          */}
          <div className="w-full lg:w-[26%] xl:w-[25%] flex flex-col justify-between py-2 space-y-4">

            {/* Top Right: Click Me prompt with Curved Arrow & Star Sticker */}
            <div className="relative flex items-center justify-end gap-2.5 px-1 pb-1">
              {/* Curved Arrow pointing down towards the Social Media badges */}
              <div className="absolute -bottom-4 right-[132px] sm:right-[148px] pointer-events-none select-none z-20">
                <svg
                  width="48"
                  height="34"
                  viewBox="0 0 48 34"
                  fill="none"
                  className="text-[#2ca6ec] filter drop-shadow-sm"
                >
                  {/* Gentle curved dashed swoosh */}
                  <path
                    d="M 42 4 C 26 3, 10 11, 14 26"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="3.5 3"
                  />
                  {/* Arrowhead pointing down/left */}
                  <path
                    d="M 7 20 L 14 27 L 21 21"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Click Me Text */}
              <span className="font-['Fredoka',sans-serif] text-lg sm:text-xl md:text-2xl font-bold text-[#055a38] tracking-wide select-none">
                click me!
              </span>

              {/* Cowbell Sticker */}
              <motion.div
                whileHover={{ rotate: [-12, 16, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 cursor-pointer select-none filter drop-shadow"
              >
                <img
                  src="/images/cowbell.svg"
                  alt="Cowbell Sticker"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            {/* 
              THE 3 CARDS:
              Enlarged boxes!
              Kotak pertama menimpa / berada DI ATAS sisi kanan kotak hijau besar!
              Kotak kedua dan ketiga berada DI LUAR kotak hijau (pada kanvas putih)!
            */}
            {/* 
              3 BADGES:
              Enlarged interactive cards linked directly to:
              1. GitHub (Wahdaapf)
              2. LinkedIn (Wahda Adella)
              3. CV / Resume (Google Drive)
              Kotak pertama menimpa / berada DI ATAS sisi kanan kotak hijau besar!
              Kotak kedua dan ketiga berada DI LUAR kotak hijau (pada kanvas putih)!
            */}
            {/* 3 BADGES CONTAINER with white card bg & padding */}
            <div className="relative z-30 lg:-ml-12 xl:-ml-14 bg-white border-[2px] border-[#cce5f7] rounded-[1.8rem] p-2.5 sm:p-3 shadow-lg">
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">

                {/* Kotak 1: [ GitHub ] */}
                <a
                  href="https://github.com/Wahdaapf"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Visit Wahda's GitHub Profile"
                  className="group bg-[#fcfdfd] rounded-2xl p-2 sm:p-2.5 min-h-[84px] sm:min-h-[92px] text-center border-[3.5px] border-[#4a5568] shadow-sm hover:border-[#2d3748] flex flex-col items-center justify-center gap-1.5 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#edf2f7] border border-[#cbd5e0] flex items-center justify-center my-0.5 group-hover:scale-105 transition-transform">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 text-[#4a5568] group-hover:text-[#2d3748]" fill="currentColor">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-[13px] font-bold text-[#4a5568] font-sans group-hover:text-[#1a202c]">
                    GitHub
                  </span>
                </a>

                {/* Kotak 2: [ LinkedIn ] */}
                <a
                  href="https://www.linkedin.com/in/wahda-adella-putri-febriana-7a778b293/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Connect on LinkedIn"
                  className="group bg-[#fcfdfd] rounded-2xl p-2 sm:p-2.5 min-h-[84px] sm:min-h-[92px] text-center border-[3.5px] border-[#3882b6] shadow-sm hover:border-[#1d6fa5] flex flex-col items-center justify-center gap-1.5 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#ebf5fa] border border-[#b8ddf0] flex items-center justify-center my-0.5 group-hover:scale-105 transition-transform">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 text-[#2b72a4]" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-[13px] font-bold text-[#2b72a4] font-sans group-hover:text-[#18537a]">
                    LinkedIn
                  </span>
                </a>

                {/* Kotak 3: [ CV / Resume ] */}
                <a
                  href="https://drive.google.com/file/d/1-h0h21Fv6oIYl4eOVA-ZskrygPM0Hfbq/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Wahda's CV / Resume"
                  className="group bg-[#fcfdfd] rounded-2xl p-2 sm:p-2.5 min-h-[84px] sm:min-h-[92px] text-center border-[3.5px] border-[#8ec63f] shadow-sm hover:border-[#65a30d] flex flex-col items-center justify-center gap-1.5 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#f7fee7] border border-[#d9f99d] flex items-center justify-center my-0.5 group-hover:scale-105 transition-transform">
                    <FileText className="w-5 h-5 text-[#3f6e16]" />
                  </div>
                  <span className="text-xs sm:text-[13px] font-bold text-[#3f6e16] font-sans group-hover:text-[#1a2e05]">
                    Curriculum Vitae
                  </span>
                </a>

              </div>
            </div>

            {/* Bottom Right: Git Meme Card with Bunbun Mascot protruding out */}
            <div className="relative pt-2 lg:-ml-6 xl:-ml-8">
              {/* Note Card on White Canvas */}
              <div className="bg-white text-[#064e3b] rounded-[1.6rem] p-4 sm:p-5 pr-12 sm:pr-14 shadow-md border border-[#cce5f7] relative z-10">
                <div className="text-xs sm:text-[13.5px] font-bold text-[#055a38] mb-2.5 flex items-center gap-1.5">
                  🔥 The building is on fire!
                </div>
                <div className="text-[11px] sm:text-[12px] leading-relaxed text-[#14532d] font-medium space-y-1.5 sm:space-y-2">
                  <div>1. git add .</div>
                  <div>2. git commit -m &quot;final commit&quot;</div>
                  <div>3. git push origin main</div>
                  <div>4. git push --force 💀</div>
                  <div>5. Escape the building 🏃‍♂️💨</div>
                </div>
              </div>

              {/* Cow Mascot: On the RIGHT, vertically centered, protruding OUT of the large white card */}
              <div className="absolute top-1/2 -translate-y-1/2 -right-10 sm:-right-14 lg:-right-16 xl:-right-18 z-30 pointer-events-none">
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [0, 2, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36"
                >
                  <img
                    src="/images/Cow Face.gif"
                    alt="Cow Mascot"
                    className="w-full h-full object-contain filter drop-shadow-xl"
                  />
                </motion.div>
              </div>
            </div>

          </div>

        </div>

        {/* Speech-Bubble Notch on the Bottom Left of the Outer White Card */}
        <div className="absolute -bottom-3 left-16 w-6 h-6 bg-white border-b-2 border-r-2 border-[#cce5f7] transform rotate-45" />

      </div>

      {/* Scroll Down Indicator */}
      <div className="flex justify-center mt-3">
        <a
          href="#about"
          className="flex items-center gap-1 text-[11px] font-semibold text-[#0284c7] hover:text-[#0369a1] transition-colors"
        >
          <span>Explore Portfolio</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
