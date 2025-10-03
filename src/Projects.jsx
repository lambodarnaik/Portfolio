import React from "react";

const Projects = () => {
  const projects = [
    {
      name: "Coding Platform Integrated Ai Chat",
      description:
        "A full-featured coding platform where users can practice coding challenges online, including exciting 1 vs 1 coding battles to compete with friends and improve skills. Features include leaderboard ranking, problem categorization, and real-time code evaluation.",
      tech: ["Java", "Spring Boot", "React", "MongoDB", "Redux", "Tailwind CSS"],
      image: "/Images/online_coding.png",
      link: "https://github.com/lambodarnaik/Quantum-Coding-Platform",
    },
    {
      name: "Blood Bank Management System",
      description:
        "A comprehensive web app to manage blood donations, requests, and inventory efficiently. Features include donor registration, blood request management, real-time stock tracking, and automated notifications to donors and hospitals.",
      tech: ["Node.js", "Express", "MySQL", "React", "Redux"],
      image: "/Images/Blood_Bank_System.png",
      link: "https://github.com/lambodarnaik/BLOOD_BANK_MANAGEMENT",
    },
  ];

  return (
    <div
      id="projects"
      className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-950 to-indigo-900 py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-white mb-4">Projects</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Some of my notable projects demonstrating my full-stack development skills.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-12 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-xl hover:shadow-pink-700/50 transition-all duration-500 flex flex-col justify-between hover:-translate-y-2 transform"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover rounded-2xl mb-6 shadow-lg"
              />

              {/* Project Content */}
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold text-white">{project.name}</h2>
                <p className="text-gray-300">{project.description}</p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-purple-600/30 text-white px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="inline-block mt-4 px-6 py-2 bg-pink-500 text-white font-semibold rounded-full hover:bg-pink-600 transition-colors self-start shadow-md"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
