import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-ocean.jpg";

const letterVariants = {
  hidden: { y: 100, opacity: 0, rotateX: -90 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: 0.8 + i * 0.04,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const AnimatedText = ({ text, className, skipAnimation }) => (
  <span className={`inline-flex overflow-hidden ${className}`}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        custom={i}
        variants={letterVariants}
        initial={skipAnimation ? "visible" : "hidden"}
        animate="visible"
        className="inline-block"
        style={{ perspective: 500 }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const FloatingJellyfish = ({ delay, x, y, size, skipAnimation }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y }}
    initial={skipAnimation ? { opacity: 0.5, scale: 1 } : { opacity: 0, scale: 0 }}
    animate={{ opacity: [0.5, 0.7, 0.5, 0.7, 0.5], scale: 1 }}
    transition={{ delay: skipAnimation ? 0 : delay, duration: 2, ease: "easeOut" }}
  >
    <motion.div
      animate={{
        y: [0, -30, 5, -20, 0],
        x: [0, 10, -5, 15, 0],
        rotate: [0, 5, -3, 8, 0],
      }}
      transition={{ duration: 8 + (skipAnimation ? 0 : delay), repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width={size} height={size * 1.4} viewBox="0 0 80 112" fill="none">
        {/* Bell */}
        <ellipse cx="40" cy="35" rx="30" ry="30" fill="url(#jellyGrad)" opacity="0.6" />
        <ellipse cx="40" cy="35" rx="20" ry="20" fill="url(#jellyInner)" opacity="0.3" />
        {/* Tentacles */}
        {[20, 30, 40, 50, 60].map((tx, i) => (
          <motion.path
            key={i}
            d={`M${tx},60 Q${tx + (i % 2 === 0 ? 8 : -8)},80 ${tx},100`}
            stroke="url(#jellyGrad)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.5"
            animate={{
              d: [
                `M${tx},60 Q${tx + 8},80 ${tx},100`,
                `M${tx},60 Q${tx - 8},85 ${tx + 3},105`,
                `M${tx},60 Q${tx + 12},78 ${tx - 2},98`,
                `M${tx},60 Q${tx + 8},80 ${tx},100`,
              ],
            }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <defs>
          <radialGradient id="jellyGrad" cx="0.5" cy="0.3">
            <stop offset="0%" stopColor="hsl(345, 65%, 75%)" />
            <stop offset="100%" stopColor="hsl(190, 100%, 70%)" stopOpacity="0.3" />
          </radialGradient>
          <radialGradient id="jellyInner" cx="0.5" cy="0.4">
            <stop offset="0%" stopColor="hsl(345, 50%, 85%)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  </motion.div>
);

const HeroSection = ({ skipAnimation }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const bgX = useTransform(springX, [0, 1], [-20, 20]);
  const bgY = useTransform(springY, [0, 1], [-15, 15]);
  const floatX = useTransform(springX, [0, 1], [30, -30]);
  const floatY = useTransform(springY, [0, 1], [20, -20]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const handleMouse = (e) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-[-40px]" style={{ x: bgX, y: bgY }}>
        <img
          src={heroImage}
          alt="Underwater ocean scene"
          width={1920}
          height={1080}
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

      {/* Animated light rays */}
      <motion.div
        className="absolute top-0 left-1/3 w-[2px] h-full origin-top"
        style={{
          background: "linear-gradient(180deg, hsl(345 65% 65% / 0.15), transparent 60%)",
        }}
        animate={{ scaleY: skipAnimation ? 1 : [0, 1], opacity: skipAnimation ? 1 : [0, 1] }}
        transition={{ delay: skipAnimation ? 0 : 1.5, duration: 2, ease: "easeOut" }}
      />
      <motion.div
        className="absolute top-0 right-[40%] w-[1px] h-[70%] origin-top"
        style={{
          background: "linear-gradient(180deg, hsl(190 100% 70% / 0.1), transparent 70%)",
        }}
        animate={{ scaleY: skipAnimation ? 1 : [0, 1], opacity: skipAnimation ? 1 : [0, 1] }}
        transition={{ delay: skipAnimation ? 0 : 2, duration: 2.5, ease: "easeOut" }}
      />

      {/* Floating jellyfish - Increased population */}
      {mounted && (
        <>
          <FloatingJellyfish skipAnimation={skipAnimation} delay={1} x="8%" y="15%" size={60} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={1.8} x="80%" y="20%" size={45} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={2.5} x="65%" y="55%" size={35} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={3} x="15%" y="60%" size={28} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={1.4} x="20%" y="30%" size={40} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={2.2} x="85%" y="65%" size={32} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={3.5} x="45%" y="10%" size={25} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={4.2} x="70%" y="75%" size={50} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={0.5} x="90%" y="40%" size={20} />
          <FloatingJellyfish skipAnimation={skipAnimation} delay={5} x="5%" y="80%" size={45} />
        </>
      )}

      {/* Mouse-following glow orb */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          x: floatX,
          y: floatY,
          background: "radial-gradient(circle, hsl(345 65% 65% / 0.08) 0%, transparent 70%)",
          left: "calc(50% - 150px)",
          top: "calc(50% - 150px)",
        }}
      />

      {/* Main content - asymmetric layout */}
      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-start max-w-4xl">
          {/* Small intro line */}
          <motion.div
            initial={{ width: skipAnimation ? "80px" : 0 }}
            animate={{ width: "80px" }}
            transition={{ delay: skipAnimation ? 0 : 0.3, duration: 0.8, ease: "easeOut" }}
            className="h-[2px] bg-gradient-to-r from-coral to-coral-glow mb-6"
          />

          <motion.p
            initial={{ opacity: skipAnimation ? 1 : 0, x: skipAnimation ? 0 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: skipAnimation ? 0 : 0.5, duration: 0.6 }}
            className="font-heading text-xs md:text-sm tracking-[0.4em] uppercase text-coral-soft mb-4"
          >
            Backend Developer
          </motion.p>

          {/* Giant creative title */}
          <div className="mb-8">
            <div className="overflow-hidden">
              <h1 className="font-heading text-[clamp(1rem,8vw,6rem)] font-bold leading-[0.9] tracking-tight">
                <AnimatedText skipAnimation={skipAnimation} text="Wahda" className="text-gradient-coral" />
              </h1>
            </div>
            <div className="overflow-hidden flex items-end gap-4 md:gap-6">
              <h1 className="font-heading text-[clamp(1rem,8vw,6rem)] font-bold leading-[0.9] tracking-tight">
                <AnimatedText skipAnimation={skipAnimation} text="Wahda Adella" className="text-foreground" />
              </h1>
              <motion.span
                initial={{ opacity: skipAnimation ? 1 : 0, scale: skipAnimation ? 1 : 0, rotate: skipAnimation ? 0 : -180 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: skipAnimation ? 0 : 1.8, duration: 0.8, type: "spring" }}
                className="text-4xl md:text-6xl mb-2 md:mb-4 inline-block"
              >
                🪼
              </motion.span>
            </div>
            <div className="overflow-hidden mt-1">
              <motion.p
                initial={{ y: skipAnimation ? 0 : 60, opacity: skipAnimation ? 1 : 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: skipAnimation ? 0 : 1.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading text-lg md:text-2xl text-muted-foreground font-light italic ml-1"
              >
                architecting the ocean of <span className="text-gradient-ocean font-medium not-italic">backend systems</span>
              </motion.p>
            </div>
          </div>

          {/* Description with stagger */}
          <motion.p
            initial={{ opacity: skipAnimation ? 1 : 0, y: skipAnimation ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: skipAnimation ? 0 : 1.8, duration: 0.6 }}
            className="font-body text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed mb-10"
          >
            Developing scalable APIs and robust backend logic with Laravel, AdonisJS, and Firebase —
            where performance meets clean code.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: skipAnimation ? 1 : 0, y: skipAnimation ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: skipAnimation ? 0 : 2.1, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px hsl(345 65% 65% / 0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="font-heading inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-sm tracking-wide glow-coral"
            >
              Explore My Work
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, borderColor: "hsl(345, 65%, 65%)" }}
              whileTap={{ scale: 0.97 }}
              className="font-heading inline-flex items-center justify-center px-8 py-4 rounded-full border border-border text-foreground font-semibold text-sm tracking-wide"
            >
              Say Hello
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Side vertical text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2"
      >
        <p
          className="font-heading text-xs tracking-[0.5em] uppercase text-coral-soft"
          style={{ writingMode: "vertical-lr" }}
        >
          Scroll to explore the depths
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-heading text-[10px] uppercase tracking-widest text-muted-foreground">Dive</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-coral to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
