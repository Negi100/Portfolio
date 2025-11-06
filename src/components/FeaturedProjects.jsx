// // components/FeaturedProjects.jsx
// import React from "react";
// import { motion } from "framer-motion";
// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// const featuredProjects = [
//   {
//     title: "QuickChat - Real-time Chat Application",
//     description:
//       "A YouTube Clone Project that allows users to browse, search, and play videos with a modern UI built using React and YouTube Data API.",
//     tech: ["React", "Firebase", "Tailwind CSS"],
//     image: "https://images.unsplash.com/photo-1610563166150-b34df4a02a47",
//     github: "https://github.com/yourusername/quickchat",
//     demo: "https://quickchat-demo.netlify.app",
//   },
//   {
//     title: "Parking Management System",
//     description:
//       "A robust Java + Spring Boot based application for managing parking slots, tracking users, and automating payment reminders with MySQL backend.",
//     tech: ["Java", "Spring Boot", "MySQL"],
//     image: "https://images.unsplash.com/photo-1597000939860-9cda42d9a7e1",
//     github: "https://github.com/yourusername/parking-system",
//     demo: "#",
//   },
// ];

// const FeaturedProjects = () => {
//   return (
//     <section id="featured-projects" className="py-24 bg-[#1a1a2e] text-white px-6 md:px-20">
//       <motion.h2
//         className="text-4xl font-bold text-center mb-16 text-[#7B4AE2]"
//         initial={{ opacity: 0, y: -30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         Featured Projects
//       </motion.h2>

//       <div className="space-y-24">
//         {featuredProjects.map((project, index) => (
//           <motion.div
//             key={index}
//             className={`flex flex-col md:flex-row items-center gap-10 ${
//               index % 2 !== 0 ? "md:flex-row-reverse" : ""
//             }`}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <div className="md:w-1/2">
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="rounded-xl shadow-xl hover:scale-105 transition-transform duration-300"
//               />
//             </div>
//             <div className="md:w-1/2">
//               <h3 className="text-3xl font-semibold mb-4 text-[#7B4AE2]">{project.title}</h3>
//               <p className="text-gray-300 mb-4">{project.description}</p>
//               <div className="flex flex-wrap gap-2 mb-6">
//                 {project.tech.map((tech, i) => (
//                   <span
//                     key={i}
//                     className="bg-[#2e2e4f] text-gray-300 px-3 py-1 rounded-full text-sm"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//               <div className="flex gap-6">
//                 <a
//                   href={project.github}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-2 text-gray-300 hover:text-white"
//                 >
//                   <FaGithub /> Code
//                 </a>
//                 <a
//                   href={project.demo}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-2 text-gray-300 hover:text-white"
//                 >
//                   <FaExternalLinkAlt /> Live Demo
//                 </a>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default FeaturedProjects;
