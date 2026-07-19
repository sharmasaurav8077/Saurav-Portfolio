import React, { useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Background from './components/Background';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Analytics from './components/Analytics';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="relative w-full min-h-screen bg-darkBg overflow-hidden selection:bg-neonBlue selection:text-black">
      <CustomCursor />
      <Background />
      
      <div className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Analytics />
        <Experience />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
