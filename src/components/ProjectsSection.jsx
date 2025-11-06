import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "YouTube Clone",
    description:
      "A YouTube Clone Project that allows users to browse, search, and play videos with a modern UI built using React and YouTube Data API.",
    tech: ["React", "Tailwind CSS", " Context API"],
    github: "https://github.com/Negi100/YouTube-Clone",
    demo: "https://lucky-you-tube-clone.netlify.app/",
    image: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d",
  },
  {
    title: "Parking Management System",
    description:
      "A full-stack system developed using Java, Spring Boot, and MySQL to manage parking slots, payments, and vehicle data efficiently.",
    tech: ["Java", "Spring Boot", "MySQL"],
    github: "https://github.com/Negi100",
    demo: "#",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a",
  },
  {
    title: "ExpenseTracker",
    description:
      "An Expense Tracker Project that helps users record, categorize, and analyze their daily expenses with real-time balance updates and a clean, responsive interface.",
    tech: ["HTML", "CSS", "JavaScript", "API"],
    github: "https://github.com/Negi100/Expense-Tracker-",
    demo: "https://expense-tracker-inreact.netlify.app",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  },
];

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6 md:px-20 bg-[#0f0f1a] text-white"
    >
      <motion.h2
        className="text-4xl font-bold text-center mb-14 text-[#7B4AE2]"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-[#1e1e2f] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-[#7B4AE2]">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-sm bg-[#2e2e4f] px-3 py-1 rounded-full text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-white"
                >
                  <FaGithub /> Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-white"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
