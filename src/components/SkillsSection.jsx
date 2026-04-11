import { motion } from "framer-motion";

const skills = [
    { name: "React", level: 90, category: "Frontend" },
    { name: "TypeScript", level: 80, category: "Frontend" },
    { name: "Tailwind CSS", level: 85, category: "Frontend" },
    { name: "Laravel", level: 70, category: "Backend" },
    { name: "UI/UX Design", level: 75, category: "Design" },
    { name: "Figma", level: 70, category: "Design" },
];

const SkillsSection = () => {
    return (
        <section id="skills" className="min-h-screen flex items-center justify-center py-32 px-6 relative">
            <motion.div
                className="container mx-auto max-w-6xl w-full"
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ amount: 0.4, once: false }}
                transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1]
                }}
            >
                <div className="grid grid-cols-12 gap-6 md:gap-8">
                    {/* Title — right-aligned for asymmetry */}
                    <motion.div
                        className="col-span-12 md:col-span-4 md:col-start-9 text-left md:text-right"
                    >
                        <p className="text-xs tracking-[0.4em] uppercase text-primary font-heading mb-2">02</p>
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Skills</h2>
                    </motion.div>

                    {/* Skills — staggered cards, broken grid placement */}
                    {skills.map((skill, i) => {
                        // Alternate column positions for broken grid effect
                        const colConfig = [
                            "col-span-12 md:col-span-4 md:col-start-1",
                            "col-span-12 md:col-span-4 md:col-start-5 md:mt-12",
                            "col-span-12 md:col-span-3 md:col-start-9 md:-mt-6",
                            "col-span-12 md:col-span-4 md:col-start-2 md:mt-4",
                            "col-span-12 md:col-span-3 md:col-start-7 md:mt-8",
                            "col-span-12 md:col-span-4 md:col-start-4 md:-mt-4",
                        ];

                        return (
                            <motion.div
                                key={skill.name}
                                className={`${colConfig[i]} group`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ amount: 0.2 }}
                                transition={{ delay: i * 0.05, duration: 0.4 }}
                            >
                                <div className="p-5 rounded-2xl bg-card/60 backdrop-blur-sm border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="font-heading font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
                                            {skill.name}
                                        </span>
                                        <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-heading mt-1">
                                            {skill.category}
                                        </span>
                                    </div>
                                    <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{ background: "var(--gradient-accent)" }}
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            viewport={{ once: false }}
                                            transition={{ duration: 0.7, delay: i * 0.05, ease: "easeOut" }}
                                        />
                                    </div>
                                    <span className="text-xs text-muted-foreground mt-2 block font-heading">{skill.level}%</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
};

export default SkillsSection;
