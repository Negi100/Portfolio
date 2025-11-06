

import React from "react";
import Image from "../images/About.svg";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div
      id="about"
      className="w-full min-h-screen flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-20 py-16 bg-gradient-to-b from-[#0B0B1A] to-[#16162A]"
    >
      {/* Left Side - Text Section */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 bg-[#7B4AE21A] p-8 rounded-2xl shadow-lg border border-[#7B4AE250]"
      >
        <h2 className="text-5xl font-extrabold text-[#7B4AE2] mb-6">
          About Me
        </h2>
        <p className="text-gray-300 leading-7 text-lg">
          Hi, I’m <span className="text-[#7B4AE2] font-semibold">Prashant Negi</span>,
          a passionate <span className="text-[#A78BFA] font-medium">Full Stack Developer</span> 
          from the scenic hills of Himachal Pradesh, currently pursuing my 
          <span className="font-medium"> Master of Computer Applications (MCA)</span>.  
          I build fast, scalable, and user-friendly web applications.
          <br />
          <br />
          My toolkit includes <span className="text-[#7B4AE2]">HTML, CSS, JavaScript, React.js, Java, Spring Boot</span>, 
          and <span className="text-[#7B4AE2]">MySQL</span> — empowering me to create seamless experiences 
          that merge beautiful frontends with powerful backends.
          <br />
          <br />
          I’m driven by <span className="text-[#A78BFA]">clean code, modern UI design,</span> and a mindset 
          of lifelong learning. My strength lies in turning ideas into impactful 
          digital products with a balance of creativity and logic.
          <br />
          <br />
          When I’m not coding, I love hitting the gym or exploring the outdoors — 
          both of which keep my mind sharp and motivated.
        </p>
      </motion.div>

      {/* Right Side - Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 flex justify-center items-center mb-10 md:mb-0"
      >
        <img
          src={Image}
          alt="About Illustration"
          className="w-[350px] sm:w-[450px] md:w-[550px] lg:w-[650px] xl:w-[750px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
        />
      </motion.div>
    </div>
  );
};

export default About;
