import React from 'react';
import { motion } from 'framer-motion';

const SkillCard = ({ title, skills, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    whileHover={{ y: -10 }}
    className="glassmorphism p-8 rounded-2xl border border-white/10 group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-neonBlue/10 rounded-full blur-[50px] group-hover:bg-neonBlue/20 transition-colors duration-500 -mr-10 -mt-10"></div>
    <div className="absolute bottom-0 left-0 w-32 h-32 bg-neonPurple/10 rounded-full blur-[50px] group-hover:bg-neonPurple/20 transition-colors duration-500 -ml-10 -mb-10"></div>
    
    <h3 className="text-2xl font-bold text-white mb-6 relative z-10 border-b border-white/10 pb-4 inline-block">
      {title}
    </h3>
    
    <div className="flex flex-wrap gap-3 relative z-10">
      {skills.map((skill, i) => (
        <motion.span
          key={i}
          whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 240, 255, 0.15)" }}
          className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 text-sm font-medium transition-colors cursor-default"
        >
          {skill}
        </motion.span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming & Databases",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib", "MySQL"]
    },
    {
      title: "Data Tools",
      skills: ["Microsoft Excel", "Power BI", "Data Modeling", "Power Query", "Interactive Dashboards"]
    },
    {
      title: "Dev Tools & Soft Skills",
      skills: ["Git", "GitHub", "VS Code", "Problem Solving", "Team Collaboration", "Analytical Thinking"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-neonBlue mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard key={index} {...category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
