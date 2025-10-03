import React, { useState, useEffect } from "react";

const Education = () => {
  const [isFullDesktop, setIsFullDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsFullDesktop(window.innerWidth >= 1280);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const educationData = [
    {
      title: "Bachelor of Engineering (B.E.)",
      institution: "CMR Institute of Technology, Bengaluru",
      duration: "2021 - 2025",
      grade: "8.50 CGPA",
      description:
        "Graduated Bachelor of Engineering in Computer Science & Engineering with strong academic performance. Gained hands-on experience in software development, data structures, algorithms, databases, computer networks, and emerging technologies like AI and Full Stack Development. Published research paper and actively involved in projects, conferences, and hackathons, focusing on building scalable applications and practical solutions.",
      image: "/Images/CMRIT_logo.jpg", // temporary image
    },
    {
      title: "Higher Secondary (12th Grade)",
      institution: "S.D.M PU College, Hannovar",
      duration: "2019 - 2021",
      grade: "94.4%",
      description:
        "Completed PUC in Science (PCMB) under Karnataka PUE Board with 94.6%. Secured KCET rank of 9944, reflecting strong academic and competitive aptitude. Built a solid foundation in Mathematics, Physics, and Chemistry, preparing for engineering studies.",
      image: "/Images/12th_board_logo.webp",
    },
    {
      title: "Secondary School (10th Grade)",
      institution: "Government High School, Hadinbal",
      duration: "2018 - 2019",
      grade: "94.6%",
      description:
        "Completed Secondary School education under KSEEB with 94.6%, excelling across core subjects. Conducted flip classes and taught peers, demonstrating leadership and communication skills while reinforcing a strong academic foundation for higher studies in Science and Engineering.",
      image: "/Images/10th_board_logo.webp",
    },
  ];

  return (
    <div
      id="education"
      className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-purple-950 py-16 px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-white mb-4">Education</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            My academic background showcasing excellence in Computer Science &
            Engineering and prior foundational studies.
          </p>
        </div>

        {/* Timeline Section */}
        <div className="relative space-y-12 mt-8">
          {isFullDesktop && (
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 border-l-4 border-purple-500 pointer-events-none"></div>
          )}

          {educationData.map((edu, index) => {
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
                {/* Card */}
                <div
                  className={`${
                    isFullDesktop ? "w-5/12" : "w-full max-w-xl"
                  }`}
                >
                  <div className="bg-gradient-to-r from-purple-800/40 via-indigo-900/40 to-gray-900/70 backdrop-blur-lg rounded-3xl p-6 border border-purple-500/60 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    {/* Image + Heading Row */}
                    <div className="flex items-center gap-6 mb-4">
                      <img
                        src={edu.image}
                        alt={edu.institution}
                        className="w-20 h-20 rounded-xl object-cover border border-purple-500 shadow-md"
                      />
                      <div>
                        <h2 className="text-2xl font-bold text-white">
                          {edu.title}
                        </h2>
                        <h3 className="text-purple-400 font-semibold">
                          {edu.institution}
                        </h3>
                      </div>
                    </div>

                    {/* Details Below */}
                    <div className="text-gray-300 text-sm italic mb-2">
                      {edu.duration} | Grade: {edu.grade}
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {edu.description}
                    </p>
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

export default Education;
