import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Bubbles from "@/components/Bubbles";

const Index = () => {
  return (
    <div className="relative bg-ocean-gradient min-h-screen overflow-x-hidden grain-overlay">
      <Bubbles />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};

export default Index;