import React from 'react';
import { motion } from 'framer-motion';
import { User, Heart, Target, Layers, Compass, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profile';

const pillars = [
  {
    icon: Layers,
    title: "Modular & Clean Architecture",
    desc: "Applying clean code principles, scalable RESTful API designs, and reusable components for maintainability and scalability.",
    color: "from-purple-500/20 to-purple-500/5",
    border: "group-hover:border-purple-500/40",
    iconColor: "text-purple-400"
  },
  {
    icon: Target,
    title: "Performance & Scalability",
    desc: "Prioritizing fast execution speeds, optimized database queries, secure authentication, and robust cloud deployments.",
    color: "from-cyan-500/20 to-cyan-500/5",
    border: "group-hover:border-cyan-500/40",
    iconColor: "text-cyan-400"
  },
  {
    icon: Heart,
    title: "User-Centric Fullstack Design",
    desc: "Ensuring smooth navigation, responsive mobile-first UI layouts, and intuitive digital experiences across all devices.",
    color: "from-pink-500/20 to-pink-500/5",
    border: "group-hover:border-pink-500/40",
    iconColor: "text-pink-400"
  },
  {
    icon: Compass,
    title: "Adaptive & Continuous Learner",
    desc: "Constantly exploring modern backend and frontend ecosystems, new frameworks, and industry software best practices.",
    color: "from-amber-500/20 to-amber-500/5",
    border: "group-hover:border-amber-500/40",
    iconColor: "text-amber-400"
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-300">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Profile Overview & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Professional Journey</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Get to know my dedication, technical philosophies, and drive to build scalable software solutions.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Biography */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="glass-card rounded-2xl p-7 sm:p-8 space-y-5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" />
                Transforming Ideas Into Robust Digital Realities
              </h3>

              {profileData.about.paragraphs.map((p, index) => (
                <p key={index} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {p}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-slate-400">
                  Core Focus & Specializations
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Fullstack Web & API Architecture</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Frontend Engineering (React, Tailwind)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Backend Systems (NestJS, Laravel)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Relational & NoSQL Databases</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Pillars of Work */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`group glass-card rounded-2xl p-6 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.border}`}
                >
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 border border-white/5`}>
                    <Icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>
                  <h4 className="text-base font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
