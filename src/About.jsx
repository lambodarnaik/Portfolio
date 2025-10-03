import React from "react";
import { motion } from "framer-motion";

const profileImage = "/Images/My_image.jpg"; // Replace with your image

const About = () => {
  
  const handleScroll = () => {
    const contactSection = document.getElementById("contact");
    contactSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center text-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center md:justify-between gap-16">
        {/* Left Side - Text */}
        <motion.div
          className="flex-[1.3] text-center md:text-left space-y-8"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-indigo-400 font-semibold uppercase tracking-wide text-lg sm:text-xl">
            Aspiring Full Stack Developer
          </p>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-white drop-shadow-2xl">
            Hi, I'm Lambodar
          </h1>
          <p className="text-gray-200 text-lg sm:text-xl max-w-2xl leading-relaxed">
            Passionate about building modern, scalable, and interactive web
            applications.
          </p>
          <p className="text-gray-300 text-md sm:text-lg italic leading-relaxed">
            From Curiosity to Creation – Experimenting and Implementing Ideas
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            <a
              href="/Lambodar_Naik_Resume.pdf"
              download
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-md shadow-indigo-500/50 transition text-lg"
            >
              Download CV
            </a>
           
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          className="flex-[0.7] flex justify-center md:justify-end"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-indigo-600 blur-3xl opacity-40 group-hover:opacity-50 transition"></div>
            <img
              src={profileImage}
              alt="Lambodar"
              className="relative w-48 h-48 sm:w-64 sm:h-64 object-cover rounded-full shadow-2xl border-4 border-indigo-600"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
