import { motion } from "framer-motion";
import heroImage from "@/assets/hero-abstract.png";

const HeroSection = () => {
    // Basic entry animations for elements
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.05,
                duration: 0.5,
                ease: "easeOut"
            }
        })
    };

    return (
        <section className="relative h-screen overflow-hidden flex flex-col items-center justify-center bg-background">
            <div className="absolute inset-0 bg-[var(--gradient-hero)]" />

            <div className="relative z-10 flex flex-col items-center px-6">
                {/* IMAGE */}
                <motion.div
                    className="relative mb-8"
                    custom={0}
                    initial="hidden"
                    animate="visible"
                    variants={itemVariants}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] blur-[100px] opacity-25 bg-primary rounded-full" />
                    <img
                        src={heroImage}
                        alt="Hero"
                        className="w-[280px] md:w-[380px] lg:w-[440px] animate-float"
                    />
                </motion.div>

                {/* TEXT */}
                <div className="text-center space-y-4">
                    <motion.p
                        className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-primary font-heading"
                        custom={1}
                        initial="hidden"
                        animate="visible"
                        variants={itemVariants}
                    >
                        Frontend Developer
                    </motion.p>

                    <motion.h1
                        className="font-heading text-6xl md:text-8xl font-bold tracking-tight"
                        custom={2}
                        initial="hidden"
                        animate="visible"
                        variants={itemVariants}
                    >
                        <span className="text-foreground">NAMA </span>
                        <span className="text-gradient">LENGKAP</span>
                    </motion.h1>

                    <motion.div
                        className="flex flex-col items-center"
                        custom={3}
                        initial="hidden"
                        animate="visible"
                        variants={itemVariants}
                    >
                        <div className="w-px h-8 bg-primary/30 mb-4" />
                        <p className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground font-heading">
                            Generative Design · UI/UX · React
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* SCROLL INDICATOR */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20"
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <div className="w-[1px] h-10 bg-gradient-to-b from-primary to-transparent" />
            </motion.div>
        </section>
    );
};

export default HeroSection;