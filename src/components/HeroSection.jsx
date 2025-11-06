
import React from "react";
import Image from "../images/Profile.jpg";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const HeroSection = () => {
  return (
    <div
      id="home"
      className="relative w-full min-h-screen flex flex-col-reverse md:flex-row items-center justify-center text-white 
      px-8 md:px-20 py-20 overflow-hidden bg-gradient-to-b from-[#0B0B1A] to-[#151522]"
    >
      {/* Animated background glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-[#7B4AE2] opacity-30 blur-[180px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-[#4A00E0] opacity-30 blur-[180px] rounded-full"></div>

      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="z-10 text-center md:text-left md:w-1/2"
      >
        <motion.h3
          className="text-[#7B4AE2] bg-[#7B4AE21A] py-2 px-4 w-fit rounded-2xl text-[15px] flex items-center gap-2 mx-auto md:mx-0"
        >
          <motion.span
            animate={{ rotate: [0, 20, -20, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            👋
          </motion.span>
          Hello, It's Me
        </motion.h3>

        <h1 className="text-5xl md:text-7xl font-extrabold mt-4 mb-3 bg-gradient-to-r from-[#7B4AE2] via-[#9D50BB] to-[#5C258D] bg-clip-text text-transparent leading-tight">
          Prashant Negi
        </h1>

        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-gray-400 text-2xl font-medium tracking-wide"
        >
          Full Stack Developer 💻
        </motion.h3>

        <p className="text-gray-400 mt-5 text-[16px] leading-relaxed max-w-md mx-auto md:mx-0">
          I craft modern, scalable, and high-performing web applications using 
          <span className="text-[#7B4AE2]"> React.js, Java, Spring Boot,</span> and
          <span className="text-[#7B4AE2]"> MySQL</span>.  
          Turning ideas into digital reality is my passion.
        </p>

        {/* Social Icons */}
        <div className="flex mt-8 gap-6 justify-center md:justify-start">
          <a
            href="https://www.linkedin.com/in/prashant-negi-528854210/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.div
              whileHover={{ scale: 1.3, rotate: 10 }}
              className="p-3 rounded-full border border-[#7B4AE2] hover:bg-[#7B4AE220] transition-all"
            >
              <FaLinkedin size={28} className="text-[#7B4AE2]" />
            </motion.div>
          </a>
          <a href="https://github.com/Negi100" target="_blank" rel="noopener noreferrer">
            <motion.div
              whileHover={{ scale: 1.3, rotate: 10 }}
              className="p-3 rounded-full border border-[#7B4AE2] hover:bg-[#7B4AE220] transition-all"
            >
              <FaGithub size={28} className="text-[#9E9E9E]" />
            </motion.div>
          </a>
          <a
            href="https://wa.me/919306814824"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.div
              whileHover={{ scale: 1.3, rotate: 10 }}
              className="p-3 rounded-full border border-[#25CF43] hover:bg-[#25CF431A] transition-all"
            >
              <FaWhatsapp size={28} className="text-[#25CF43]" />
            </motion.div>
          </a>
        </div>
      </motion.div>

      {/* Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="z-10 md:w-1/2 flex justify-center mb-10 md:mb-0"
      >
        <motion.img
          src={Image}
          alt="Profile"
          className="w-[320px] sm:w-[380px] md:w-[420px] lg:w-[480px] rounded-full shadow-2xl border-4 border-[#7B4AE250] object-cover"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
};

export default HeroSection;




