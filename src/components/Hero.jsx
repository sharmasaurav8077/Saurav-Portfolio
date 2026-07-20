import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download, Mail, Eye } from 'lucide-react';
import profileImg from '../assets/1.png';

import resumePdf from '../assets/Resume.pdf';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 z-10 flex flex-col md:flex-row items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full md:w-1/2 flex flex-col gap-6"
        >
          <div className="inline-block">
            <span className="px-4 py-2 rounded-full glassmorphism text-neonBlue text-sm font-semibold tracking-wider uppercase border border-neonBlue/30">
              Welcome to my universe
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <br />
            <span className="text-gradient">Saurav Sharma</span>
          </h1>
          
          <div className="text-2xl md:text-3xl text-gray-300 h-16">
            <TypeAnimation
              sequence={[
                'Aspiring Data Analyst',
                2000,
                'Excel | SQL | Power BI | Python',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-medium"
            />
          </div>
          
          <p className="text-gray-400 text-lg max-w-lg">
            Transforming raw data into actionable insights with a passion for building beautiful dashboards and driving business intelligence.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#projects" className="glass-btn px-6 py-3 rounded-full flex items-center gap-2 text-white font-medium hover:text-neonBlue">
              <Eye size={20} />
              View Projects
            </a>
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="glass-btn px-6 py-3 rounded-full flex items-center gap-2 text-white font-medium hover:text-neonPurple">
              <Download size={20} />
              Download Resume
            </a>
            <a href="#contact" className="glass-btn px-6 py-3 rounded-full flex items-center gap-2 text-white font-medium hover:text-neonBlue">
              <Mail size={20} />
              Contact Me
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-1/2 flex justify-center mt-12 md:mt-0 relative"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-neonBlue/50"
            ></motion.div>
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-neonPurple/50"
            ></motion.div>
            
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-8 rounded-full overflow-hidden border-4 border-white/20 glassmorphism z-10 bg-darkBg/30 flex items-center justify-center backdrop-blur-md"
              style={{
                boxShadow: "0 0 35px rgba(0, 240, 255, 0.3), 0 0 35px rgba(188, 19, 254, 0.3)"
              }}
            >
              <img 
                src={profileImg} 
                alt="Saurav Sharma" 
                className="w-full h-full object-cover object-center rounded-full" 
                style={{ imageRendering: 'high-quality' }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-xs text-gray-500 uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-neonBlue to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
