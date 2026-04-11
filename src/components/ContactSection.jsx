import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";

const contacts = [
    { icon: Mail, label: "Email", value: "email@example.com", href: "mailto:email@example.com" },
    { icon: Github, label: "GitHub", value: "github.com/username", href: "https://github.com/username" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/username", href: "https://linkedin.com/in/username" },
];

const ContactSection = () => {
    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-32 px-6 relative">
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
                    {/* Label */}
                    <motion.div
                        className="col-span-12 md:col-span-3"
                    >
                        <p className="text-xs tracking-[0.4em] uppercase text-primary font-heading mb-2">03</p>
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Kontak</h2>
                    </motion.div>

                    {/* CTA text — shifted */}
                    <motion.div
                        className="col-span-12 md:col-span-5 md:col-start-4 md:mt-8"
                    >
                        <h3 className="font-heading text-3xl md:text-5xl font-bold text-foreground leading-tight mb-4">
                            Mari <span className="text-gradient">Terhubung</span>
                        </h3>
                        <p className="text-muted-foreground text-base">
                            Tertarik berkolaborasi atau ingin berdiskusi? Jangan ragu untuk menghubungi saya.
                        </p>
                    </motion.div>

                    {/* Contact links — overlapping column */}
                    <motion.div
                        className="col-span-12 md:col-span-4 md:col-start-9 md:-mt-4 space-y-3"
                    >
                        {contacts.map(({ icon: Icon, label, value, href }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl bg-card/60 border border-border hover:border-primary/40 transition-all group"
                            >
                                <Icon className="w-4 h-4 text-primary shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-heading block">{label}</span>
                                    <span className="text-foreground text-sm truncate block">{value}</span>
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                            </a>
                        ))}
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default ContactSection;
