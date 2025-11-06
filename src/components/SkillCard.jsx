

import React from "react";
import { motion } from "framer-motion";

const SkillCard = ({ skill, icon }) => {
  return (
    <motion.div
      whileHover={{
        scale: 1.1,
        rotate: 1,
        boxShadow: "0px 0px 25px rgba(123, 74, 226, 0.6)",
      }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative group flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br from-[#1A1A2E] to-[#2E2E4F] text-white shadow-md transition-all duration-300 border border-transparent hover:border-[#7B4AE2]/50"
    >
      {/* Glowing animated border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#7B4AE2] to-[#9D50BB] opacity-0 group-hover:opacity-30 blur-lg transition-all duration-500"></div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span className="text-5xl mb-3">{icon}</span>
      </motion.div>

      <h4 className="text-lg font-semibold tracking-wide z-10">{skill}</h4>
    </motion.div>
  );
};

export default SkillCard;

