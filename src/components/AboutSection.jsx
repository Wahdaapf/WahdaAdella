import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profileImg from "@/assets/profile.jpeg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const skillCategories = [
    {
      title: "Backend Development",
      skills: [
        { name: "Laravel", level: "Advanced" },
        { name: "AdonisJS", level: "Intermediate" },
        { name: "Express.js", level: "Intermediate" },
        { name: "REST API Design", level: "Intermediate" }
      ]
    },
    {
      title: "Databases & Cloud",
      skills: [
        { name: "PostgreSQL", level: "Intermediate" },
        { name: "MySQL / MongoDB", level: "Advanced" },
        { name: "Firebase", level: "Advanced" }
      ]
    }
  ];

  return (
    <section id="about" className="relative py-24 md:py-48 overflow-hidden" ref={ref}>
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none opacity-50" />
      <div className="absolute top-1/4 right-0 w-48 h-48 md:w-64 md:h-64 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none opacity-50" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-24 items-center">

          {/* Left Side: Photo & Stats */}
          <div className="relative mb-24 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              {/* Profile Image Frame */}
              <div className="relative w-full max-w-[340px] md:max-w-md mx-auto aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group border border-white/5 shadow-2xl">
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ocean-deep/90 to-transparent z-10" />
                <motion.img
                  src={profileImg}
                  alt="Wahda Adella"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000"
                />

                {/* Floating Tags - Moved to TOP for mobile to avoid overlap */}
                <div className="absolute top-6 left-6 right-6 md:top-auto md:bottom-10 md:left-10 md:right-10 z-20 flex flex-wrap gap-2 md:gap-3">
                  {["Creative", "Problem Solver"].map(tag => (
                    <span key={tag} className="px-3 md:px-4 py-1.5 md:py-2 rounded-full glass-card text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-white/90 shadow-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Background Geometric Decoration */}
              <motion.div
                style={{ rotate }}
                className="absolute -top-4 -left-4 md:-top-12 md:-left-12 w-24 h-24 md:w-48 md:h-48 border border-primary/20 rounded-full border-dashed -z-10"
              />
            </motion.div>

            {/* Experience Stats Card - Lowered and adjusted for mobile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-12 -left-2 md:-bottom-12 md:left-0 z-20 glass-card p-6 md:p-8 rounded-[1.5rem] md:rounded-3xl shadow-2xl"
            >
              <div className="text-3xl md:text-5xl font-bold text-gradient-coral mb-0.5 md:mb-1">3</div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold leading-tight">Years of<br />Experience</div>
            </motion.div>
          </div>

          {/* Right Side: Bio & Skills */}
          <div className="space-y-10 md:space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-10 md:w-12 bg-primary" />
                <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-coral font-bold">Biography</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold font-heading leading-tight mb-6 md:mb-8 text-white">
                Building Digital <br className="hidden md:block" />
                <span className="text-gradient-ocean">Foundations</span>
              </h2>
              <div className="space-y-6 text-base md:text-lg text-muted-foreground/90 leading-relaxed font-light">
                <p>
                  I am <span className="text-white font-medium italic">Wahda Adella Putri Febriana</span>, a Backend Developer focused on building scalable APIs and reliable backend systems
                </p>
                <p>
                  With expertise in <span className="text-coral font-medium">Laravel, AdonisJS, and Firebase</span>, I work on translating business needs into efficient and maintainable backend solutions.
                </p>
              </div>
            </motion.div>

            {/* Skill Blocks */}
            <div className="space-y-8 md:space-y-10">
              {skillCategories.map((cat, idx) => (
                <div key={cat.title} className="space-y-4 md:space-y-6">
                  <h4 className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">{cat.title}</h4>
                  <div className="grid grid-cols-2 gap-x-6 md:gap-x-12 gap-y-6">
                    {cat.skills.map((skill, sIdx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6 + (idx * 0.2) + (sIdx * 0.1) }}
                      >
                        <div className="flex justify-between items-center mb-2.5 md:mb-3">
                          <span className="text-xs md:text-sm font-medium text-white/80">{skill.name}</span>
                          <span className="text-[9px] md:text-[10px] text-coral">{skill.level}</span>
                        </div>
                        <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={inView ? { width: skill.level == 'Advanced' ? `95%` : `80%` } : {}}
                            transition={{ duration: 1.5, delay: 0.8 }}
                            className="h-full bg-gradient-to-r from-primary to-ocean-light"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
