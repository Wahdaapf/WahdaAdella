import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const skills = [
    { name: "UI/UX Design", icon: "🐚", level: 90 },
    { name: "React / Next.js", icon: "🪸", level: 95 },
    { name: "TypeScript", icon: "🐠", level: 88 },
    { name: "Motion Design", icon: "🦑", level: 85 },
    { name: "Figma", icon: "🐙", level: 92 },
    { name: "Tailwind CSS", icon: "Waves", level: 96 },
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
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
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
