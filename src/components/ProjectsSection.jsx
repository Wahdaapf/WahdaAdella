import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Showroom Management System",
    description: "A showroom management system used by 100+ users with role-based access (admin, unit, repair).",
    tags: ["Firebase", "Firestore", "React", "Serverless"],
    emoji: "🚗",
    gradient: "from-coral/20 to-coral-glow/10",
    accent: "coral",
    url: "https://bintang-mobil-sidoarjo-katalog.vercel.app/",
  },
  {
    title: "Cinema Web Application",
    description: "A cinema web application built with React and AdonisJS, integrated with SQL database for scheduling and booking.",
    tags: ["React", "AdonisJS", "SQL", "Tailwind"],
    emoji: "🎬",
    gradient: "from-ocean-light/20 to-bioluminescent/10",
    accent: "ocean",
  },
  {
    title: "School Management System",
    description: "Developed backend features and REST APIs using Laravel for a school management system.",
    tags: ["Laravel", "REST API", "Frontend Support"],
    emoji: "🏫",
    gradient: "from-coral-soft/20 to-coral/10",
    accent: "coral",
  }
];

const ProjectCard = ({
  project,
  index,
  inView,
}) => {
  const [hovered, setHovered] = useState(false);
  const isOcean = project.accent === "ocean";

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.2 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onTapStart={() => setHovered(true)}
      onTap={() => setTimeout(() => setHovered(false), 500)}
      className={`group relative ${project.url ? "cursor-pointer" : "cursor-default"}`}
    >
      <motion.div
        className={`relative glass-card rounded-[2.5rem] p-8 md:p-12 overflow-hidden bg-gradient-to-br ${project.gradient} transition-all duration-500`}
        whileHover={{
          y: -12,
          boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6)",
          borderColor: "rgba(255,255,255,0.2)"
        }}
        whileTap={{ scale: 0.98, y: -4 }}
        onClick={() => project.url && window.open(project.url, "_blank", "noopener,noreferrer")}
      >
        {/* Background glow on hover/tap */}
        <motion.div
          className="absolute inset-0 opacity-0"
          animate={{ opacity: hovered ? 1 : 0 }}
          style={{
            background: isOcean
              ? "radial-gradient(circle at 80% 80%, hsl(190 100% 70% / 0.15), transparent 60%)"
              : "radial-gradient(circle at 80% 80%, hsl(345 65% 65% / 0.15), transparent 60%)",
          }}
        />

        {/* Number */}
        <motion.span
          className="font-heading text-7xl md:text-8xl font-bold absolute -top-2 -right-2 opacity-[0.04] select-none text-foreground"
          animate={{ scale: hovered ? 1.1 : 1, opacity: hovered ? 0.08 : 0.04 }}
          transition={{ duration: 0.3 }}
        >
          0{index + 1}
        </motion.span>

        {/* Emoji */}
        <motion.span
          className="text-4xl md:text-5xl block mb-6"
          animate={hovered ? { scale: 1.2, rotate: [0, 10, -10, 0] } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.5 }}
        >
          {project.emoji}
        </motion.span>

        <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-3 relative z-10 transition-colors group-hover:text-white">
          {project.title}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 relative z-10">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6 relative z-10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-heading text-[10px] px-3 py-1 rounded-full bg-white/5 text-muted-foreground border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link indicator */}
        {project.url && (
          <motion.div
            className="flex items-center gap-2 relative z-10"
            animate={{ x: hovered ? 8 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <span
              className={`font-heading text-xs uppercase tracking-widest font-bold ${isOcean ? "text-ocean-light" : "text-coral"
                }`}
            >
              Explore
            </span>
            <ArrowRight size={14} className={isOcean ? "text-ocean-light" : "text-coral"} />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <section id="projects" className="relative py-24 md:py-40 overflow-hidden" ref={ref}>
      {/* Infinite scrolling background text */}
      <div className="absolute top-8 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.02]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap font-heading text-[10rem] md:text-[18rem] font-bold"
        >
          <span className="pr-20">PROJECTS ✦ PROJECTS ✦ PROJECTS ✦ PROJECTS ✦</span>
          <span className="pr-20">PROJECTS ✦ PROJECTS ✦ PROJECTS ✦ PROJECTS ✦</span>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 60 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1px] bg-coral"
            />
            <p className="font-heading text-xs tracking-[0.3em] uppercase text-coral">Portfolio</p>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-bold leading-tight">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="block text-white"
            >
              Treasures From
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="block text-gradient-coral"
            >
              The Deep
            </motion.span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-8 md:space-y-12">
            {projects.filter((_, i) => i % 2 === 0).map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i * 2} inView={inView} />
            ))}
          </div>
          <div className="space-y-8 md:space-y-12 md:mt-24">
            {projects.filter((_, i) => i % 2 !== 0).map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i * 2 + 1} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
