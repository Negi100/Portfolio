import React from "react";

import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";

const App = () => {
  return (
    <div className="scroll-smooth">
       <Navbar />
      <div className="bg-[#090E16] min-h-screen md:px-20 ">
        <HeroSection />
        <About />
        <SkillsSection />
        <ProjectsSection/>
        <Contact />
      </div>
    </div>
  );
};

export default App;
