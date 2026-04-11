import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profileImg from "@/assets/profile.jpeg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const skills = [
    { name: "UI/UX Design", icon: "🐚", level: 90 },
    { name: "React / Next.js", icon: "🪸", level: 95 },
    { name: "TypeScript", icon: "🐠", level: 88 },
    { name: "Motion Design", icon: "🦑", level: 85 },
    { name: "Figma", icon: "🐙", level: 92 },
    { name: "Tailwind CSS", icon: "🌊", level: 96 },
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
        className="absolute -left-20 bottom-20 w-40 h-40 rounded-full bg-bioluminescent/5 blur-3xl"
      />

      <div className="container mx-auto px-6 md:px-12">
        {/* Section header - creative */}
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
              Swimming Through
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="block text-gradient-ocean"
            >
              Creativity
            </motion.span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 items-start">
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
                  alt="Profile"
                  className="w-full h-full object-cover rounded-2xl grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              
              {/* Decorative small "bubble" icon */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-12 h-12 rounded-full glass-card flex items-center justify-center text-xl"
              >
                ⚓
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="font-body text-muted-foreground leading-[1.8] text-base md:text-lg mb-8">
                Saya adalah seorang creative developer yang terinspirasi oleh keindahan lautan.
                Seperti arus laut yang mengalir dengan elegan, saya merancang pengalaman digital
                yang immersive dan memukau.
              </p>
              <p className="font-body text-muted-foreground leading-[1.8] text-base md:text-lg">
                Setiap project adalah petualangan baru di kedalaman kreativitas.
                Menggabungkan estetika visual yang kuat dengan code yang bersih dan performant.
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

          {/* Right - Skills with creative bars */}
          <div className="space-y-5">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-heading text-sm text-foreground flex items-center gap-2">
                    <span className="text-lg group-hover:animate-float inline-block">{skill.icon}</span>
                    {skill.name}
                  </span>
                  <span className="font-heading text-xs text-coral">{skill.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.8 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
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
      </div>
    </section>
  );
};

export default AboutSection;
