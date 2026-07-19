import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectCard = ({ title, description, tags, liveLink, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
    style={{ perspective: 1000 }}
    className="glassmorphism rounded-2xl overflow-hidden border border-white/10 group h-full flex flex-col"
  >
    <div className="h-48 bg-gradient-to-br from-darkBg to-gray-900 border-b border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-neonBlue/5 group-hover:bg-neonBlue/20 transition-colors duration-500"></div>
      
      {/* Abstract placeholder for project image - futuristic styling */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-70 group-hover:scale-110 transition-all duration-700">
        <div className="w-32 h-32 border border-neonBlue rounded-full flex items-center justify-center animate-spin-slow">
          <div className="w-24 h-24 border border-neonPurple rounded-full animate-reverse-spin"></div>
        </div>
      </div>
      
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
        <a 
          href="https://github.com/SHARMASAURAV8077" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-darkBg/80 backdrop-blur border border-white/10 flex items-center justify-center text-white transition-all duration-300 cursor-pointer hover:text-neonBlue hover:shadow-[0_0_15px_rgba(0,240,255,0.6),_0_0_15px_rgba(188,19,254,0.6)]"
        >
          <FaGithub size={18} />
        </a>
        <a 
          href={liveLink || "#"} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-darkBg/80 backdrop-blur border border-white/10 flex items-center justify-center text-white transition-all duration-300 cursor-pointer hover:text-neonPurple hover:shadow-[0_0_15px_rgba(0,240,255,0.6),_0_0_15px_rgba(188,19,254,0.6)]"
        >
          <ExternalLink size={18} />
        </a>
      </div>
    </div>
    
    <div className="p-6 flex-grow flex flex-col">
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neonBlue transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm mb-6 flex-grow">{description}</p>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag, i) => (
          <span key={i} className="text-xs font-medium px-2 py-1 bg-white/5 text-gray-300 rounded border border-white/5">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: "Sales Performance Dashboard",
      description: "Cleaned and transformed sales records, applying Excel functions to build an interactive dashboard tracking key KPIs.",
      tags: ["MS Excel", "Pivot Tables", "Data Analysis"],
      liveLink: ""
    },
    {
      title: "Krashnatri Associates",
      description: "Created a responsive business website using React.js. Optimized component rendering and integrated API-based dynamic content.",
      tags: ["React.js", "API Integration", "Vercel"],
      liveLink: "https://krashnatriassociates.com/"
    },
    {
      title: "Weather App",
      description: "Developed a live weather application using JavaScript and REST APIs to display real-time weather information.",
      tags: ["JavaScript", "REST APIs", "DOM"],
      liveLink: "https://sharmasaurav8077.github.io/weather-app/"
    },
    {
      title: "Bubble Game",
      description: "Initiated an interactive browser game using JavaScript. Implemented dynamic DOM manipulation and score tracking.",
      tags: ["JavaScript", "Interactive", "Game Dev"],
      liveLink: "https://rawcdn.githack.com/sharmasaurav8077/Booble-Game/66022b33114633c2ac6b8337cddd28e47171778e/index.html"
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-neonPurple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
