import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowDown } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-center items-center pt-14 pb-4 px-3 sm:px-6 bg-[#edf3f0] overflow-x-hidden select-none"
    >
      {/* Decorative Dotted Curves Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-0">
        {/* Upper dotted curve */}
        <svg
          className="absolute top-8 left-10 w-[420px] h-[240px] opacity-35 text-[#8aa99f]"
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
          className="absolute bottom-2 right-4 w-[360px] h-[320px] opacity-40 text-[#8aa99f]"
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
          <div className="w-4 h-4 rounded-full bg-[#729288]" />
          <div className="w-6 h-6 rounded-full bg-[#729288]" />
          <div className="w-8 h-8 rounded-full bg-[#729288]" />
          <div className="w-6 h-6 rounded-full bg-[#729288]" />
          <div className="w-4 h-4 rounded-full bg-[#729288]" />
        </div>
      </div>

      {/* 
        MAIN OUTER WHITE CARD: 
        Reverted to max-w-5xl / max-w-6xl (bukan 90%)
        overflow-visible to allow avatar and chibi head to poke out from top!
      */}
      <div className="relative max-w-5xl lg:max-w-6xl w-full mx-auto rounded-[2.8rem] bg-[#f8faf8] border-[2px] border-[#d8e5df] shadow-2xl p-3 sm:p-5 lg:p-6 mt-16 sm:mt-20 my-auto overflow-visible">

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
            - Traits row (bi(a)sexual • creative • developer)
            - Availability badge and quick buttons
          */}
          {/* 
            SAGE GREEN CARD:
            Lengthened to the right (w-full lg:w-[74%] xl:w-[75%])
          */}
          <div className="relative w-full lg:w-[74%] xl:w-[75%] rounded-[2.2rem] bg-[#718f86] text-white p-4 sm:p-6 lg:p-7 shadow-xl border-[2px] border-white/50 flex flex-col justify-between overflow-visible">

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

                  {/* Concentric Multi-Ring Structure - 1.5x Larger */}
                  <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[26rem] xl:h-[26rem] rounded-full p-2.5 sm:p-3 bg-[#617e75] border-[5px] border-[#ffffff] shadow-2xl relative z-10">
                    <div className="w-full h-full rounded-full p-2.5 bg-[#8c5044] border-2 border-white/60 overflow-hidden shadow-inner flex items-center justify-center">
                      <img
                        src="/images/profile-photo.jpg"
                        alt="Wahda Adella Profile"
                        className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* 3D Fluffy Cloud Sticker on bottom-right of avatar */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-2 -right-3 z-20 bg-white/95 rounded-full p-2 shadow-xl border border-[#e2ece7]"
                  >
                    <span className="text-4xl sm:text-5xl filter drop-shadow select-none">
                      ☁️
                    </span>
                  </motion.div>

                  {/* White circle dot */}
                  <div className="absolute top-1/2 -right-6 w-6 h-6 rounded-full bg-white shadow-md z-10 hidden sm:block" />
                </div>

                {/* Full-Stack Developer Box: Positioned SECURELY INSIDE the Green Card (No negative left margin!) */}
                <div className="mt-4 sm:mt-6 w-full max-w-[270px] bg-[#5a766e] rounded-2xl p-3 sm:p-3.5 border-2 border-[#4b645c] shadow-lg relative text-white ml-0 sm:ml-2">
                  <div className="absolute -top-2 left-10 w-4 h-4 bg-[#5a766e] border-t-2 border-l-2 border-[#4b645c] transform rotate-45" />

                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <h3 className="text-xs sm:text-sm font-black tracking-wide text-white font-sans uppercase">
                      Full-Stack Developer
                    </h3>
                    <span className="text-[#e2f1ec] text-xs select-none">✿ ❀</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-[#d3e5df] font-medium leading-snug">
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
                    <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#b8d2c9] italic block mb-3 sm:mb-4">
                      developer entries
                    </span>
                    <span className="text-sm sm:text-base font-bold tracking-widest text-[#d8eae4] uppercase block mb-2 sm:mb-3">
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

                    {/* Lotus Flower Sticker sitting on top-left of bubble */}
                    <div className="absolute -top-4 left-6 z-20 flex items-center gap-1 select-none">
                      <span className="text-2xl filter drop-shadow">🪷</span>
                    </div>

                    <div className="bg-white text-[#385148] rounded-2xl p-3.5 sm:p-4 pt-4 shadow-md border border-[#e1ece7] relative z-10">
                      {/* Speech bubble tail pointer */}
                      <div className="absolute -bottom-2.5 left-8 w-3.5 h-3.5 bg-white border-b border-r border-[#e1ece7] transform rotate-45" />

                      <p className="text-xs sm:text-[13px] font-medium leading-relaxed font-sans max-w-full">
                        Hi! I'm <strong>Wahda Adella</strong>, a Fullstack Developer and 5th-semester Information Technology student passionate about building modern web applications, scalable backends, clean code, and intuitive user experiences.
                      </p>
                    </div>
                  </div>

                  {/* Traits Row & Quick Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 pt-1">
                    {/* Traits Row */}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#5d7c73]/70 border border-white/10 text-xs font-semibold">
                      <span className="text-white">fullstack</span>
                      <span className="text-[#fcd34d]">creative</span>
                      <span className="text-[#fca5a5]">developer</span>
                      <span className="text-[10px] text-[#cfe3dc] italic font-normal hidden sm:inline ml-1">
                        (aesthetically &amp; technically proficient)
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      <a
                        href="#projects"
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-[#4f6f65] hover:bg-[#edf4f0] shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1"
                      >
                        <span>View Projects</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="#contact"
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#58756c] text-white hover:bg-[#4a655d] border border-white/30 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        Contact Me
                      </a>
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

            {/* Top Right: See Full Chart Link & Seashell Sticker */}
            <div className="flex items-center justify-between lg:justify-end gap-3 px-1">
              <a
                href="#skills"
                className="group inline-flex items-center gap-1 text-xs font-bold text-[#456359] hover:text-[#283e36] transition-colors"
              >
                <span>see full chart</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Scallop Seashell Sticker 🐚 */}
              <span className="text-2xl sm:text-3xl filter drop-shadow select-none">
                🐚
              </span>
            </div>

            {/* 
              THE 3 CARDS:
              Enlarged boxes!
              Kotak pertama menimpa / berada DI ATAS sisi kanan kotak hijau besar!
              Kotak kedua dan ketiga berada DI LUAR kotak hijau (pada kanvas putih)!
            */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 relative z-30 lg:-ml-12 xl:-ml-14">

              {/* Kotak 1: [ React js Logo ] - Menimpa batas kotak hijau */}
              <div className="bg-white rounded-2xl p-2.5 sm:p-3 min-h-[115px] sm:min-h-[130px] text-center border-[2.5px] border-[#2b443b] shadow-xl flex flex-col items-center justify-between hover:-translate-y-1 transition-transform relative z-30 ring-2 ring-white/80">
                <div className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center my-0.5">
                  <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-8 h-8 sm:w-10 sm:h-10 text-[#00d8ff]" fill="currentColor">
                    <circle cx="0" cy="0" r="2.05" fill="#00d8ff"/>
                    <g stroke="#00d8ff" strokeWidth="1" fill="none">
                      <ellipse rx="11" ry="4.2"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                    </g>
                  </svg>
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-[#234338] mt-1 font-sans">
                  React js
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#0284c7] uppercase tracking-wider">
                  Frontend
                </span>
              </div>

              {/* Kotak 2: [ Nest js Logo ] - Di luar kotak hijau */}
              <div className="bg-white rounded-2xl p-2.5 sm:p-3 min-h-[115px] sm:min-h-[130px] text-center border-[2.5px] border-[#823d32] shadow-lg flex flex-col items-center justify-between hover:-translate-y-1 transition-transform relative z-20">
                <div className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center my-0.5">
                  <svg viewBox="0 0 256 256" className="w-8 h-8 sm:w-10 sm:h-10" fill="none">
                    <path d="M106.12 250.78C53.71 247.37 9.17 210.02 1.34 158.46c-2.45-16.14-1.12-34.92 3.63-50.56 5.56-18.3 16.73-35.1 31.43-47.35l7.98-6.65-1.53 10.37c-3.1 20.93.99 42.12 11.5 59.43 3.51 5.79 9.68 13.06 14.73 17.34 6.78 5.75 16.89 11.45 25.1 14.16l5.06 1.67-4.13-3.23c-14.79-11.57-22.37-29.28-21.32-49.88.66-12.87 4.19-23.75 11.18-34.42 12.02-18.34 32.17-29.41 53.78-29.49 11.54-.04 22.84 3.01 32.4 8.76l5.96 3.58-5.32 1.05c-15.11 2.99-27.56 12.24-34.49 25.61-4.75 9.17-6.09 18.25-4.22 28.53 2.51 13.82 10.97 25.75 22.95 32.39 9.77 5.42 22.25 7.15 33.34 4.62 7.72-1.76 15.68-5.74 21.68-10.87l4.89-4.18-.75 6.42c-2.03 17.38-9.4 33.27-21.29 45.89-18.49 19.64-44.59 29.83-71.52 27.67z" fill="#E0234E"/>
                    <path d="M214.39 123.63c-3.79-12.8-12.4-24.16-23.36-30.82-7.85-4.77-17.5-7.46-26.65-7.42l-6.72.03 5.48-3.92c10.3-7.37 22.8-11.08 35.32-10.51 11.45.52 22.45 5.09 31.02 12.87l5.98 5.43-1.61 7.91c-2.43 11.96-9.15 22.8-18.66 30.13l-4.78 3.69 3.98-7.39z" fill="#E0234E"/>
                  </svg>
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-[#823d32] mt-1 font-sans">
                  Nest js
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#b91c1c] uppercase tracking-wider">
                  Backend
                </span>
              </div>

              {/* Kotak 3: [ Firebase Logo ] - Di luar kotak hijau */}
              <div className="bg-white rounded-2xl p-2.5 sm:p-3 min-h-[115px] sm:min-h-[130px] text-center border-[2.5px] border-[#1e4638] shadow-lg flex flex-col items-center justify-between hover:-translate-y-1 transition-transform relative z-20">
                <div className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center my-0.5">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-10 sm:h-10" fill="none">
                    <path d="M3.89 15.67L6.5 1.7a.84.84 0 0 1 1.48-.36l3.78 7.07-7.87 7.26z" fill="#FFA000" />
                    <path d="M13.88 9.27L10.9 3.7a.84.84 0 0 0-1.5-.04L3.89 15.67l9.99-6.4z" fill="#F57C00" />
                    <path d="M20.12 17.38L18.1 4.7a.84.84 0 0 0-1.4-.46L2.68 18.15l8.72 4.9a1.72 1.72 0 0 0 1.63 0l7.09-5.67z" fill="#FFCA28" />
                  </svg>
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-[#1e4638] mt-1 font-sans">
                  Firebase
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#d97706] uppercase tracking-wider">
                  Cloud &amp; DB
                </span>
              </div>

            </div>

            {/* Bottom Right: #actuallycreative Card with Transparent Blue Star Mascot */}
            <div className="relative pt-3">
              {/* Blue Star Mascot: Transparent PNG, floats freely over the card corner */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-8 -right-2 sm:-right-4 w-18 h-18 sm:w-20 sm:h-20 z-30 pointer-events-none"
              >
                <img
                  src="/images/blue-star-mascot.png"
                  alt="Blue Star Mascot (Transparent)"
                  className="w-full h-full object-contain filter drop-shadow-lg"
                />
              </motion.div>

              {/* Note Card on White Canvas */}
              <div className="bg-white text-[#3b544b] rounded-2xl p-3 pr-14 shadow-md border border-[#dee9e4]">
                <div className="text-[10.5px] font-bold text-[#628479] mb-0.5">
                  #actuallycreative #fullstackdev
                </div>
                <p className="text-[10px] leading-snug text-[#4f6d63] font-medium">
                  Passionate fullstack software developer dedicated to crafting robust digital solutions, clean code architectures, and delightful web experiences.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Speech-Bubble Notch on the Bottom Left of the Outer White Card */}
        <div className="absolute -bottom-3 left-16 w-6 h-6 bg-[#f8faf8] border-b-2 border-r-2 border-[#d8e5df] transform rotate-45" />

      </div>

      {/* Scroll Down Indicator */}
      <div className="flex justify-center mt-3">
        <a
          href="#about"
          className="flex items-center gap-1 text-[11px] font-semibold text-[#66867d] hover:text-[#425e55] transition-colors"
        >
          <span>Explore Portfolio</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
