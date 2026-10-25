import React from 'react';

/**
 * TechIcons: 6 core tech stack slots requested by the user:
 * 1. React.js (Frontend)
 * 2. Laravel (Backend - PHP)
 * 3. NestJS / Node.js (Backend - JS/TS)
 * 4. Flutter (Mobile)
 * 5. Firebase (Cloud & database)
 * 6. MySQL (Database)
 */
export default function TechIcons({ className = "" }) {
  const icons = [
    {
      id: 'react',
      name: 'React.js',
      category: 'Frontend',
      render: () => (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#0c1e33] via-[#081524] to-[#040c14] border border-[#00d8ff]/50 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-110 group-hover:border-[#00d8ff] transition-all">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />
          <svg viewBox="-11.5 -10.23 23 20.46" className="w-5 h-5 sm:w-6 sm:h-6 text-[#61dafb]">
            <circle cx="0" cy="0" r="2.1" fill="#61dafb" />
            <g stroke="#61dafb" strokeWidth="1.1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        </div>
      )
    },
    {
      id: 'laravel',
      name: 'Laravel',
      category: 'Backend (PHP)',
      render: () => (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#2b0808] via-[#1a0404] to-[#0d0202] border border-[#ff2d20]/50 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-110 group-hover:border-[#ff2d20] transition-all">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />
          <svg viewBox="0 0 70 70" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
            <path
              d="M35 10 L58 23 L58 49 L35 62 L12 49 L12 23 Z"
              stroke="#ff2d20"
              strokeWidth="4"
              strokeLinejoin="round"
              fill="rgba(255,45,32,0.18)"
            />
            <path
              d="M35 10 L35 62 M12 23 L35 36 L58 23 M12 49 L35 36 L58 49"
              stroke="#ff2d20"
              strokeWidth="3.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )
    },
    {
      id: 'nestjs',
      name: 'NestJS / Node.js',
      category: 'Backend (JS/TS)',
      render: () => (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#280713] via-[#18030b] to-[#0c0105] border border-[#e0234e]/50 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-110 group-hover:border-[#e0234e] transition-all">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />
          <svg viewBox="0 0 256 256" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
            <path
              d="M208 88C202 80 188 80 178 86L126 120L108 92C102 83 90 81 82 88L48 116C38 124 36 138 43 148L72 192C78 201 90 203 98 196L142 160L160 188C166 197 178 199 186 192L214 168C224 160 226 146 219 136L208 88Z"
              fill="#e0234e"
            />
            <path
              d="M178 86L126 120L144 148L196 114L178 86Z"
              fill="#ffffff"
              opacity="0.4"
            />
          </svg>
        </div>
      )
    },
    {
      id: 'flutter',
      name: 'Flutter',
      category: 'Mobile',
      render: () => (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#0c1f33] via-[#071320] to-[#030910] border border-[#02569b]/50 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-110 group-hover:border-[#47c5fb] transition-all">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />
          <svg viewBox="0 0 166 202" className="w-4 h-5 sm:w-5 sm:h-6">
            <path d="M100.8 0L0 100.8l31 31L162.8 0H100.8z" fill="#47C5FB" />
            <path d="M100.8 100.8L44.8 156.8l31 31 31-31 56-56H100.8z" fill="#47C5FB" />
            <path d="M75.8 187.8l25-25 31 31-25 25z" fill="#00569E" />
            <path d="M100.8 162.8l25-25 37 37-25 25z" fill="#00B5F8" />
          </svg>
        </div>
      )
    },
    {
      id: 'firebase',
      name: 'Firebase',
      category: 'Cloud & DB',
      render: () => (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#2b1803] via-[#1a0e02] to-[#0d0701] border border-[#ffa000]/50 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-110 group-hover:border-[#ffca28] transition-all">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />
          <svg viewBox="0 0 128 128" className="w-4 h-5 sm:w-5 sm:h-6">
            <path d="M21.2 92.5l23.5-44.5c1.4-2.7 5.2-2.8 6.7-.2l13.8 24.3-44 20.4z" fill="#FFA000" />
            <path d="M71.7 40.5l-12.4-23.7c-1.5-2.9-5.6-2.9-7.1 0L21.2 92.5l50.5-52z" fill="#F57C00" />
            <path d="M71.7 40.5l26.4 50.1-66.9 1.9 40.5-52z" fill="#FFCA28" />
            <path d="M106.8 92.5L98.1 40.5c-.5-3.1-4.3-4.3-6.5-2.1L21.2 92.5l42.8 24c2.5 1.4 5.5 1.4 8 0l34.8-24z" fill="#FFA000" />
            <path d="M64 116.5c-2.5 1.4-5.5 1.4-8 0L21.2 92.5 64 116.5z" fill="#F57C00" />
          </svg>
        </div>
      )
    },
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'Database',
      render: () => (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#061c2c] via-[#03111c] to-[#01090f] border border-[#00758f]/50 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-110 group-hover:border-[#f29111] transition-all">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />
          <svg viewBox="0 0 128 128" className="w-5 h-5 sm:w-6 sm:h-6">
            <path
              d="M112.5 78.4c-3.1-2.4-7.5-3.2-11.4-2.2-6.5 1.7-11.4 7.2-12.8 13.8-.4 1.8-.4 3.7 0 5.5 1.8-.4 3.6-1.1 5.2-2 3.7-2.1 6.5-5.5 8.1-9.5 3.3.9 6.8.5 9.8-1.2.7-.4 1.3-1 1.9-1.6.4-.6.2-1.9-.8-2.8z"
              fill="#F29111"
            />
            <path
              d="M82.4 46.8c-7.2-7.5-17.5-11.8-28-11.7-8.1.1-15.9 2.9-22.3 7.8-7.7 5.9-12.9 14.6-14.7 24.2-1.5 8.1-.3 16.5 3.5 23.8 4.2 8.1 11.4 14.2 20.1 17 6.4 2.1 13.3 2.2 19.8.3 5.4-1.6 10.3-4.7 14.1-8.9 4.8-5.3 7.7-12.1 8.2-19.2.4-5.6-.9-11.3-3.7-16.1-2.3-4-5.6-7.3-9.5-9.6 1.8-3.4 4.5-6.3 7.8-8.3 4.2-2.5 9.2-3.7 14.1-3.3-2.9 1.4-5.5 3.4-7.6 5.8-1.4 1.7-1.8 1.8-1.8 1.8z"
              fill="#00758F"
            />
            <circle cx="48" cy="54" r="3.2" fill="#ffffff" />
            <path d="M42 75c6 6 18 6 24 0" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      )
    }
  ];

  return (
    <div className={`flex items-center gap-1.5 sm:gap-2.5 flex-nowrap ${className}`}>
      {icons.map((item) => (
        <div key={item.id} className="group relative cursor-pointer flex-shrink-0">
          {item.render()}

          {/* Hover Tooltip showing Skill Name & Role */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-slate-900/95 text-white text-[10px] font-medium rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30 border border-slate-700/60">
            <span className="font-bold text-sky-400">{item.name}</span>
            <span className="text-slate-400 ml-1">({item.category})</span>
          </div>
        </div>
      ))}
    </div>
  );
}
