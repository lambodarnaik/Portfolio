import React from 'react';

const Skills = () => {
  return (
    <div id="skills" className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-extrabold text-white mb-4">Skills</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            A showcase of my technical expertise, sharpened through real-world projects, internships, and continuous learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="flex flex-col gap-16">
          {/* Frontend */}
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 shadow-xl hover:shadow-purple-700/60 transition-all duration-500">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl animate-bounce">💻</span>
              <h2 className="text-2xl font-bold text-white">Frontend</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { name: "HTML", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                { name: "CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                { name: "Redux", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
                { name: "Tailwind", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
                { name: "Bootstrap", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
              ].map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-3 bg-white/10 rounded-2xl p-6 hover:bg-purple-800/30 transform hover:scale-110 transition-all duration-300 cursor-pointer shadow-md shadow-purple-500/40"
                >
                  <img src={skill.img} alt={skill.name} className="w-16 h-16" />
                  <span className="text-white font-semibold text-center text-lg">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 shadow-xl hover:shadow-green-700/60 transition-all duration-500">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl animate-bounce">⚙️</span>
              <h2 className="text-2xl font-bold text-white">Backend</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { name: "Springboot", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
                { name: "Node Js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
                { name: "Express Js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
                { name: "MySQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                { name: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
              ].map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-3 bg-white/10 rounded-2xl p-6 hover:bg-green-800/30 transform hover:scale-110 transition-all duration-300 cursor-pointer shadow-md shadow-green-500/40"
                >
                  <img src={skill.img} alt={skill.name} className="w-16 h-16" />
                  <span className="text-white font-semibold text-center text-lg">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 shadow-xl hover:shadow-blue-700/60 transition-all duration-500">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl animate-bounce">🔤</span>
              <h2 className="text-2xl font-bold text-white">Languages</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { name: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
                { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
              ].map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-3 bg-white/10 rounded-2xl p-6 hover:bg-blue-800/30 transform hover:scale-110 transition-all duration-300 cursor-pointer shadow-md shadow-blue-500/40"
                >
                  <img src={skill.img} alt={skill.name} className="w-16 h-16" />
                  <span className="text-white font-semibold text-center text-lg">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
