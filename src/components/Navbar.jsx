


import React, { useState, useEffect } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import { Link } from "react-scroll";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#06040B]/80 backdrop-blur-md border-b border-[#7B4AE250] shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto py-5 px-5 md:px-12 flex items-center justify-between text-white">
        {/* Logo */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="text-2xl md:text-3xl font-extrabold tracking-wider bg-gradient-to-r 
          from-blue-600 via-purple-500 to-purple-800 text-transparent bg-clip-text 
          hover:scale-110 transition-transform duration-300 cursor-pointer relative"
        >
          p|N
          <span className="absolute inset-0 blur-[12px] bg-gradient-to-r from-blue-600 to-purple-600 opacity-40"></span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-[17px] font-medium">
          {menuItems.map((item) => (
            <li key={item.id} className="relative group cursor-pointer">
              <Link
                to={item.id}
                smooth={true}
                duration={500}
                className="hover:text-[#7B4AE2] transition-colors duration-300"
              >
                {item.label}
              </Link>
              <span
                className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-[#7B4AE2] 
                group-hover:w-full transition-all duration-300"
              ></span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-3xl hover:text-[#7B4AE2] transition-all duration-300"
        >
          {isMenuOpen ? <BiX /> : <BiMenu />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`absolute top-0 left-0 w-full h-screen bg-black/90 backdrop-blur-md 
          flex flex-col items-center justify-center gap-8 text-xl font-medium
          transform transition-transform duration-500 ease-in-out md:hidden ${
            isMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              smooth={true}
              duration={500}
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#7B4AE2] hover:scale-110 transition-all duration-300"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
