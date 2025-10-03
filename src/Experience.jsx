import React, { useState, useEffect } from "react";

const Experience = () => {
  const [isFullDesktop, setIsFullDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsFullDesktop(window.innerWidth >= 1280);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const experiences = [
    {
      title: "FULL STACK DEVELOPMENT INTERN",
      company: "Extion Info Tech",
      duration: "10/2024 to 02/2025",
      responsibilities: [
        "Built an innovative online coding platform with gamification, leaderboards, and an AI-powered chatbot, improving user engagement, learning efficiency, and competitive coding experience.",
        "Implemented an AI-powered chatbot for instant coding assistance, enhancing problem-solving efficiency and overall learner experience.",
        "Optimized RESTful APIs and built responsive UI components to enhance application performance and user experience.",
      ],
    },
    {
      title: "FRONTEND WEB DEVELOPER",
      company: "Training",
      duration: "10/2023 to 30/2023",
      responsibilities: [
        "Developed frontend web applications using HTML, CSS, and JavaScript.",
        "Enhanced user interface design and optimized website performance.",
      ],
    },
  ];

  return (
    <div
      id="experience"
      className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-purple-950 py-16 px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-white mb-4">Experience</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            My professional journey and internships showcasing my skills and
            hands-on experience in full-stack development.
          </p>
        </div>

        {/* Experience Items */}
        <div className="relative space-y-12 mt-8">
          {/* Timeline Line (only on desktop) */}
          {isFullDesktop && (
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 border-l-4 border-purple-500 pointer-events-none"></div>
          )}

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={index}
                className={`relative flex ${
                  isFullDesktop
                    ? isLeft
                      ? "justify-start"
                      : "justify-end"
                    : "justify-center"
                }`}
              >
                {/* Content Box */}
                <div
                  className={`${
                    isFullDesktop ? "w-5/12" : "w-full max-w-xl"
                  }`}
                >
                  <div className="bg-gradient-to-r from-purple-800/40 via-indigo-900/40 to-gray-900/70 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/60 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
                      <h2 className="text-2xl font-bold text-white">
                        {exp.title}
                      </h2>
                      <span className="text-gray-300 italic text-sm">
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="text-purple-400 font-semibold mb-4">
                      {exp.company}
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Timeline Dot */}
                {isFullDesktop && (
                  <div className="absolute left-1/2 top-8 transform -translate-x-1/2 w-10 h-10 bg-purple-500 rounded-full border-4 border-purple-300 shadow-xl z-10"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Experience;
