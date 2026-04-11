import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });

  const socials = [
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:wahdaadella.ba@gmail.com" },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-40 overflow-hidden" ref={ref}>
      {/* Infinite scrolling background text */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.02]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap font-heading text-[10rem] md:text-[15rem] font-bold"
        >
          <span className="pr-24">SAY HELLO ✦ SAY HELLO ✦ SAY HELLO ✦</span>
          <span className="pr-24">SAY HELLO ✦ SAY HELLO ✦ SAY HELLO ✦</span>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 60 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1px] bg-coral"
            />
            <p className="font-heading text-xs tracking-[0.3em] uppercase text-coral">Contact</p>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-foreground">Send a Message</span>
            <br />
            <span className="text-gradient-ocean">In a Bottle</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-body text-muted-foreground text-base md:text-lg leading-relaxed mb-12"
          >
            Interested in collaborating? Let's create something beautiful together.
            Send a message and let's dive into our next project.
          </motion.p>

          {/* CTA button */}
          <motion.a
            href="mailto:wahdaadella.ba@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 50px hsl(345 65% 65% / 0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="font-heading inline-flex items-center gap-3 px-10 py-5 rounded-full bg-primary text-primary-foreground font-semibold tracking-wide glow-coral text-base md:text-lg"
          >
            <Mail size={20} />
            Contact Me
            <ArrowUpRight size={18} />
          </motion.a>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex gap-3 mt-12"
          >
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 1 + i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.15, y: -3 }}
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <s.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-6 md:px-12 mt-24 pt-8 border-t border-border/20">
        <p className="font-body text-sm text-muted-foreground">
          © 2026 Portfolio. Crafted with 🪸 from the deep.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
