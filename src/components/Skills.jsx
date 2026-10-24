import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wrench, 
  Code2, 
  FileCode, 
  Layout, 
  Palette, 
  Sparkles, 
  Activity, 
  Zap, 
  GitBranch, 
  Package, 
  Terminal, 
  Globe, 
  Cloud, 
  Smartphone, 
  Figma, 
  Eye, 
  Gauge, 
  CheckCircle2, 
  Layers 
} from 'lucide-react';
import { skillCategories, allSkillsList } from '../data/skills';

// Map icon name strings to Lucide components
const iconMap = {
  Code2,
  FileCode,
  Layout,
  Palette,
  Sparkles,
  Activity,
  Zap,
  GitBranch,
  Package,
  Terminal,
  Globe,
  Cloud,
  Smartphone,
  Figma,
  Eye,
  Gauge,
  CheckCircle2,
  Layers,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    activeTab === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-slate-900/60">
      {/* Ambient background light */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-300">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Skills &amp; Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technologies &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Mastered Tools</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Technologies, frameworks, databases, and deployment tools I utilize daily to build robust fullstack software.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            const label = tab === 'All' ? 'All Categories' : tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/25 scale-105'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Skill Groups */}
        <div className="space-y-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              {filteredCategories.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-4">
                  {activeTab === 'All' && (
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-white tracking-wide">
                        {group.category}
                      </h3>
                      <div className="flex-1 h-px bg-slate-800" />
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                    {group.skills.map((skill, skillIdx) => {
                      const IconComponent = iconMap[skill.icon] || Code2;
                      return (
                        <div
                          key={skillIdx}
                          className="group glass-card rounded-xl p-4 border border-slate-800/80 hover:border-purple-500/40 hover:bg-slate-900/80 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col items-center text-center justify-between"
                        >
                          <div className="w-10 h-10 rounded-lg bg-slate-800/70 group-hover:bg-purple-600/20 text-purple-400 group-hover:text-purple-300 flex items-center justify-center transition-colors mb-3">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white mb-2 line-clamp-2">
                            {skill.name}
                          </span>
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800/80 text-slate-400 border border-slate-700/60">
                            {skill.level}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Skills Pill Cloud */}
        <div className="mt-16 p-6 rounded-2xl glass-card border border-slate-800/80 text-center">
          <p className="text-xs font-semibold tracking-wider uppercase text-slate-400 mb-4">
            Tech Stack Keywords &amp; Core Competencies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {allSkillsList.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
              >
                #{skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
