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
        { name: "Laravel", level: 95 },
        { name: "AdonisJS", level: 90 },
        { name: "Express.js", level: 85 },
        { name: "REST API Design", level: 96 }
      ]
    },
    {
      title: "Databases & Cloud",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "MySQL / MongoDB", level: 92 },
        { name: "Firebase", level: 94 },
        { name: "Serverless Arch", level: 85 }
      ]
    }
  ];

  return (
    <section id="about" className="relative py-32 md:py-48 overflow-hidden" ref={ref}>
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          
          {/* Left Side: Creative Photo & Stats */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              {/* Profile Image with Complex Frame */}
              <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2.5rem] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-transparent to-transparent z-10 opacity-60 group-hover:opacity-20 transition-opacity duration-700" />
                <motion.img
                  src={profileImg}
                  alt="Wahda Adella"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000"
                />
                
                {/* Floating Tags over Image */}
                <div className="absolute bottom-8 left-8 right-8 z-20 flex flex-wrap gap-3">
                  {["Creative", "Problem Solver", "Reliable"].map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-full glass-card text-[10px] uppercase tracking-widest font-bold text-white/90">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Background Geometric Decoration */}
              <motion.div
                style={{ rotate }}
                className="absolute -top-12 -left-12 w-48 h-48 border border-primary/20 rounded-full border-dashed -z-10"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 blur-[80px] -z-10" />
            </motion.div>

            {/* Exp Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-12 -left-6 md:left-0 z-20 glass-card p-8 rounded-3xl"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient-coral mb-1">3+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">Years of<br/>Experience</div>
            </motion.div>
          </div>

          {/* Right Side: Bio & Skills */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-12 bg-primary" />
                <span className="text-xs uppercase tracking-[0.4em] text-coral font-bold">Biography</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
                Building Digital <br/>
                <span className="text-gradient-ocean">Foundations</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground/90 leading-relaxed font-light">
                <p>
                  I am <span className="text-white font-medium italic">Wahda Adella Putri Febriana</span>, a Backend Developer driven by the precision of code and the logic of scalable systems. 
                </p>
                <p>
                  With expertise in <span className="text-coral font-medium">Laravel, AdonisJS, and Firebase</span>, I bridge the gap between complex business requirements and high-performance technical execution.
                </p>
              </div>
            </motion.div>

            {/* Skill Blocks */}
            <div className="space-y-8">
              {skillCategories.map((cat, idx) => (
                <div key={cat.title} className="space-y-6">
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">{cat.title}</h4>
                  <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                    {cat.skills.map((skill, sIdx) => (
                      <motion.div 
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.8 + (idx * 0.2) + (sIdx * 0.1) }}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-sm font-medium text-white/80">{skill.name}</span>
                          <span className="text-[10px] text-coral">{skill.level}%</span>
                        </div>
                        <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : {}}
                            transition={{ duration: 1.5, delay: 1 }}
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
