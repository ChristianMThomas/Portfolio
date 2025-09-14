import React from "react";
import ThemeToggle from "../components/ThemeToggle";
import StarBackground from "../components/StarBackground";
import Navbar from "../components/Navbar";
import { AboutSection } from "../components/AboutSection";
import HeroSection from "../components/Herosection";
import SkillsSection from "../components/SkillsSection";
import { ContactSection } from "../components/ContactSection";
import { ProjectsSection } from "../components/ProjectSection";
import {Footer} from "../components/Footer";


const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* THEME TOGGLE BUTTON FOR LIGHT? DARK MODE */}

      <ThemeToggle />

      {/* BACKGROUND */}

      <StarBackground />

      {/* NAVBAR */}

      <Navbar />
      {/* MAIN */}

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* FOOTER */}

      <Footer />

    
    </div>
  );
};

export default Home;
