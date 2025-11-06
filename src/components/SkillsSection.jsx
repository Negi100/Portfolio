
import React from "react";
import SkillCard from "./SkillCard";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaDatabase,
} from "react-icons/fa";
import { SiTailwindcss, SiSpringboot, SiMysql } from "react-icons/si";
import { motion } from "framer-motion";

const skills = [
  { skill: "Java", icon: <FaJava className="text-red-500" /> },
  { skill: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
  { skill: "ReactJS", icon: <FaReact className="text-blue-400" /> },
  { skill: "MySQL", icon: <SiMysql className="text-sky-500" /> },
  { skill: "Database Management", icon: <FaDatabase className="text-purple-400" /> },
  { skill: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { skill: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { skill: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { skill: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 px-6 md:px-20 bg-gradient-to-b from-[#0B0B1A] to-[#151522] text-white overflow-hidden"
    >
      {/* Soft background glows */}
      <div className="absolute top-[-100px] left-[-150px] w-[400px] h-[400px] bg-[#7B4AE2] opacity-20 blur-[180px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-150px] w-[400px] h-[400px] bg-[#4A00E0] opacity-20 blur-[180px] rounded-full"></div>

      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-[#7B4AE2] to-[#9D50BB]"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Skills
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 z-10 relative">
        {skills.map((item, index) => (
          <SkillCard key={index} skill={item.skill} icon={item.icon} />
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;

