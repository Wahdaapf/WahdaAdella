import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? "py-4" : "py-8"}`}>
      <div className="container mx-auto px-6 md:px-12">
        <div className={`relative flex items-center justify-between px-8 py-4 rounded-full transition-all duration-500 ${scrolled ? "glass-card scale-[0.98]" : "bg-transparent"}`}>
          <a href="#home" className="font-heading text-xl font-bold tracking-tighter flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs shadow-lg group-hover:rotate-12 transition-transform">W</span>
            <span className="text-gradient-coral">Portfolio</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 hover:text-primary transition-all relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all group-hover:w-full" />
              </a>
            ))}
            <a 
              href="#contact" 
              className="px-6 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              Hire Me
            </a>
          </div>

          <button
            className="md:hidden text-foreground w-10 h-10 flex items-center justify-center rounded-full glass-card"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 md:hidden glass-card rounded-3xl overflow-hidden p-8"
          >
            <div className="flex flex-col gap-8 items-center">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-heading text-sm font-bold uppercase tracking-widest text-white/70 hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
