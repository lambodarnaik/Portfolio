import { useState } from "react";
import Navbar from "./Navbar";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Education from "./Education";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="relative min-h-screen font-sans text-gray-100">
      {/* Background Layer */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 -z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      <Navbar />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
    </div>
  );
}

export default App;
