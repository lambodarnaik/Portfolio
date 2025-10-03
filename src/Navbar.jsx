import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const sections = document.querySelectorAll("section, div[id]");

    const handleScroll = () => {
      let current = activeSection;
      let minDistance = Infinity;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top - 80); // 80px offset for navbar
        if (distance < minDistance) {
          minDistance = distance;
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // trigger once to set initial active section
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
  ];

  const handleClick = (e, href) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 70, // offset for fixed navbar
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  return (
    <nav className="text-white fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 text-2xl font-bold">Lambodar Maruti Naik</div>

          <div className="hidden md:flex space-x-6 items-center">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`hover:text-gray-400 ${
                  activeSection === link.href.substring(1)
                    ? "text-purple-500 font-bold"
                    : ""
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://github.com/lambodarnaik/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/lambodar-naik-b20111295/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400"
            >
              <FaLinkedin size={20} />
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-800 px-2 pt-2 pb-4 space-y-2">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`block hover:text-gray-400 ${
                activeSection === link.href.substring(1)
                  ? "text-purple-500 font-bold"
                  : ""
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-gray-400 flex items-center"
          >
            <FaGithub size={20} className="mr-2" /> GitHub
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-gray-400 flex items-center"
          >
            <FaLinkedin size={20} className="mr-2" /> LinkedIn
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
