import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#cce4dc] bg-[#e4f2ec] py-8 relative select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Brand & copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-[#56c6a9] flex items-center justify-center text-white shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="font-bold text-[#1f3d32] text-sm sm:text-base">
                {profileData.name}
              </span>
            </div>
            <span className="hidden sm:inline text-[#8aa99f]">|</span>
            <p className="text-xs text-[#527568]">
              © {currentYear} {profileData.name}. All rights reserved.
            </p>
          </div>

          {/* Quick links & Back to top button */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-[#527568]">
              <span>Crafted with</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline-block" />
              <span>for modern web experiences</span>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white border border-[#b8d6cb] text-[#335348] hover:text-slate-900 hover:bg-[#d8ece4] transition-all flex items-center justify-center group shadow-2xs hover:scale-105 active:scale-95"
              title="Back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
