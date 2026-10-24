import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles, Terminal, Code, Cpu } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background ambient light orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[320px] h-[320px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Status availability badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-medium text-slate-300 shadow-sm backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>{profileData.contact.availability}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-semibold tracking-wider uppercase text-purple-400">
                Halo, Selamat Datang!
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400">{profileData.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-slate-300">
                {profileData.role}
              </p>
            </div>

            {/* Short Description */}
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {profileData.headline} {profileData.shortBio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-[length:200%_auto] hover:bg-[position:right_center] text-white shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Lihat Proyek</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-600 shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Hubungi Saya</span>
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Ringkasan Profil</span>
              </a>
            </div>

            {/* Quick Metrics / Stats Bar */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center lg:text-left">
              {profileData.about.highlights.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 rounded-3xl blur-xl opacity-30 animate-pulse-slow" />

              {/* Central Code Card Mockup */}
              <div className="relative rounded-2xl bg-[#111726]/90 border border-slate-700/80 p-6 shadow-2xl backdrop-blur-xl space-y-4">
                {/* Window header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <Terminal className="w-3.5 h-3.5 text-purple-400" />
                    <span>DeveloperProfile.jsx</span>
                  </div>
                  <div className="w-8" />
                </div>

                {/* Code snippets */}
                <div className="space-y-2 text-xs font-mono text-slate-300 leading-relaxed">
                  <div>
                    <span className="text-purple-400">const</span> developer = &#123;
                  </div>
                  <div className="pl-4">
                    name: <span className="text-emerald-300">&quot;Wahda Adella&quot;</span>,
                  </div>
                  <div className="pl-4">
                    role: <span className="text-emerald-300">&quot;Frontend Developer&quot;</span>,
                  </div>
                  <div className="pl-4">
                    stack: [
                    <span className="text-cyan-300">&quot;React&quot;</span>,{' '}
                    <span className="text-cyan-300">&quot;Tailwind&quot;</span>,{' '}
                    <span className="text-cyan-300">&quot;Vite&quot;</span>
                    ],
                  </div>
                  <div className="pl-4">
                    passionate: <span className="text-amber-400">true</span>,
                  </div>
                  <div className="pl-4">
                    responsive: <span className="text-amber-400">true</span>,
                  </div>
                  <div className="pl-4">
                    getInTouch: () =&gt; <span className="text-purple-400">window</span>.open(<span className="text-emerald-300">&quot;mailto:...&quot;</span>)
                  </div>
                  <div>&#125;;</div>
                </div>

                {/* Interactive Status Footer */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ready to collaborate</span>
                  </div>
                  <span className="text-slate-500 font-mono">UTF-8 • React 18</span>
                </div>
              </div>

              {/* Floating tech badge 1: React */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-700 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-semibold text-cyan-300"
              >
                <Code className="w-4 h-4 text-cyan-400" />
                <span>React.js</span>
              </motion.div>

              {/* Floating tech badge 2: Tailwind */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-5 -left-4 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-700 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-semibold text-purple-300"
              >
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>Tailwind CSS</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
