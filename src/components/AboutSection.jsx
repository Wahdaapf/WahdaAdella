import { motion } from "framer-motion";

const info = [
    { label: "Nama", value: "Nama Lengkap" },
    { label: "Studi", value: "D4 Teknik Informatika" },
    { label: "Fokus", value: "Frontend Dev" },
    { label: "Lokasi", value: "Indonesia" },
];

const AboutSection = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden py-32 px-6">
            {/* Decorative vertical line */}
            <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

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

                    {/* ── Section label ── cols 1-3 */}
                    <motion.div
                        className="col-span-12 md:col-span-3"
                    >
                        <p className="text-xs tracking-[0.4em] uppercase text-primary font-heading mb-2">
                            01
                        </p>
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                            About
                        </h2>
                    </motion.div>

                    {/* ── Bio text ── cols 5-9, offset down */}
                    <motion.div
                        className="col-span-12 md:col-span-5 md:col-start-5 md:mt-16"
                    >
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Saya mahasiswa D4 Teknik Informatika yang memiliki passion kuat dalam
                            pengembangan web modern. Fokus utama saya adalah membangun antarmuka
                            pengguna yang indah, responsif, and performant.
                        </p>
                        <p className="text-muted-foreground text-lg leading-relaxed mt-4">
                            Selain frontend, saya juga tertarik dengan UI/UX design dan selalu
                            berusaha menciptakan pengalaman digital yang bermakna.
                        </p>
                    </motion.div>

                    {/* ── Info card ── cols 10-12, slightly offset up */}
                    <motion.div
                        className="col-span-12 md:col-span-3 md:col-start-10 md:-mt-8"
                    >
                        <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
                            {info.map((item) => (
                                <div key={item.label}>
                                    <span className="text-[10px] tracking-[0.2em] uppercase text-primary font-heading">
                                        {item.label}
                                    </span>
                                    <p className="text-foreground text-sm font-medium">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
};

export default AboutSection;
