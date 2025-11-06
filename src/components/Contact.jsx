import React, { useState } from "react";
import mail_icon from "../assets/mail_icon.svg";
import call_icon from "../assets/call_icon.svg";
import location_icon from "../assets/location_icon.svg";
import { toast } from "react-toastify";
import { BiCircle, BiCross } from "react-icons/bi";
import { motion } from "framer-motion";

function Contact() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [submited, setSubmited] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!userName || !userEmail || !userMessage) {
      toast.warn("All fields are required!", {
        theme: "dark",
        style: { fontSize: "14px", width: "250px" },
      });
      return;
    }

    setSubmited(true);

    const userData = {
      access_key: "9c674dca-7941-404b-8402-d4129aee15d2",
      name: userName,
      email: userEmail,
      message: userMessage,
    };

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(userData),
    }).then((res) => res.json());

    if (res.success) {
      toast.success("Message sent successfully", {
        theme: "dark",
        style: { fontSize: "14px", width: "250px" },
      });
    } else {
      toast.error("Server Error", { theme: "dark" });
    }

    setUserName("");
    setUserEmail("");
    setUserMessage("");
    setSubmited(false);
  };

  return (
    <div
      id="contact"
      className="relative min-h-screen py-20 px-6 md:px-20 bg-[#7B4AE21A] text-white overflow-hidden"
    >
      {/* Decorative Background Shapes */}
      <BiCircle className="text-7xl text-[#7B4AE2] opacity-20 animate-ping absolute top-10 left-8" />
      <BiCross className="text-5xl text-[#7B4AE2] opacity-30 animate-spin absolute right-10 bottom-8" />

      {/* Heading */}
      <motion.h1
        className="text-5xl font-extrabold text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B4AE2] to-[#B692F6]">
          Get In Touch
        </span>
      </motion.h1>

      <div className="flex flex-col sm:flex-row justify-between items-start gap-10 md:px-10">
        {/* Left Section */}
        <motion.div
          className="w-full sm:w-1/2 backdrop-blur-lg bg-white/5 border border-[#7B4AE2]/20 rounded-2xl p-8 shadow-lg hover:shadow-[#7B4AE2]/30 transition-shadow duration-300"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-semibold text-[#B692F6] mb-4">
            Let's Connect 🤝
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-8">
            Thanks for dropping in! 🚀 I’m always open to exciting
            opportunities, creative collaborations, or even a quick chat about
            tech and ideas. <br />
            Go ahead — send a message and let’s make something awesome happen!
          </p>

          <div className="space-y-5">
            <div className="flex items-center">
              <img src={mail_icon} alt="Mail" className="h-5 w-10" />
              <p className="text-sm text-gray-300 hover:text-[#7B4AE2] transition cursor-pointer">
                prashantnegi2288@gmail.com
              </p>
            </div>
            <div className="flex items-center">
              <img src={call_icon} alt="Phone" className="h-5 w-10" />
              <p className="text-sm text-gray-300 hover:text-[#7B4AE2] transition cursor-pointer">
                +91-9306814824
              </p>
            </div>
            <div className="flex items-center">
              <img src={location_icon} alt="Location" className="h-5 w-10" />
              <p className="text-sm text-gray-300 hover:text-[#7B4AE2] transition cursor-pointer">
                Pinjore, Panchkula, Haryana
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Section - Form */}
        <motion.form
          onSubmit={onSubmit}
          className="w-full sm:w-1/2 backdrop-blur-lg bg-white/5 border border-[#7B4AE2]/20 rounded-2xl p-8 shadow-lg hover:shadow-[#7B4AE2]/30 transition-shadow duration-300"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col space-y-4">
            <label className="text-gray-300 text-sm">Your Name</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              className="h-10 w-full bg-[#1E1E1E]/80 border border-[#7B4AE2]/30 rounded-md px-3 text-sm text-white focus:ring-2 focus:ring-[#7B4AE2] outline-none transition"
            />

            <label className="text-gray-300 text-sm pt-3">Your Email</label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-10 w-full bg-[#1E1E1E]/80 border border-[#7B4AE2]/30 rounded-md px-3 text-sm text-white focus:ring-2 focus:ring-[#7B4AE2] outline-none transition"
            />

            <label className="text-gray-300 text-sm pt-3">Your Message</label>
            <textarea
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              placeholder="Write your message..."
              className="h-48 w-full bg-[#1E1E1E]/80 border border-[#7B4AE2]/30 rounded-md px-3 py-2 text-sm text-white focus:ring-2 focus:ring-[#7B4AE2] outline-none resize-none transition"
            ></textarea>

            <button
              type="submit"
              disabled={submited}
              className={`mt-6 h-12 rounded-md font-semibold tracking-wide transition-all duration-300 ${
                submited
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#7B4AE2] to-[#B692F6] hover:shadow-lg hover:shadow-[#7B4AE2]/40"
              }`}
            >
              {submited ? "Sending..." : "Send Message"}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}

export default Contact;
