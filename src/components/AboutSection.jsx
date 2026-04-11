import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profileImg from "@/assets/profile.jpeg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [80, -80]);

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
        { name: "Vercel / Cloud Setup", level: 85 }
      ]
    },
    {
      title: "Frontend & Mobile",
      skills: [
        { name: "React.js", level: 80 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Flutter", level: 75 }
      ]
    }
  ];

  return (
    <section id="about" className="relative py-24 md:py-40 overflow-hidden" ref={ref}>
      {/* Floating decorative circles */}
      <motion.div
        style={{ rotate }}
        className="absolute -right-32 top-20 w-64 h-64 rounded-full border border-coral/5"
      />
      <motion.div
        style={{ y: yParallax }}
        className="absolute -left-20 bottom-20 w-40 h-40 rounded-full bg-bioluminescent/5 blur-3xl opacity-20"
      />

      <div className="container mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 60 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1px] bg-coral"
            />
            <p className="font-heading text-xs tracking-[0.3em] uppercase text-coral">About Me</p>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-bold leading-tight">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="block text-foreground"
            >
              Architecting Robust
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="block text-gradient-ocean"
            >
              Backend Systems
            </motion.span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start">
          {/* Left - Photo & Bio */}
          <div className="flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-48 h-48 md:w-64 md:h-64"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-coral/40 via-transparent to-ocean-light/40 blur-xl opacity-50" />
              <div className="relative h-full w-full rounded-3xl overflow-hidden glass-card p-1">
                <img
                  src={profileImg}
                  alt="Wahda Adella"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-12 h-12 rounded-full glass-card flex items-center justify-center text-xl shadow-xl border border-white/10"
              >
                ⚓
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="font-body text-muted-foreground leading-[1.8] text-base md:text-lg mb-6">
                I am a **Backend Developer** specialized in building scalable APIs and robust backend systems 
                using **Laravel, AdonisJS, and Firebase**.
              </p>
              <p className="font-body text-muted-foreground leading-[1.8] text-base md:text-lg mb-6">
                I have successfully delivered production-ready applications supporting **100+ active users** 
                with complex business logic and real-time synchronization.
              </p>
              <p className="font-body text-muted-foreground leading-[1.8] text-base md:text-lg">
                My core focus lies in performance optimization, efficient data management, 
                and writing clean, maintainable code.
              </p>

              {/* Floating jellyfish indicator */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="mt-12 text-6xl"
              >
                🪼
              </motion.div>
            </motion.div>
          </div>

          {/* Right - Skills Organized by Categories */}
          <div className="space-y-12">
            {skillCategories.map((cat, catIdx) => (
              <div key={cat.title} className="space-y-5">
                <h3 className="font-heading text-sm uppercase tracking-widest text-coral font-semibold">
                  {cat.title}
                </h3>
                <div className="grid gap-5">
                  {cat.skills.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: 40 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.4 + (catIdx * 0.2) + (i * 0.1) }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-heading text-sm text-foreground">
                          {skill.name}
                        </span>
                        <span className="font-heading text-xs text-coral-glow/80">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted/30 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1.5, delay: 0.8 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full"
                          style={{
                            background: "linear-gradient(90deg, hsl(345, 65%, 65%), hsl(190, 100%, 70%))",
                          }}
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
    </section>
  );
};

export default AboutSection;
