import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-ocean.jpg";

const letterVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.8 + i * 0.04,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const AnimatedText = ({ text, className, skipAnimation }) => (
  <div className={`inline-flex flex-wrap ${className}`}>
    {text.split(" ").map((word, wordIdx) => (
      <div key={wordIdx} className="inline-flex whitespace-nowrap mr-[0.3em] overflow-hidden">
        {word.split("").map((char, i) => (
          <motion.span
            key={i}
            custom={i + (wordIdx * 5)}
            variants={letterVariants}
            initial={skipAnimation ? "visible" : "hidden"}
            animate="visible"
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </div>
    ))}
  </div>
);

const FloatingJellyfish = ({ delay, x, y, size, skipAnimation }) => (
  <motion.div
    className="absolute pointer-events-none z-0"
    style={{ left: x, top: y }}
    initial={skipAnimation ? { opacity: 0.5, scale: 1 } : { opacity: 0, scale: 0 }}
    animate={{ opacity: [0.3, 0.6, 0.3], scale: 1 }}
    transition={{ delay: skipAnimation ? 0 : delay, duration: 2, ease: "easeOut" }}
  >
    <motion.div
      animate={{
        y: [0, -40, 0],
        x: [0, 15, 0],
        rotate: [0, 8, 0],
      }}
      transition={{ duration: 10 + (skipAnimation ? 0 : delay), repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width={size} height={size * 1.5} viewBox="0 0 80 112" fill="none" className="filter drop-shadow-[0_0_15px_hsla(190,100%,70%,0.2)]">
        <ellipse cx="40" cy="35" rx="32" ry="30" fill="url(#jellyGradPremium)" opacity="0.4" />
        <ellipse cx="40" cy="35" rx="20" ry="20" fill="white" opacity="0.1" />
        <defs>
          <radialGradient id="jellyGradPremium" cx="0.5" cy="0.3">
            <stop offset="0%" stopColor="white" />
            <stop offset="60%" stopColor="hsl(190, 100%, 75%)" />
            <stop offset="100%" stopColor="hsl(345, 65%, 65%)" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  </motion.div>
);

const HeroSection = ({ skipAnimation }) => {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 25 });

  const bgX = useTransform(springX, [0, 1], [-30, 30]);
  const bgY = useTransform(springY, [0, 1], [-20, 20]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const handleMouse = (e) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Parallax */}
      <motion.div className="absolute inset-[-100px] z-0" style={{ x: bgX, y: bgY }}>
        <img
          src={heroImage}
          alt="Deep Ocean"
          className="w-full h-full object-cover brightness-[0.7] scale-110"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-transparent to-background z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/80 z-[1]" />

      {/* Jellyfish Life */}
      {mounted && (
        <div className="absolute inset-0 z-[2]">
          <FloatingJellyfish x="12%" y="15%" size={70} delay={0} skipAnimation={skipAnimation} />
          <FloatingJellyfish x="85%" y="10%" size={55} delay={2} skipAnimation={skipAnimation} />
          <FloatingJellyfish x="70%" y="60%" size={40} delay={4} skipAnimation={skipAnimation} />
          <FloatingJellyfish x="20%" y="70%" size={35} delay={1.5} skipAnimation={skipAnimation} />
        </div>
      )}

      {/* Content */}
      <div className="relative z-[10] container mx-auto px-6 md:px-12 pt-20 md:pt-0">
        <div className="max-w-5xl">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="font-heading text-sm md:text-base tracking-[0.5em] uppercase text-coral font-semibold mb-6 flex items-center gap-4"
          >
            <span className="w-12 h-[1px] bg-primary shadow-lg" />
            Backend Developer
          </motion.p>

          <h1 className="font-heading font-bold leading-[1.1] tracking-tight mb-8">
            <div className="flex flex-wrap items-center gap-x-4 md:gap-x-6">
              <AnimatedText
                text="Hi, I'm Wahda"
                className="text-[clamp(2.5rem,10vw,7rem)] text-foreground"
                skipAnimation={skipAnimation}
              />
              <div className="inline-flex items-center gap-4 md:gap-8">

                <motion.span
                  initial={skipAnimation ? { scale: 1 } : { scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    delay: 1.4,
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                  }}
                  className="relative inline-block"
                >
                  <motion.span
                    animate={{ rotate: [0, 20, 0, 20, 0] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                      ease: "easeInOut"
                    }}
                    className="inline-block text-[clamp(2.5rem,12vw,8rem)] origin-bottom-right translate-y-[-5%]"
                  >
                    👋
                  </motion.span>

                  <div className="absolute -top-2 -right-2 w-full h-full pointer-events-none opacity-40">
                    <motion.div
                      animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 1.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400 rounded-full"
                    />
                  </div>
                </motion.span>
              </div>
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="font-body text-lg md:text-2xl text-muted-foreground/80 max-w-2xl leading-relaxed mb-12"
          >
            Building <span className="text-white font-medium">scalable APIs</span> and <span className="text-white font-medium">backend systems</span> for real-world applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="flex flex-wrap gap-6"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-full bg-primary text-white font-bold text-lg shadow-[0_20px_40px_-15px_hsla(345,65%,65%,0.4)] transition-all"
            >
              Recent Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-full border-2 border-white/10 glass-card font-bold text-lg hover:border-white/30 transition-all font-heading"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
