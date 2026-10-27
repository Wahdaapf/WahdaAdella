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
  const phone = profileData?.contact?.phone || '+62 812-3456-7890';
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
    <footer className="relative w-full bg-[#1c91d9] overflow-hidden select-none text-white font-sans">
      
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
            <linearGradient id="footerSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7eedc" />
              <stop offset="65%" stopColor="#f4e5c8" />
              <stop offset="100%" stopColor="#edd8b4" />
            </linearGradient>

            <linearGradient id="footerWaterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e9be6" />
              <stop offset="50%" stopColor="#29a3ec" />
              <stop offset="100%" stopColor="#1483c6" />
            </linearGradient>

            <filter id="footerBadgeShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* 1. SKY / UPPER SURFACE LAYER */}
          <rect x="0" y="0" width="1440" height="380" fill="url(#footerSkyGrad)" />

          {/* 2. THE UNDERWATER TEAL LAYER */}
          <path
            d="M 0,140 Q 60,135 120,138 T 240,142 Q 320,130 400,135 T 560,132 Q 680,144 780,136 T 960,140 C 970,140 985,150 990,190 C 995,245 1075,255 1105,245 C 1135,235 1145,190 1150,145 Q 1220,140 1300,138 T 1440,135 L 1440,380 L 0,380 Z"
            fill="url(#footerWaterGrad)"
          />

          {/* 3. DARK BROWN SOIL AND SILHOUETTE HORIZON */}
          <g fill="#2b1a11">
            {/* Main soil mass */}
            <path
              d="M 0,118 L 15,116 L 18,102 L 21,115 L 32,114 L 35,96 L 39,114 L 52,112 L 55,88 L 59,113 L 70,115 L 75,98 L 78,114 L 95,113 L 98,104 L 102,112 L 130,111 L 134,92 L 138,112 L 155,113 L 158,100 L 163,111 L 180,112 L 184,95 L 188,110 L 210,112 L 214,103 L 218,110 L 245,108 L 249,94 L 253,109 L 280,110 L 285,99 L 290,108 Q 340,105 380,108 L 410,106 L 413,92 L 417,105 L 435,104 L 439,88 L 443,105 L 460,105 L 464,96 L 468,105 L 490,106 L 493,90 L 498,104 Q 560,102 610,106 L 640,108 L 643,95 L 647,107 L 680,106 L 684,98 L 688,106 Q 740,108 800,114 L 830,115 L 833,102 L 838,114 L 860,115 L 864,106 L 868,114 Q 920,116 960,122 C 972,125 982,150 985,190 C 990,248 1070,258 1105,248 C 1140,238 1150,185 1155,135 L 1165,114 L 1170,98 L 1174,113 L 1195,112 L 1200,94 L 1205,111 L 1230,110 L 1235,90 L 1240,110 Q 1270,110 1300,108 L 1335,107 L 1340,96 L 1345,108 L 1380,109 L 1385,95 L 1390,108 L 1410,108 L 1415,92 L 1420,107 L 1440,108 L 1440,135 Q 1300,138 1220,140 C 1150,145 1140,190 1110,238 C 1075,250 998,242 990,192 C 985,152 970,140 960,140 T 780,136 Q 680,144 560,132 T 400,135 Q 320,130 240,142 T 120,138 Q 60,135 0,140 Z"
            />

            {/* Botanical Silhouettes: Far Left Stalk with beads */}
            <path d="M 40,114 Q 38,70 36,35" stroke="#2b1a11" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="36" cy="35" r="4.5" />
            <circle cx="37" cy="45" r="4" />
            <circle cx="37" cy="55" r="4" />
            <circle cx="38" cy="65" r="4" />
            <circle cx="39" cy="76" r="3.5" />
            <circle cx="40" cy="88" r="3.5" />
            <circle cx="41" cy="99" r="3.5" />

            {/* Stalk 2: Oval seed pods */}
            <path d="M 58,113 Q 59,75 60,42" stroke="#2b1a11" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <ellipse cx="60" cy="42" rx="3.5" ry="5" />
            <ellipse cx="60" cy="53" rx="3.5" ry="4.5" />
            <ellipse cx="59" cy="64" rx="3.5" ry="4.5" />
            <ellipse cx="59" cy="76" rx="3.5" ry="4.5" />
            <ellipse cx="58" cy="88" rx="3" ry="4" />

            {/* Stalk 3: Fern branches */}
            <path d="M 75,114 Q 76,80 77,50" stroke="#2b1a11" strokeWidth="2" fill="none" />
            <path d="M 76,85 Q 85,82 88,86 M 76,73 Q 86,70 89,74 M 76,61 Q 84,58 87,62" stroke="#2b1a11" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M 76,85 Q 67,82 64,86 M 76,73 Q 66,70 63,74 M 76,61 Q 68,58 65,62" stroke="#2b1a11" strokeWidth="1.8" fill="none" strokeLinecap="round" />

            {/* Wildflower star at x ≈ 208 */}
            <path d="M 205,110 Q 206,85 208,68" stroke="#2b1a11" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <g transform="translate(208, 68)">
              <circle cx="0" cy="0" r="3" />
              <line x1="0" y1="-7" x2="0" y2="7" stroke="#2b1a11" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-7" y1="0" x2="7" y2="0" stroke="#2b1a11" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-5" y1="-5" x2="5" y2="5" stroke="#2b1a11" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-5" y1="5" x2="5" y2="-5" stroke="#2b1a11" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Spiky tall grass blades in center */}
            <path d="M 520,105 L 515,68 L 522,105 M 526,105 L 528,62 L 531,105 M 535,105 L 542,70 L 538,105" stroke="#2b1a11" strokeWidth="2" strokeLinecap="round" />
            <path d="M 620,106 L 616,74 L 623,106 M 628,106 L 634,65 L 633,106 M 638,106 L 646,78 L 642,106" stroke="#2b1a11" strokeWidth="2" strokeLinecap="round" />

            {/* Wildflower at x ≈ 722 */}
            <path d="M 724,107 Q 723,88 722,72" stroke="#2b1a11" strokeWidth="1.6" fill="none" />
            <circle cx="722" cy="72" r="3" />
            <circle cx="718" cy="68" r="2" />
            <circle cx="726" cy="68" r="2" />
            <circle cx="722" cy="65" r="2" />
            <circle cx="718" cy="76" r="2" />
            <circle cx="726" cy="76" r="2" />

            {/* Snail beside badge at x ≈ 925 */}
            <g transform="translate(915, 96)">
              <circle cx="16" cy="12" r="8" fill="#2b1a11" />
              <path d="M 8,17 C 8,17 18,18 26,17 C 28,17 30,15 29,13 C 28,12 26,13 25,13" fill="#2b1a11" />
              <line x1="28" y1="13" x2="31" y2="9" stroke="#2b1a11" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="29" y1="14" x2="33" y2="12" stroke="#2b1a11" strokeWidth="1.2" strokeLinecap="round" />
            </g>

            {/* Dandelion puff stem at x ≈ 946 */}
            <path d="M 948,116 Q 950,85 946,55" stroke="#2b1a11" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <circle cx="946" cy="55" r="5" />
            <path d="M 946,50 L 946,45 M 941,53 L 936,50 M 951,53 L 956,50 M 943,58 L 938,62 M 949,58 L 954,62" stroke="#2b1a11" strokeWidth="1.5" strokeLinecap="round" />

            {/* Curved botanical branch at x ≈ 1180 */}
            <path d="M 1178,114 Q 1185,80 1205,52" stroke="#2b1a11" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="1205" cy="52" r="4" />
            <path d="M 1182,90 Q 1195,85 1198,75 Q 1188,78 1182,90 Z" />
            <path d="M 1190,75 Q 1205,70 1210,60 Q 1200,64 1190,75 Z" />

            {/* Vintage Mushroom on Right at x ≈ 1300 */}
            <g transform="translate(1300, 52)">
              <path
                d="M 10,48 C 10,22 28,6 50,6 C 72,6 90,22 90,48 C 85,50 75,52 50,52 C 25,52 15,50 10,48 Z"
                fill="#2b1a11"
              />
              <ellipse cx="32" cy="22" rx="4" ry="2.5" fill="#f4ebd9" opacity="0.85" />
              <ellipse cx="56" cy="18" rx="5" ry="3" fill="#f4ebd9" opacity="0.85" />
              <ellipse cx="72" cy="28" rx="3.5" ry="2.5" fill="#f4ebd9" opacity="0.85" />
              <ellipse cx="22" cy="35" rx="3" ry="2" fill="#f4ebd9" opacity="0.85" />
              <path d="M 16,48 Q 50,46 84,48" stroke="#f4ebd9" strokeWidth="1.5" fill="none" opacity="0.7" />
              <path d="M 22,48 L 26,45 M 34,49 L 36,44 M 46,50 L 46,44 M 58,50 L 56,44 M 68,49 L 66,45 M 76,48 L 74,45" stroke="#f4ebd9" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
              <path d="M 38,51 C 36,65 34,70 32,80 L 66,80 C 64,70 62,65 60,51 Z" fill="#2b1a11" />
              <path d="M 44,56 Q 43,68 42,76 M 54,56 Q 55,68 56,76" stroke="#f4ebd9" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
            </g>
          </g>

          {/* 4. WHITE HAND-DRAWN UNDERWATER ILLUSTRATIONS */}
          <g stroke="#ffffff" fill="none" strokeLinecap="round" strokeLinejoin="round">
            
            {/* Left Seaweed Fronds */}
            <g transform="translate(15, 290)">
              <path d="M 12,90 C 8,60 4,40 18,15 C 22,35 24,60 22,90" fill="#ffffff" fillOpacity="0.12" strokeWidth="2" />
              <path d="M 14,75 L 19,72 M 12,60 L 18,57 M 11,45 L 17,42" strokeWidth="1.3" />
              <path d="M 35,90 C 25,50 35,30 45,5 C 50,30 45,60 48,90" fill="#ffffff" fillOpacity="0.12" strokeWidth="2" />
              <path d="M 34,80 L 42,75 M 33,65 L 41,60 M 35,50 L 42,45 M 38,35 L 43,30" strokeWidth="1.3" />
              <path d="M 60,90 C 65,65 75,45 68,22 C 60,40 55,65 52,90" fill="#ffffff" fillOpacity="0.12" strokeWidth="2" />
              <path d="M 58,78 L 64,74 M 60,62 L 67,58 M 62,48 L 68,44" strokeWidth="1.3" />
            </g>

            {/* Hand-drawn Sketch Fish at x ≈ 140 */}
            <g transform="translate(140, 240)">
              <path
                d="M 22,50 C 15,48 5,52 0,55 C 5,58 14,60 22,58 C 35,68 65,75 105,72 C 125,70 142,60 152,56 L 175,70 L 168,54 L 178,42 L 152,48 C 138,42 115,32 90,32 C 60,32 38,40 22,50 Z"
                strokeWidth="2.6"
                fill="#ffffff"
                fillOpacity="0.08"
              />
              <path d="M 0,55 C 6,53 14,53 18,54" strokeWidth="2" />
              <circle cx="28" cy="48" r="4.5" strokeWidth="2" />
              <circle cx="28" cy="48" r="2" fill="#ffffff" />
              <path d="M 45,42 C 48,50 48,58 44,65" strokeWidth="2.2" />
              <path d="M 85,32 C 95,18 112,14 116,28" strokeWidth="2" fill="#ffffff" fillOpacity="0.15" />
              <path d="M 92,30 L 96,22 M 99,28 L 103,20 M 106,29 L 109,22" strokeWidth="1.3" />
              <path d="M 52,65 C 55,78 68,82 72,70" strokeWidth="2" fill="#ffffff" fillOpacity="0.15" />
              <path d="M 57,68 L 60,76 M 62,68 L 65,77 M 67,69 L 69,75" strokeWidth="1.2" />
              {/* Parallel sketch lines */}
              <path d="M 46,45 Q 85,42 135,48" strokeWidth="1.4" />
              <path d="M 48,49 Q 90,46 142,52" strokeWidth="1.4" />
              <path d="M 48,53 Q 92,50 146,55" strokeWidth="1.4" />
              <path d="M 48,57 Q 95,55 140,58" strokeWidth="1.4" />
              <path d="M 46,61 Q 90,60 130,62" strokeWidth="1.4" />
              <path d="M 44,65 Q 80,65 115,67" strokeWidth="1.4" />
              {/* Bubble trail */}
              <circle cx="-10" cy="52" r="3" strokeWidth="1.5" />
              <circle cx="-22" cy="46" r="2" strokeWidth="1.3" />
              <circle cx="-32" cy="42" r="3.5" strokeWidth="1.4" />
              <circle cx="-45" cy="40" r="2" strokeWidth="1.2" />
            </g>

            {/* Filmstrip with dashed loop-de-loop trail */}
            <g transform="translate(230, 150)">
              <path d="M 5,2 C 18,3 32,8 42,16 L 36,42 C 28,34 16,30 2,28 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.15" />
              <path d="M 4,10 C 14,11 26,15 38,23" strokeWidth="2.5" />
              <path d="M 3,18 C 12,19 22,23 35,31" strokeWidth="2.5" />
              <path d="M 2,26 C 10,27 18,30 33,39" strokeWidth="2.5" />
            </g>
            <path
              d="M 245,195 C 260,225 290,228 300,215 C 310,200 290,185 270,182 C 230,175 190,195 180,225 C 170,255 195,275 220,275"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
            <polyline points="214,270 222,275 214,280" strokeWidth="1.8" />

            {/* Center Coral Brain Dome at x ≈ 365 */}
            <g transform="translate(365, 320)">
              <path d="M 5,60 C 5,25 35,5 75,5 C 115,5 145,25 145,60" strokeWidth="2.5" fill="#ffffff" fillOpacity="0.1" />
              <path d="M 25,55 C 25,40 35,28 50,28 C 65,28 65,45 80,45 C 95,45 105,30 120,30 C 130,30 135,42 135,55" strokeWidth="2" />
              <path d="M 40,55 C 40,42 55,38 65,48" strokeWidth="1.8" />
              <path d="M 75,25 C 80,16 95,16 102,24" strokeWidth="1.8" />
              <circle cx="35" cy="40" r="2" fill="#ffffff" />
              <circle cx="60" cy="34" r="2" fill="#ffffff" />
              <circle cx="85" cy="36" r="2" fill="#ffffff" />
              <circle cx="110" cy="24" r="2" fill="#ffffff" />
              <circle cx="125" cy="42" r="2" fill="#ffffff" />
            </g>

            {/* Floating seed pods with dashed trails (adjusted to avoid overlapping text) */}
            <g transform="translate(515, 195) rotate(-15)">
              <path d="M 0,25 C -5,12 5,0 20,0 C 35,0 45,12 40,25 C 35,38 5,38 0,25 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.15" />
              <path d="M 8,24 Q 20,6 32,24 M 14,25 Q 20,10 26,25" strokeWidth="1.4" />
              <path d="M 0,25 C -12,30 -18,22 -22,12" strokeWidth="1.6" strokeDasharray="3 3" />
            </g>
            <g transform="translate(695, 168) rotate(20)">
              <path d="M 0,20 C -4,10 4,0 16,0 C 28,0 36,10 32,20 C 28,30 4,30 0,20 Z" strokeWidth="1.8" fill="#ffffff" fillOpacity="0.15" />
              <path d="M 6,19 Q 16,5 26,19" strokeWidth="1.2" />
              <path d="M 0,20 C -10,24 -15,18 -18,10" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>
            <g transform="translate(560, 300) rotate(15)">
              <path d="M 0,22 C -4,11 4,0 18,0 C 32,0 40,11 36,22 C 32,33 4,33 0,22 Z" strokeWidth="1.9" fill="#ffffff" fillOpacity="0.15" />
              <path d="M 7,21 Q 18,5 29,21" strokeWidth="1.3" />
              <path d="M 0,22 C -10,26 -16,20 -20,10" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>
            <g transform="translate(665, 310) rotate(-25)">
              <path d="M 0,24 C -5,12 5,0 20,0 C 35,0 45,12 40,24 C 35,36 5,36 0,24 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.15" />
              <path d="M 8,23 Q 20,6 32,23" strokeWidth="1.4" />
              <path d="M 0,24 C -12,28 -18,22 -22,12" strokeWidth="1.6" strokeDasharray="3 3" />
            </g>

            {/* Pebble / Ripple clusters under badge */}
            <g transform="translate(870, 205)">
              <path d="M 8,14 C 8,8 14,4 20,6 C 26,8 28,15 22,20 C 16,25 8,20 8,14 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 28,10 C 28,5 35,2 41,5 C 47,8 48,15 42,18 C 36,21 28,16 28,10 Z" strokeWidth="1.8" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 4,32 C 4,25 12,20 18,22 C 24,24 26,32 20,38 C 14,44 4,39 4,32 Z" strokeWidth="2.2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 26,27 C 26,20 34,16 42,19 C 50,22 52,31 44,36 C 36,41 26,34 26,27 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 50,24 C 50,18 57,15 63,17 C 69,19 70,27 64,31 C 58,35 50,30 50,24 Z" strokeWidth="1.8" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 12,50 C 12,42 22,38 30,41 C 38,44 40,54 32,60 C 24,66 12,59 12,50 Z" strokeWidth="2.2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 38,45 C 38,38 48,34 56,37 C 64,40 66,50 58,55 C 50,60 38,53 38,45 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 66,40 C 66,34 74,31 81,33 C 88,35 90,43 83,47 C 76,51 66,47 66,40 Z" strokeWidth="1.8" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 28,68 C 28,60 38,56 46,59 C 54,62 56,72 48,77 C 40,82 28,76 28,68 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 56,62 C 56,55 65,51 73,54 C 81,57 82,66 75,71 C 68,76 56,70 56,62 Z" strokeWidth="1.8" fill="#ffffff" fillOpacity="0.2" />
            </g>

            {/* Giant Kelp Stalks on Right at x ≈ 1230 */}
            <g transform="translate(1230, 160)">
              <path d="M 40,220 C 30,160 50,100 35,20 C 45,70 42,140 55,220" strokeWidth="2.5" fill="#ffffff" fillOpacity="0.12" />
              <path d="M 20,200 C 10,180 30,165 48,175 C 42,190 32,205 20,200 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 52,185 C 65,165 48,150 36,160 C 42,175 48,180 52,185 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 25,155 C 15,135 32,120 45,130 C 40,145 32,158 25,155 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 48,140 C 60,122 45,110 35,118 C 40,130 45,136 48,140 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 28,115 C 20,98 34,88 44,95 C 40,108 34,118 28,115 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
            </g>

            {/* Giant Braided Seaweed at x ≈ 1335 */}
            <g transform="translate(1335, 120)">
              <path d="M 50,260 C 40,180 60,110 45,20 C 58,80 55,170 65,260" strokeWidth="2.8" fill="#ffffff" fillOpacity="0.12" />
              <path d="M 48,230 C 25,210 15,185 30,175 C 42,192 46,215 48,230 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 25,188 L 44,208 M 28,198 L 46,216" strokeWidth="1.3" />
              <path d="M 58,215 C 80,195 90,170 75,160 C 62,178 58,200 58,215 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 78,172 L 60,192 M 75,182 L 58,202" strokeWidth="1.3" />
              <path d="M 46,180 C 24,162 16,138 30,130 C 40,146 44,166 46,180 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
              <path d="M 56,165 C 76,148 86,125 72,118 C 60,134 56,152 56,165 Z" strokeWidth="2" fill="#ffffff" fillOpacity="0.2" />
            </g>
          </g>

          {/* 5. CIRCULAR BADGE IN DUGOUT TRENCH */}
          <g transform="translate(1048, 185)" filter="url(#footerBadgeShadow)">
            <circle cx="0" cy="0" r="76" fill="#f4ead5" stroke="#2b1a11" strokeWidth="4" />
            <circle cx="0" cy="0" r="66" fill="#8ec63f" stroke="#ffffff" strokeWidth="3" />
            <circle cx="0" cy="0" r="54" fill="#055a38" stroke="#fed44a" strokeWidth="2" />

            <g textAnchor="middle" fontFamily="'Plus Jakarta Sans', system-ui, sans-serif">
              <text x="0" y="-18" fontSize="10.5" fontWeight="800" fill="#fed44a" letterSpacing="2">
                FULLSTACK
              </text>
              <text x="0" y="5" fontSize="16" fontWeight="900" fill="#ffffff" letterSpacing="1">
                WAHDA
              </text>
              <text x="0" y="22" fontSize="14" fontWeight="900" fill="#a3e635" letterSpacing="1.5">
                ADELLA
              </text>
              <circle cx="-16" cy="34" r="1.8" fill="#fed44a" />
              <text x="0" y="38" fontSize="8" fontWeight="700" fill="#fed44a" letterSpacing="1">
                PORTFOLIO
              </text>
              <circle cx="16" cy="34" r="1.8" fill="#fed44a" />
            </g>

            {/* Ladybug perched on top */}
            <g transform="translate(0, -76)">
              <path d="M -16,4 C -16,-12 16,-12 16,4 Z" fill="#e53935" stroke="#2b1a11" strokeWidth="2.5" />
              <line x1="0" y1="-12" x2="0" y2="4" stroke="#2b1a11" strokeWidth="2" />
              <path d="M -8,4 C -8,10 8,10 8,4 Z" fill="#2b1a11" />
              <path d="M -4,9 Q -8,14 -11,13 M 4,9 Q 8,14 11,13" stroke="#2b1a11" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <circle cx="-7" cy="-3" r="2.5" fill="#2b1a11" />
              <circle cx="7" cy="-3" r="2.5" fill="#2b1a11" />
              <circle cx="-4" cy="-8" r="1.8" fill="#2b1a11" />
              <circle cx="4" cy="-8" r="1.8" fill="#2b1a11" />
              <line x1="-15" y1="2" x2="-20" y2="4" stroke="#2b1a11" strokeWidth="2" strokeLinecap="round" />
              <line x1="15" y1="2" x2="20" y2="4" stroke="#2b1a11" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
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
              href="https://drive.google.com/file/d/1mad7bPZ2zotKi3_ZUedi-egCv6CWZ3T1/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-all text-[13px] lg:text-[14px] font-medium tracking-tight drop-shadow-sm hover:translate-x-1"
            >
              <span className="underline decoration-white/30 group-hover:decoration-white">
                resume
              </span>
              <FileText className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity" />
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-all text-[13px] lg:text-[14px] font-medium tracking-tight drop-shadow-sm hover:translate-x-1"
            >
              <span className="underline decoration-white/30 group-hover:decoration-white">
                instagram
              </span>
              <Instagram className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity" />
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
              left: '72.8%',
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
      <div className="block md:hidden">
        {/* Banner header showing the illustration */}
        <div className="relative w-full aspect-[1440/500] max-h-[220px] overflow-hidden">
          <svg
            viewBox="0 0 1440 380"
            className="w-full h-full object-cover object-bottom"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect x="0" y="0" width="1440" height="380" fill="#f7eedc" />
            <path
              d="M 0,140 Q 60,135 120,138 T 240,142 Q 320,130 400,135 T 560,132 Q 680,144 780,136 T 960,140 C 970,140 985,150 990,190 C 995,245 1075,255 1105,245 C 1135,235 1145,190 1150,145 Q 1220,140 1300,138 T 1440,135 L 1440,380 L 0,380 Z"
              fill="#159894"
            />
            <path
              d="M 0,118 L 120,111 L 245,108 L 380,108 L 520,105 L 640,108 L 800,114 Q 920,116 960,122 C 972,125 982,150 985,190 C 990,248 1070,258 1105,248 C 1140,238 1150,185 1155,135 L 1240,110 L 1440,108 L 1440,135 Q 1220,140 1110,238 C 1075,250 998,242 990,192 C 985,152 960,140 780,136 T 400,135 Q 240,142 0,140 Z"
              fill="#2b1a11"
            />
            {/* Simplified badge for mobile header */}
            <g transform="translate(1048, 185)">
              <circle cx="0" cy="0" r="70" fill="#f4ead5" stroke="#2b1a11" strokeWidth="4" />
              <circle cx="0" cy="0" r="60" fill="#148e8a" stroke="#ffffff" strokeWidth="3" />
              <circle cx="0" cy="0" r="48" fill="#361f14" stroke="#fed44a" strokeWidth="2" />
              <text x="0" y="5" fontSize="15" fontWeight="900" fill="#ffffff" textAnchor="middle">
                WAHDA
              </text>
            </g>
          </svg>
        </div>

        {/* Mobile Content Area */}
        <div className="bg-[#1c91d9] px-6 py-8 flex flex-col items-center text-center space-y-6">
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
              href="https://drive.google.com/file/d/1mad7bPZ2zotKi3_ZUedi-egCv6CWZ3T1/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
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
