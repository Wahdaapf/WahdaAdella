import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [direction, setDirection] = useState(1);
    const [isInitialLoad, setIsInitialLoad] = useState(true);


    const sections = [
        { id: "hero", component: HeroSection },
        { id: "about", component: AboutSection },
        { id: "skills", component: SkillsSection },
        { id: "contact", component: ContactSection },
    ];

    useEffect(() => {
        const handleWheel = (e) => {
            if (isAnimating) return;
            if (Math.abs(e.deltaY) < 30) return;

            if (e.deltaY > 0 && activeIndex < sections.length - 1) {
                setDirection(1);
                setIsAnimating(true);
                setActiveIndex(prev => prev + 1);
            } else if (e.deltaY < -30 && activeIndex > 0) {
                setDirection(-1);
                setIsAnimating(true);
                setActiveIndex(prev => prev - 1);
            }
        };

        window.addEventListener("wheel", handleWheel, { passive: false });
        return () => window.removeEventListener("wheel", handleWheel);
    }, [activeIndex, isAnimating]);

    const CurrentSection = sections[activeIndex].component;

    // Variants for directional sliding
    const variants = {
        enter: (direction) => ({
            y: direction > 0 ? "100%" : "-100%",
            opacity: 0
        }),
        center: {
            y: 0,
            opacity: 1
        },
        exit: (direction) => ({
            y: direction > 0 ? "-100%" : "100%",
            opacity: 0,
            zIndex: 0
        })
    };

    return (
        <div className="h-screen w-screen overflow-hidden bg-background relative">
            <Navbar />

            <AnimatePresence
                initial={false}
                custom={direction}
                onExitComplete={() => setIsAnimating(false)}
            >
                <motion.div
                    key={sections[activeIndex].id}
                    custom={direction}
                    variants={variants}
                    initial={isInitialLoad ? "center" : "enter"}
                    animate="center"
                    exit="exit"
                    onAnimationComplete={() => setIsInitialLoad(false)}
                    transition={{
                        y: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }, // Faster, snappier easing
                        opacity: { duration: 0.3, ease: "linear" }
                    }}
                    className="absolute inset-0 h-full w-full"
                >
                    <CurrentSection />
                </motion.div>
            </AnimatePresence>


            {/* Indicator */}
            <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
                {sections.map((_, i) => (
                    <div
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i === activeIndex ? "bg-primary scale-150" : "bg-muted-foreground/20"}`}
                    />
                ))}
            </div>

            <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.2em] uppercase text-muted-foreground/30 pointer-events-none">
                0{activeIndex + 1} / 0{sections.length}
            </footer>
        </div>
    );
};

export default Index;