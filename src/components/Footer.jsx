import React, { useState } from 'react';
import {
  Linkedin,
  Github,
  FileText,
  Instagram,
  ArrowUp,
  Copy,
  Check,
} from 'lucide-react';
import { profileData } from '../data/profile';

export default function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const email = profileData?.contact?.email || 'wahdaadella.ba@gmail.com';
  const phone = profileData?.contact?.phone || '+62 815-1538-5477';
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <footer className="relative w-full bg-[#346a1d] overflow-hidden select-none text-white font-sans">

      {/* ========================================================================= */}
      {/* DESKTOP / TABLET PANORAMIC VIEW (md:block)                                */}
      {/* Inline SVG renders directly without relying on external image loading.    */}
      {/* ========================================================================= */}
      <div className="hidden md:block relative w-full aspect-[1440/380] min-h-[380px] max-h-[520px]">

        {/* INLINE VECTOR SVG BACKGROUND */}
        <svg
          viewBox="0 0 1440 380"
          className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* 3D Mud / Dirt Ball Gradients & Filters */}
            <radialGradient id="mudBall3D" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#c5a47e" />
              <stop offset="25%" stopColor="#a7835b" />
              <stop offset="60%" stopColor="#7a5a3a" />
              <stop offset="85%" stopColor="#573e26" />
              <stop offset="100%" stopColor="#382515" />
            </radialGradient>

            <radialGradient id="mudHighlight" cx="30%" cy="25%" r="45%">
              <stop offset="0%" stopColor="#edd8bf" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#c5a47e" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#c5a47e" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="mudRoughShade" cx="68%" cy="72%" r="55%">
              <stop offset="0%" stopColor="#24160c" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#24160c" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#24160c" stopOpacity="0" />
            </radialGradient>
            {/* 1. SKY GRADIENT (BG 1) */}
            <linearGradient id="footerSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2ba2ef" />
              <stop offset="45%" stopColor="#49b6f8" />
              <stop offset="85%" stopColor="#85d3fc" />
              <stop offset="100%" stopColor="#b6e5fd" />
            </linearGradient>

            {/* 2. BACK HILL GRADIENT (Soft Lime / Meadow) */}
            <linearGradient id="footerBackHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9cd757" />
              <stop offset="100%" stopColor="#7bbd38" />
            </linearGradient>

            {/* 3. FOREGROUND MAIN HILL GRADIENT (BG 2 - Lush Meadow Green) */}
            <linearGradient id="footerFrontHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#67ad3f" />
              <stop offset="35%" stopColor="#559b32" />
              <stop offset="75%" stopColor="#438426" />
              <stop offset="100%" stopColor="#346a1d" />
            </linearGradient>

            {/* Badge drop shadow */}
            <filter id="footerBadgeShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* 1. BLUE SKY (BG 1) */}
          <rect x="0" y="0" width="1440" height="380" fill="url(#footerSkyGrad)" />

          {/* 2. FLUFFY CUMULUS CLOUDS ALONG HORIZON (MATCHING REFERENCE IMAGE 2) */}
          <g fill="#ffffff" fillOpacity="0.75">
            <ellipse cx="60" cy="115" rx="90" ry="45" />
            <ellipse cx="140" cy="100" rx="70" ry="40" />
            <ellipse cx="230" cy="115" rx="80" ry="40" />
            <ellipse cx="320" cy="120" rx="60" ry="30" />
            <ellipse cx="660" cy="120" rx="75" ry="38" />
            <ellipse cx="740" cy="105" rx="85" ry="44" />
            <ellipse cx="830" cy="110" rx="75" ry="40" />
            <ellipse cx="910" cy="125" rx="65" ry="32" />
            <ellipse cx="1180" cy="110" rx="85" ry="42" />
            <ellipse cx="1270" cy="98" rx="80" ry="45" />
            <ellipse cx="1360" cy="105" rx="90" ry="42" />
            <ellipse cx="1430" cy="115" rx="60" ry="35" />
          </g>
          <g fill="#ffffff" fillOpacity="0.95">
            <ellipse cx="80" cy="125" rx="75" ry="35" />
            <ellipse cx="170" cy="115" rx="65" ry="35" />
            <ellipse cx="250" cy="125" rx="70" ry="30" />
            <ellipse cx="700" cy="125" rx="70" ry="35" />
            <ellipse cx="780" cy="118" rx="75" ry="35" />
            <ellipse cx="860" cy="126" rx="60" ry="28" />
            <ellipse cx="1220" cy="122" rx="75" ry="34" />
            <ellipse cx="1310" cy="116" rx="80" ry="35" />
            <ellipse cx="1390" cy="124" rx="70" ry="30" />
          </g>

          {/* Drifting Clouds in Upper Sky */}
          <g fill="#ffffff" fillOpacity="0.85">
            <path d="M 120,45 Q 135,30 155,34 Q 175,25 195,38 Q 215,35 225,48 Q 225,60 210,60 L 130,60 Q 115,60 120,45 Z" />
            <path d="M 620,38 Q 635,24 655,28 Q 675,18 695,30 Q 715,26 725,40 Q 722,52 705,52 L 630,52 Q 615,50 620,38 Z" />
            <path d="M 1020,42 Q 1035,28 1055,32 Q 1075,22 1095,34 Q 1115,30 1125,44 Q 1122,54 1105,54 L 1030,54 Q 1015,52 1020,42 Z" />
          </g>

          {/* 3. BG 2: BUKIT BERGELOMBANG (ROLLING HILLS) */}
          {/* Back Hill Layer (Soft Lime Green) */}
          <path
            d="M 0,135 Q 220,102 460,122 T 920,112 Q 1180,128 1440,115 L 1440,380 L 0,380 Z"
            fill="url(#footerBackHillGrad)"
          />
          {/* Main Foreground Hill Layer (Lush Meadow Green with dipped badge trench) */}
          <path
            d="M 0,140 Q 60,132 140,136 T 300,138 Q 440,126 580,134 T 840,128 Q 920,135 960,140 C 970,140 985,150 990,190 C 995,245 1075,255 1105,245 C 1135,235 1145,190 1150,145 Q 1240,135 1330,132 T 1440,134 L 1440,380 L 0,380 Z"
            fill="url(#footerFrontHillGrad)"
          />
          <path
            d="M 0,140 Q 240,158 520,148 T 960,140"
            stroke="#ffffff"
            strokeWidth="2"
            strokeOpacity="0.22"
            fill="none"
          />
          <path
            d="M 1150,145 Q 1280,155 1440,142"
            stroke="#ffffff"
            strokeWidth="2"
            strokeOpacity="0.22"
            fill="none"
          />

          {/* ========================================================================= */}
          {/* SILUET KANDANG SAPI, KINCIR ANGIN, POHON, PAGAR KAYU, RUMPUT (BG 1)       */}
          {/* ========================================================================= */}
          <g fill="#1a4628">
            {/* Far Left Trees & Bushes (x ≈ 15 - 85) */}
            <circle cx="28" cy="112" r="14" />
            <circle cx="44" cy="106" r="17" />
            <circle cx="62" cy="112" r="13" />
            <rect x="42" y="116" width="4.5" height="15" fill="#15361f" />

            {/* SILUET KANDANG SAPI / BARN (x ≈ 105 - 190) */}
            <path d="M 112,128 L 112,106 L 126,92 L 158,92 L 172,106 L 172,128 Z" />
            <rect x="137" y="85" width="10" height="7" />
            <polygon points="135,85 142,78 149,85" />
            <line x1="142" y1="78" x2="142" y2="72" stroke="#1a4628" strokeWidth="1.8" />
            {/* Silo next to barn */}
            <rect x="175" y="94" width="14" height="34" rx="2" />
            <path d="M 175,94 Q 182,86 189,94 Z" />
            {/* Barn Door cross accent */}
            <path d="M 134,128 L 134,112 L 150,112 L 150,128 Z" fill="#14361f" />
            <line x1="134" y1="112" x2="150" y2="128" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.7" />
            <line x1="150" y1="112" x2="134" y2="128" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.7" />

            {/* PAGAR KAYU (Wooden Ranch Fence) Section 1 (x: 195 - 285) */}
            <rect x="195" y="114" width="3" height="15" rx="1" />
            <rect x="215" y="113" width="3" height="16" rx="1" />
            <rect x="235" y="114" width="3" height="15" rx="1" />
            <rect x="255" y="115" width="3" height="14" rx="1" />
            <rect x="275" y="115" width="3" height="14" rx="1" />
            <line x1="192" y1="118" x2="282" y2="119" stroke="#1a4628" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="192" y1="124" x2="282" y2="125" stroke="#1a4628" strokeWidth="2.2" strokeLinecap="round" />

            {/* Tree at x ≈ 370 */}
            <circle cx="368" cy="104" r="16" />
            <circle cx="382" cy="100" r="13" />
            <rect x="372" y="115" width="4" height="14" fill="#14361f" />

            {/* KINCIR ANGIN (Windmill) (x ≈ 460 - 520) */}
            <polygon points="484,128 491,82 505,82 512,128" />
            <ellipse cx="498" cy="82" rx="7" ry="5" />
            <circle cx="498" cy="80" r="2.5" fill="#ffffff" />
            <g stroke="#1a4628" strokeWidth="2" strokeLinecap="round">
              <line x1="498" y1="80" x2="475" y2="57" />
              <line x1="480" y1="62" x2="487" y2="57" strokeWidth="1.2" />
              <line x1="486" y1="68" x2="493" y2="63" strokeWidth="1.2" />
              <line x1="498" y1="80" x2="521" y2="57" />
              <line x1="516" y1="62" x2="509" y2="57" strokeWidth="1.2" />
              <line x1="510" y1="68" x2="503" y2="63" strokeWidth="1.2" />
              <line x1="498" y1="80" x2="521" y2="103" />
              <line x1="516" y1="98" x2="509" y2="103" strokeWidth="1.2" />
              <line x1="510" y1="92" x2="503" y2="97" strokeWidth="1.2" />
              <line x1="498" y1="80" x2="475" y2="103" />
              <line x1="480" y1="98" x2="487" y2="103" strokeWidth="1.2" />
              <line x1="486" y1="92" x2="493" y2="97" strokeWidth="1.2" />
            </g>

            {/* Tree cluster near windmill (x ≈ 535) */}
            <circle cx="532" cy="112" r="12" />
            <circle cx="544" cy="107" r="14" />
            <circle cx="556" cy="113" r="10" />

            {/* PAGAR KAYU Section 2 (x: 580 - 660) */}
            <rect x="585" y="118" width="3" height="14" rx="1" />
            <rect x="605" y="117" width="3" height="15" rx="1" />
            <rect x="625" y="118" width="3" height="14" rx="1" />
            <rect x="645" y="119" width="3" height="13" rx="1" />
            <line x1="580" y1="121" x2="652" y2="122" stroke="#1a4628" strokeWidth="2" strokeLinecap="round" />
            <line x1="580" y1="127" x2="652" y2="128" stroke="#1a4628" strokeWidth="2" strokeLinecap="round" />

            {/* Trees near badge (x ≈ 920 - 970) */}
            <circle cx="930" cy="115" r="14" />
            <circle cx="945" cy="108" r="18" />
            <circle cx="962" cy="116" r="12" />
            <rect x="943" y="120" width="4.5" height="15" fill="#14361f" />

            {/* Far Right Farm Trees & Fence (x: 1180 - 1440) */}
            <rect x="1190" y="118" width="3" height="14" rx="1" />
            <rect x="1210" y="117" width="3" height="15" rx="1" />
            <rect x="1230" y="118" width="3" height="14" rx="1" />
            <line x1="1185" y1="121" x2="1238" y2="121" stroke="#1a4628" strokeWidth="2" strokeLinecap="round" />
            <line x1="1185" y1="127" x2="1238" y2="127" stroke="#1a4628" strokeWidth="2" strokeLinecap="round" />

            <circle cx="1265" cy="110" r="15" />
            <circle cx="1280" cy="102" r="19" />
            <circle cx="1298" cy="110" r="14" />
            <rect x="1278" y="118" width="4.5" height="15" fill="#14361f" />

            <circle cx="1380" cy="112" r="14" />
            <circle cx="1395" cy="106" r="16" />
            <circle cx="1412" cy="113" r="11" />

            {/* Rumput Siluet (Grass blade spikes along the ridge) */}
            <path d="M 85,128 L 88,118 L 91,128 L 94,115 L 97,128" stroke="#1a4628" strokeWidth="2" fill="none" />
            <path d="M 330,128 L 333,119 L 336,128 L 339,116 L 342,128" stroke="#1a4628" strokeWidth="2" fill="none" />
            <path d="M 670,128 L 673,118 L 676,128 L 679,115 L 682,128" stroke="#1a4628" strokeWidth="2" fill="none" />
            <path d="M 880,128 L 883,119 L 886,128 L 889,116 L 892,128" stroke="#1a4628" strokeWidth="2" fill="none" />
            <path d="M 1150,128 L 1153,118 L 1156,128 L 1159,115 L 1162,128" stroke="#1a4628" strokeWidth="2" fill="none" />
            <path d="M 1340,128 L 1343,119 L 1346,128 L 1349,116 L 1352,128" stroke="#1a4628" strokeWidth="2" fill="none" />
          </g>

          {/* ========================================================================= */}
          {/* SAPI PERAH DENGAN OUTLINE COKLAT JELAS & JEJAK KAKI SAPI (BG 1)            */}
          {/* ========================================================================= */}
          {/* Sapi Perah 1 (Standing Cow Grazing on ridge near barn, x ≈ 305, y ≈ 108) */}
          <g transform="translate(295, 96)" stroke="#5c3818" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* White Body */}
            <path d="M 10,24 C 10,14 18,12 32,12 C 42,12 48,15 50,22 L 50,30 C 46,31 42,31 38,30 C 35,32 30,32 25,30 C 18,31 10,29 10,24 Z" fill="#ffffff" />
            {/* Rich Brown Dairy Patches */}
            <path d="M 20,13 C 24,15 26,20 23,23 C 18,24 15,18 20,13 Z" fill="#5c3818" stroke="none" />
            <path d="M 36,14 C 40,14 43,18 41,22 C 37,24 33,20 36,14 Z" fill="#5c3818" stroke="none" />
            {/* Cow Head and Muzzle */}
            <path d="M 12,18 C 10,12 4,14 2,19 C 0,23 6,26 10,24" />
            <path d="M 2,19 C 1,22 4,24 7,23" fill="#ffffff" />
            {/* Horns & Ears */}
            <path d="M 6,14 L 5,10 M 9,13 L 9,9" strokeWidth="1.8" />
            <path d="M 3,14 Q 0,14 2,16" />
            {/* Legs */}
            <line x1="14" y1="30" x2="14" y2="39" />
            <line x1="18" y1="30" x2="18" y2="38" />
            <line x1="42" y1="30" x2="42" y2="39" />
            <line x1="46" y1="30" x2="46" y2="38" />
            {/* Tail */}
            <path d="M 50,22 Q 54,26 53,32" />
            <circle cx="53" cy="33" r="1.8" fill="#5c3818" stroke="none" />
            {/* Bell */}
            <path d="M 11,23 L 9,27 L 13,27 Z" fill="#fed44a" stroke="#5c3818" strokeWidth="1.2" />
          </g>

          {/* Sapi Perah 2 (Smaller Cow grazing further in meadow at x ≈ 720, y ≈ 104) */}
          <g transform="translate(715, 102) scale(0.75)" stroke="#5c3818" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* White Body */}
            <path d="M 10,24 C 10,14 18,12 32,12 C 42,12 48,15 50,22 L 50,30 C 46,31 42,31 38,30 C 35,32 30,32 25,30 C 18,31 10,29 10,24 Z" fill="#ffffff" />
            {/* Rich Brown Dairy Patches */}
            <path d="M 22,14 C 26,16 27,21 23,24 C 18,24 16,18 22,14 Z" fill="#5c3818" stroke="none" />
            <path d="M 38,15 C 41,15 43,19 41,23 C 37,24 34,20 38,15 Z" fill="#5c3818" stroke="none" />
            <path d="M 12,18 C 10,12 4,14 2,19 C 0,23 6,26 10,24" />
            <line x1="14" y1="30" x2="14" y2="39" />
            <line x1="18" y1="30" x2="18" y2="38" />
            <line x1="42" y1="30" x2="42" y2="39" />
            <line x1="46" y1="30" x2="46" y2="38" />
            <path d="M 50,22 Q 53,26 52,31" />
            <circle cx="52" cy="32" r="1.8" fill="#5c3818" stroke="none" />
          </g>

          {/* JEJAK KAKI SAPI (Hoofprints Trail in earth-brown trotting across the ridge) */}
          <g fill="#5c3818" fillOpacity="0.85">
            <ellipse cx="250" cy="129" rx="1.8" ry="2.4" transform="rotate(25 250 129)" />
            <ellipse cx="254" cy="128" rx="1.8" ry="2.4" transform="rotate(25 254 128)" />
            <ellipse cx="264" cy="127" rx="1.8" ry="2.4" transform="rotate(15 264 127)" />
            <ellipse cx="268" cy="126" rx="1.8" ry="2.4" transform="rotate(15 268 126)" />
            <ellipse cx="279" cy="128" rx="1.8" ry="2.4" transform="rotate(20 279 128)" />
            <ellipse cx="283" cy="127" rx="1.8" ry="2.4" transform="rotate(20 283 127)" />
            <ellipse cx="365" cy="129" rx="1.8" ry="2.4" transform="rotate(30 365 129)" />
            <ellipse cx="369" cy="128" rx="1.8" ry="2.4" transform="rotate(30 369 128)" />
            <ellipse cx="380" cy="128" rx="1.8" ry="2.4" transform="rotate(20 380 128)" />
            <ellipse cx="384" cy="127" rx="1.8" ry="2.4" transform="rotate(20 384 127)" />
          </g>

          {/* ========================================================================= */}
          {/* BG 2 DEKORASI: BOTOL SUSU, BERCAK SAPI, BUNGA DAISY, RUMPUT, LONCENG SAPI */}
          {/* ========================================================================= */}

          {/* --- A. BERCAK SAPI (ORGANIC COW PATCHES ACROSS HILLSIDE) --- */}
          <g fill="#ffffff" fillOpacity="0.12">
            <path d="M 60,180 C 80,170 110,175 125,195 C 140,215 125,240 100,245 C 75,250 50,235 45,210 C 40,190 45,185 60,180 Z" />
            <path d="M 220,290 C 240,285 265,295 270,315 C 275,335 255,355 230,355 C 205,355 190,335 195,315 C 200,295 210,290 220,290 Z" />
            <path d="M 520,180 C 545,175 570,185 580,205 C 590,225 575,245 550,250 C 525,255 500,240 495,220 C 490,200 500,185 520,180 Z" />
            <path d="M 760,280 C 790,270 825,285 835,310 C 845,335 825,360 795,365 C 765,370 735,350 730,325 C 725,295 740,285 760,280 Z" />
            <path d="M 1260,190 C 1285,180 1320,190 1335,215 C 1350,240 1335,270 1305,275 C 1275,280 1245,260 1240,235 C 1235,210 1245,195 1260,190 Z" />
            <path d="M 1360,290 C 1385,285 1415,295 1425,320 C 1435,345 1415,370 1385,375 C 1360,375 1340,355 1345,330 C 1350,305 1350,295 1360,290 Z" />
          </g>

          {/* --- B. BOTOL SUSU (MILK BOTTLES WITH FRESH MILK LABEL) --- */}
          <g transform="translate(155, 205) rotate(-8)" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M 10,12 L 10,6 L 24,6 L 24,12 L 28,18 L 28,52 C 28,56 25,58 20,58 L 14,58 C 9,58 6,56 6,52 L 6,18 Z" fill="#ffffff" fillOpacity="0.2" />
            <path d="M 8,6 L 26,6 L 25,2 L 9,2 Z" fill="#fed44a" stroke="#fed44a" strokeWidth="1.5" />
            <path d="M 7,24 Q 17,20 27,24 L 27,52 C 27,55 24,57 20,57 L 14,57 C 10,57 7,55 7,52 Z" fill="#ffffff" fillOpacity="0.45" stroke="none" />
            <rect x="8" y="30" width="18" height="12" rx="2" fill="#ffffff" stroke="none" />
            <text x="17" y="39" fontSize="6.5" fontWeight="900" fill="#055a38" stroke="none" textAnchor="middle" fontFamily="sans-serif">
              MILK
            </text>
          </g>

          <g transform="translate(885, 255) rotate(12)" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M 10,12 L 10,6 L 24,6 L 24,12 L 28,18 L 28,52 C 28,56 25,58 20,58 L 14,58 C 9,58 6,56 6,52 L 6,18 Z" fill="#ffffff" fillOpacity="0.2" />
            <path d="M 8,6 L 26,6 L 25,2 L 9,2 Z" fill="#fed44a" stroke="#fed44a" strokeWidth="1.5" />
            <path d="M 7,24 Q 17,20 27,24 L 27,52 C 27,55 24,57 20,57 L 14,57 C 10,57 7,55 7,52 Z" fill="#ffffff" fillOpacity="0.45" stroke="none" />
            <rect x="8" y="30" width="18" height="12" rx="2" fill="#ffffff" stroke="none" />
            <text x="17" y="39" fontSize="6.5" fontWeight="900" fill="#055a38" stroke="none" textAnchor="middle" fontFamily="sans-serif">
              MILK
            </text>
          </g>

          {/* --- C. LONCENG SAPI (COW BELLS WITH LEATHER STRAP) --- */}
          <g transform="translate(460, 305) rotate(14)">
            <path d="M 12,0 C 8,0 8,8 12,8 L 22,8 C 26,8 26,0 22,0 Z" fill="#5c3818" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M 10,8 L 6,28 C 6,32 10,34 17,34 C 24,34 28,32 28,28 L 24,8 Z" fill="#fed44a" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <ellipse cx="17" cy="33" rx="10" ry="2.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.2" />
            <circle cx="17" cy="36" r="2.8" fill="#ffffff" stroke="#1f2937" strokeWidth="1" />
          </g>

          <g transform="translate(1210, 215) rotate(-16)">
            <path d="M 12,0 C 8,0 8,8 12,8 L 22,8 C 26,8 26,0 22,0 Z" fill="#5c3818" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M 10,8 L 6,28 C 6,32 10,34 17,34 C 24,34 28,32 28,28 L 24,8 Z" fill="#fed44a" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <ellipse cx="17" cy="33" rx="10" ry="2.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.2" />
            <circle cx="17" cy="36" r="2.8" fill="#ffffff" stroke="#1f2937" strokeWidth="1" />
          </g>

          {/* --- D. BUNGA DAISY (DAISY FLOWERS SCATTERED IN MEADOW) --- */}
          <g transform="translate(85, 300)">
            <path d="M 20,40 Q 18,25 20,15" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 19,28 Q 12,24 14,20 Q 20,24 19,28 Z" fill="#8ec63f" stroke="#ffffff" strokeWidth="1" />
            <circle cx="20" cy="5" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="25" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="10" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="30" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="15" r="5.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
          </g>

          <g transform="translate(120, 320) scale(0.85)">
            <path d="M 20,35 Q 22,25 20,15" stroke="#ffffff" strokeWidth="2" fill="none" />
            <circle cx="20" cy="5" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="25" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="10" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="30" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="15" r="5.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
          </g>

          <g transform="translate(680, 315)">
            <path d="M 20,40 Q 22,25 20,15" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="20" cy="5" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="25" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="10" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="30" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="15" r="5.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
          </g>

          <g transform="translate(925, 320) scale(0.9)">
            <circle cx="20" cy="5" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="25" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="10" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="30" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="15" r="5.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
          </g>

          <g transform="translate(1340, 250) scale(0.95)">
            <circle cx="20" cy="5" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="25" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="10" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="30" cy="15" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="8" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="13" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="27" cy="22" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
            <circle cx="20" cy="15" r="5.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
          </g>

          {/* --- E. RUMPUT MEADOW (LUSH WHITE LINE-ART GRASS TUFTS) --- */}
          <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none">
            <path d="M 45,260 Q 42,245 38,240 M 45,260 Q 45,242 47,238 M 45,260 Q 50,246 54,242" />
            <path d="M 190,270 Q 187,255 183,250 M 190,270 Q 190,252 192,248 M 190,270 Q 195,256 199,252" />
            <path d="M 530,340 Q 527,325 523,320 M 530,340 Q 530,322 532,318 M 530,340 Q 535,326 539,322" />
            <path d="M 740,350 Q 737,335 733,330 M 740,350 Q 740,332 742,328 M 740,350 Q 745,336 749,332" />
            <path d="M 980,345 Q 977,330 973,325 M 980,345 Q 980,327 982,323 M 980,345 Q 985,331 989,327" />
            <path d="M 1280,310 Q 1277,295 1273,290 M 1280,310 Q 1280,292 1282,288 M 1280,310 Q 1285,296 1289,292" />
          </g>

          {/* 5. ROLLING DIRT / MUD BALL IN DUGOUT TRENCH (BOLA TANAH BERPUTAR DENGAN KUMBANG) */}
          <g transform="translate(1070, 185)" filter="url(#footerBadgeShadow)">
            {/* Ground Contact Shadow under the rolling mud ball */}
            <ellipse cx="0" cy="72" rx="56" ry="12" fill="#1b3d16" opacity="0.5" />

            {/* ROTATING MUD BALL GROUP (Animasi Muter Berkesinambungan) */}
            <g className="dirt-ball-rolling">
              {/* Organic Molded Ball Silhouette (Uneven round contour like clay in hand) */}
              <path
                d="M 0 -72 C 12.5 -72.2 26 -70.5 37 -64 C 47.5 -57.5 55.5 -46 61.5 -35 C 67.5 -24 71.8 -12 72 0 C 72.2 12 70 26 64 36.5 C 58 47 47 56 36 61.5 C 25 67 12 69.5 0 70 C -12 70.2 -25.5 68 -36 62.5 C -46.5 57 -57 47 -62.5 36.5 C -68 26 -69.8 12 -70 0 C -70.2 -12 -68 -25.5 -62 -36 C -56 -46.5 -46.5 -56.5 -36 -62.5 C -25.5 -68.5 -12 -71.8 0 -72 Z"
                fill="url(#mudBall3D)"
                stroke="#332113"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              {/* Hand-molded Clay Facets (Subtle flat pressed planar angles like in user image) */}
              <path
                d="M -35,-50 L -5,-58 L 22,-45 L 12,-20 L -20,-18 Z"
                fill="#ffffff"
                opacity="0.08"
              />
              <path
                d="M 22,-45 L 50,-30 L 58,-2 L 30,12 L 12,-20 Z"
                fill="#000000"
                opacity="0.07"
              />
              <path
                d="M -50,-10 L -20,-18 L 12,-20 L 5,18 L -32,25 L -58,10 Z"
                fill="#ffffff"
                opacity="0.05"
              />
              <path
                d="M -32,25 L 5,18 L 30,12 L 48,35 L 20,58 L -15,55 Z"
                fill="#000000"
                opacity="0.12"
              />
              <path
                d="M -58,10 L -32,25 L -15,55 L -45,45 L -62,28 Z"
                fill="#000000"
                opacity="0.1"
              />

              {/* Deep Crevice Shadow & Spherical Volume Shading */}
              <path
                d="M 0 -72 C 38 -72 72 -38 72 0 C 72 38 38 70 0 70 C 28 65 52 35 52 0 C 52 -35 28 -65 0 -72 Z"
                fill="url(#mudRoughShade)"
              />
              <ellipse cx="-22" cy="-24" rx="42" ry="34" fill="url(#mudHighlight)" />

              {/* AUTHENTIC DIRT CRACKS & FISSURES (Retakan & Lekukan Tanah Kering) */}
              {/* Primary jagged fault line across the mud ball */}
              <path
                d="M -22,-58 Q -12,-44 0,-30 Q 8,-18 20,-2 Q 28,12 34,32 Q 40,48 42,62"
                stroke="#24160a"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Highlight ridge edge alongside the primary crack for 3D depth */}
              <path
                d="M -20,-58 Q -10,-44 2,-30 Q 10,-18 22,-2 Q 30,12 36,32 Q 42,48 44,62"
                stroke="#c5a47e"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity="0.7"
              />
              {/* Major Branch Cracks */}
              <path
                d="M 0,-30 Q -10,-24 -24,-20 Q -38,-16 -50,-10"
                stroke="#24160a"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 20,-2 Q 34,-6 48,2 Q 56,8 60,15"
                stroke="#24160a"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 8,-18 Q 15,-28 28,-34 Q 38,-38 46,-36"
                stroke="#24160a"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 28,12 Q 18,22 10,35 Q 2,46 -8,52"
                stroke="#24160a"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />

              {/* Secondary hairline fractures */}
              <path
                d="M -42,5 Q -28,15 -12,18 Q 0,20 12,16"
                stroke="#2e1c0d"
                strokeWidth="1.3"
                strokeLinecap="round"
                fill="none"
                opacity="0.8"
              />
              <path
                d="M -18,-42 Q -6,-46 8,-44"
                stroke="#2e1c0d"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.8"
              />

              {/* Pores, Small Craters, Soil Granules & Embedded Pebbles */}
              {/* Cluster 1: Top-Center Craters */}
              <circle cx="-5" cy="-35" r="2.2" fill="#24160a" />
              <circle cx="-4" cy="-34" r="1" fill="#d2bba0" opacity="0.75" />
              <circle cx="6" cy="-24" r="1.6" fill="#24160a" />
              <circle cx="-14" cy="-28" r="1.8" fill="#24160a" />
              <circle cx="-13" cy="-27" r="0.8" fill="#d2bba0" opacity="0.75" />

              {/* Cluster 2: Center Texture Pits */}
              <circle cx="12" cy="-8" r="2.5" fill="#24160a" />
              <circle cx="13" cy="-7" r="1.2" fill="#d2bba0" opacity="0.8" />
              <circle cx="2" cy="5" r="1.9" fill="#24160a" />
              <circle cx="-10" cy="8" r="2.2" fill="#24160a" />
              <circle cx="-9" cy="9" r="1" fill="#d2bba0" opacity="0.8" />
              <circle cx="22" cy="18" r="2" fill="#24160a" />

              {/* Cluster 3: Bottom-Right Shaded Craters */}
              <circle cx="35" cy="38" r="2.8" fill="#1b1007" />
              <circle cx="26" cy="48" r="2" fill="#1b1007" />
              <circle cx="48" cy="22" r="1.8" fill="#1b1007" />
              <circle cx="-25" cy="38" r="2" fill="#24160a" />

              {/* Embedded Tiny Pebbles in the Mud (Kerikil di bola tanah) */}
              <ellipse cx="-28" cy="-8" rx="3.5" ry="2.5" fill="#584e44" stroke="#24160a" strokeWidth="0.8" transform="rotate(25 -28 -8)" />
              <circle cx="-29" cy="-9" r="1" fill="#8f857a" opacity="0.8" />

              <ellipse cx="28" cy="-18" rx="3" ry="2" fill="#695f54" stroke="#24160a" strokeWidth="0.8" transform="rotate(-15 28 -18)" />
              <circle cx="27" cy="-19" r="0.9" fill="#9d9387" opacity="0.8" />

              <ellipse cx="-4" cy="28" rx="3.2" ry="2.2" fill="#4d443a" stroke="#24160a" strokeWidth="0.8" transform="rotate(10 -4 28)" />

              {/* Fine Soil Speckles across surface */}
              <g fill="#24160a" opacity="0.55">
                <circle cx="-38" cy="-30" r="1.2" />
                <circle cx="-45" cy="-18" r="1" />
                <circle cx="-32" cy="-42" r="1.1" />
                <circle cx="-48" cy="18" r="1.2" />
                <circle cx="-36" cy="30" r="1" />
                <circle cx="38" cy="-32" r="1.1" />
                <circle cx="45" cy="-15" r="1.3" />
                <circle cx="52" cy="0" r="1.2" />
                <circle cx="42" cy="8" r="1" />
                <circle cx="16" cy="-45" r="1.2" />
                <circle cx="-18" cy="45" r="1.2" />
                <circle cx="5" cy="52" r="1.1" />
              </g>
            </g>

            {/* KUMBANG (BEETLE) PERCHED ON TOP - BALANCING & WALKING AS BALL ROLLS */}
            <g className="beetle-balancing">
              {/* Little Legs Gripping the Mud Ball Surface */}
              {/* Left Legs */}
              <path d="M -10,3 Q -16,8 -20,10" stroke="#23150c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <path d="M -14,-2 Q -22,2 -25,5" stroke="#23150c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <path d="M -8,-6 Q -18,-5 -22,-3" stroke="#23150c" strokeWidth="2" strokeLinecap="round" fill="none" />
              {/* Right Legs */}
              <path d="M 10,3 Q 16,8 20,10" stroke="#23150c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <path d="M 14,-2 Q 22,2 25,5" stroke="#23150c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <path d="M 8,-6 Q 18,-5 22,-3" stroke="#23150c" strokeWidth="2" strokeLinecap="round" fill="none" />

              {/* Beetle Body / Shell (Red Ladybug / Beetle Shell) */}
              <path
                d="M -17,2 C -17,-14 17,-14 17,2 Z"
                fill="#e53935"
                stroke="#23150c"
                strokeWidth="2.6"
              />
              {/* Wing Center Seam */}
              <line x1="0" y1="-14" x2="0" y2="2" stroke="#23150c" strokeWidth="2.2" />

              {/* Head & Antennae */}
              <path d="M -8,2 C -8,8 8,8 8,2 Z" fill="#23150c" />
              <path
                d="M -4,7 Q -8,12 -11,11 M 4,7 Q 8,12 11,11"
                stroke="#23150c"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
              />

              {/* Black Spots on Shell */}
              <circle cx="-8" cy="-4" r="2.6" fill="#23150c" />
              <circle cx="8" cy="-4" r="2.6" fill="#23150c" />
              <circle cx="-5" cy="-9" r="2" fill="#23150c" />
              <circle cx="5" cy="-9" r="2" fill="#23150c" />
              <circle cx="-12" cy="-1" r="1.6" fill="#23150c" />
              <circle cx="12" cy="-1" r="1.6" fill="#23150c" />

              {/* Glossy Shell Highlight */}
              <path
                d="M -13,-4 C -13,-10 -6,-12 -2,-12 C -7,-10 -11,-7 -11,-3 Z"
                fill="#ffffff"
                opacity="0.45"
              />
            </g>
          </g>

          {/* Keyframe Animations for Rolling Mud Ball & Balancing Beetle */}
          <style>{`
          @keyframes rollDirtBall {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
          @keyframes beetleBalance {
            0%, 100% {
              transform: translate(0px, -68px) rotate(0deg);
            }
            25% {
              transform: translate(0.5px, -69.5px) rotate(-2deg);
            }
            50% {
              transform: translate(0px, -67.5px) rotate(0.5deg);
            }
            75% {
              transform: translate(-0.5px, -69.5px) rotate(2deg);
            }
          }
          .dirt-ball-rolling {
            transform-origin: 0px 0px;
            animation: rollDirtBall 14s linear infinite;
          }
          .beetle-balancing {
            transform-origin: 0px -68px;
            animation: beetleBalance 1.8s ease-in-out infinite;
          }
          .group:hover .dirt-ball-rolling {
            animation-duration: 4s;
          }
        `}</style>

        </svg>

        {/* ----------------- INTERACTIVE OVERLAY ELEMENTS ----------------- */}
        <div className="absolute inset-0 w-full h-full pointer-events-auto">

          {/* 1. SOCIAL LINKS COLUMN (Left-Center underwater zone, ~26.5% left, ~44% top) */}
          <div
            className="absolute flex flex-col items-start gap-1 text-white"
            style={{
              left: '26.5%',
              top: '44%',
            }}
          >
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/wahda-adella-putri-febriana-7a778b293/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-white/95 hover:text-white transition-all text-[13px] lg:text-[14px] font-medium tracking-tight drop-shadow-sm hover:translate-x-1"
            >
              <span className="font-semibold underline decoration-white/30 group-hover:decoration-white">
                Linked
              </span>
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-[3px] bg-white text-[#299ee6] text-[9.5px] font-black group-hover:scale-105 transition-transform shadow-xs">
                in
              </span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Wahdaapf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-all text-[13px] lg:text-[14px] font-medium tracking-tight drop-shadow-sm hover:translate-x-1"
            >
              <span className="underline decoration-white/30 group-hover:decoration-white">
                github
              </span>
              <Github className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity" />
            </a>

            {/* CV / Resume */}
            <a
              href="https://drive.google.com/file/d/1josWXvcEE4-zyZGHM666vGlIe5UTL0Pd/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-all text-[13px] lg:text-[14px] font-medium tracking-tight drop-shadow-sm hover:translate-x-1"
            >
              <span className="underline decoration-white/30 group-hover:decoration-white">
                resume
              </span>
              <FileText className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          {/* 2. CONTACT DETAILS IN CHALK/TYPEWRITER SCRIPT (~40.5% left, ~56% top) */}
          <div
            className="absolute flex flex-col items-start gap-2"
            style={{
              left: '40.5%',
              top: '56%',
            }}
          >
            {/* Email link & copy action */}
            <div className="flex items-center gap-2 group">
              <a
                href={`mailto:${email}`}
                className="text-white hover:text-[#fed44a] transition-colors font-mono font-bold text-[13px] lg:text-[14.5px] tracking-wide flex items-center gap-1.5 drop-shadow-sm"
              >
                <span className="italic font-serif text-[15px] lg:text-[16px]">e-MAiL:</span>
                <span className="underline decoration-white/40 group-hover:decoration-[#fed44a]">
                  {email}
                </span>
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-1 rounded-md bg-white/10 hover:bg-white/25 text-white transition-colors"
                title={copiedEmail ? 'Copied!' : 'Copy email'}
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#fed44a]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Phone link & copy action */}
            <div className="flex items-center gap-2 group">
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="text-white hover:text-[#fed44a] transition-colors font-mono font-bold text-[13px] lg:text-[14.5px] tracking-wide flex items-center gap-1.5 drop-shadow-sm"
              >
                <span className="italic font-serif text-[15px] lg:text-[16px]">PHone:</span>
                <span>{phone}</span>
              </a>
              <button
                onClick={handleCopyPhone}
                className="p-1 rounded-md bg-white/10 hover:bg-white/25 text-white transition-colors"
                title={copiedPhone ? 'Copied!' : 'Copy phone'}
              >
                {copiedPhone ? <Check className="w-3.5 h-3.5 text-[#fed44a]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* 3. INTERACTIVE BADGE TRIGGER (~72.8% left, ~48.5% top) */}
          <div
            className="absolute cursor-pointer group"
            style={{
              left: '74.3%',
              top: '48.5%',
              transform: 'translate(-50%, -50%)',
              width: '155px',
              height: '155px',
            }}
            onClick={scrollToTop}
            title="Wahda Adella Portfolio - Click to scroll up!"
          >
            <div className="w-full h-full rounded-full transition-transform duration-300 group-hover:scale-105 group-active:scale-95 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-white/0 group-hover:border-white/50 transition-colors pointer-events-none" />
            </div>
          </div>

          {/* 4. DISCRETE BACK-TO-TOP BUTTON */}
          <button
            onClick={scrollToTop}
            className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 p-2.5 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-sm border border-white/40 text-white transition-all hover:scale-110 active:scale-95 shadow-md flex items-center justify-center group"
            title="Back to Top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          {/* 5. VINTAGE COPYRIGHT NOTICE */}
          <div className="absolute bottom-3 left-4 text-[11px] text-white/70 font-mono tracking-tight pointer-events-none">
            © {currentYear} {profileData.name} • Fullstack Developer
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE RESPONSIVE VIEW (block md:hidden)                                  */}
      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* MOBILE RESPONSIVE VIEW (block md:hidden)                                  */}
      {/* ========================================================================= */}
      <div className="block md:hidden">
        {/* Banner header showing the illustration */}
        <div className="relative w-full aspect-[1440/500] max-h-[220px] overflow-hidden">
          <svg
            viewBox="0 0 1440 380"
            className="w-full h-full object-cover object-bottom"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect x="0" y="0" width="1440" height="380" fill="#49b6f8" />
            <circle cx="120" cy="110" r="60" fill="#ffffff" fillOpacity="0.8" />
            <circle cx="200" cy="100" r="50" fill="#ffffff" fillOpacity="0.8" />
            <circle cx="800" cy="110" r="70" fill="#ffffff" fillOpacity="0.8" />
            <path
              d="M 0,135 Q 220,102 460,122 T 920,112 Q 1180,128 1440,115 L 1440,380 L 0,380 Z"
              fill="#9cd757"
            />
            <path
              d="M 0,140 Q 60,132 140,136 T 300,138 Q 440,126 580,134 T 840,128 Q 920,135 960,140 C 970,140 985,150 990,190 C 995,245 1075,255 1105,245 C 1135,235 1145,190 1150,145 Q 1240,135 1330,132 T 1440,134 L 1440,380 L 0,380 Z"
              fill="#438426"
            />
            {/* Silo & Barn Silhouette on Mobile */}
            <path d="M 120,130 L 120,108 L 132,96 L 158,96 L 170,108 L 170,130 Z" fill="#1a4628" />
            {/* Windmill Silhouette */}
            <polygon points="484,130 491,85 505,85 512,130" fill="#1a4628" />
            <circle cx="498" cy="85" r="7" fill="#1a4628" />
            {/* Rolling Mud Ball for mobile header */}
            <g transform="translate(1070, 185)">
              <ellipse cx="0" cy="72" rx="56" ry="12" fill="#1b3d16" opacity="0.5" />
              <circle cx="0" cy="0" r="70" fill="url(#mudBall3D)" stroke="#332113" strokeWidth="3.5" />
              <path d="M -22,-58 Q 0,-30 20,-2 Q 34,32 42,62" stroke="#24160a" strokeWidth="2.4" fill="none" />
              <path d="M 0,-30 Q -24,-20 -50,-10" stroke="#24160a" strokeWidth="2" fill="none" />
              <circle cx="-5" cy="-35" r="2.2" fill="#24160a" />
              <circle cx="12" cy="-8" r="2.5" fill="#24160a" />
              <circle cx="-10" cy="8" r="2.2" fill="#24160a" />
              {/* Beetle perched on top */}
              <g transform="translate(0, -68)">
                <path d="M -17,2 C -17,-14 17,-14 17,2 Z" fill="#e53935" stroke="#23150c" strokeWidth="2.5" />
                <line x1="0" y1="-14" x2="0" y2="2" stroke="#23150c" strokeWidth="2" />
                <path d="M -8,2 C -8,8 8,8 8,2 Z" fill="#23150c" />
                <circle cx="-7" cy="-4" r="2.5" fill="#23150c" />
                <circle cx="7" cy="-4" r="2.5" fill="#23150c" />
              </g>
            </g>
          </svg>
        </div>

        {/* Mobile Content Area */}
        <div className="bg-[#438426] px-6 py-8 flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-white text-xs font-bold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#8ec63f]" />
            <span>Wahda Adella Portfolio</span>
          </div>

          <div className="w-full max-w-xs flex flex-wrap justify-center gap-2.5">
            <a
              href="https://www.linkedin.com/in/wahda-adella-putri-febriana-7a778b293/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/Wahdaapf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://drive.google.com/file/d/1josWXvcEE4-zyZGHM666vGlIe5UTL0Pd/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          <div className="w-full max-w-xs space-y-2 font-mono text-xs">
            <div className="p-2.5 rounded-xl bg-black/15 border border-white/15 flex items-center justify-between">
              <a href={`mailto:${email}`} className="truncate text-white font-bold hover:underline">
                {email}
              </a>
              <button onClick={handleCopyEmail} className="p-1 text-white/80 hover:text-white">
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#a3e635]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="p-2.5 rounded-xl bg-black/15 border border-white/15 flex items-center justify-between">
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="truncate text-white font-bold hover:underline">
                {phone}
              </a>
              <button onClick={handleCopyPhone} className="p-1 text-white/80 hover:text-white">
                {copiedPhone ? <Check className="w-3.5 h-3.5 text-[#a3e635]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-col items-center gap-3">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#055a38] font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
            <p className="text-[11px] text-white/70 font-mono">
              © {currentYear} {profileData.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>

    </footer>
  );
}
