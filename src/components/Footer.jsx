import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#070a10] py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-base">
                {profileData.name}
              </span>
            </div>
            <span className="hidden sm:inline text-slate-600">|</span>
            <p className="text-xs text-slate-400">
              © {currentYear} {profileData.name}. Hak Cipta Dilindungi. Dibuat dengan React.js, Tailwind CSS, dan Animasi.
            </p>
          </div>

          {/* Quick links & Back to top button */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <span>Dirancang dengan</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline-block" />
              <span>untuk pengalaman web terbaik</span>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-purple-500/50 hover:bg-slate-800 transition-all flex items-center justify-center group"
              title="Kembali ke atas"
              aria-label="Kembali ke atas"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
