import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';

const TimelineItem = ({ year, title, subtitle, score, icon: Icon, isLast, index }) => (
  <div className="relative flex gap-6">
    <div className="flex flex-col items-center">
      <motion.div 
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
        className="w-12 h-12 rounded-full glassmorphism flex items-center justify-center text-neonBlue z-10 border-2 border-neonBlue/30"
      >
        <Icon size={20} />
      </motion.div>
      {!isLast && (
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
          className="w-0.5 bg-gradient-to-b from-neonBlue to-neonPurple/20 my-2 flex-grow min-h-[80px]"
        ></motion.div>
      )}
    </div>
    
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
      className="pb-12 pt-2"
    >
      <span className="text-neonPurple font-bold tracking-wider text-sm mb-2 block">{year}</span>
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-lg mb-2">{subtitle}</p>
      <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded text-neonBlue font-medium text-sm">
        {score}
      </div>
    </motion.div>
  </div>
);

const Education = () => {
  const educationData = [
    {
      year: "2022 - 2026",
      title: "B.Tech in Computer Science Engineering",
      subtitle: "DR. K.N Modi Institute of Engineering & Technology",
      score: "CGPA: 6.5",
      icon: GraduationCap
    },
    {
      year: "2022",
      title: "Intermediate",
      subtitle: "State Board / CBSE",
      score: "Percentage: 62.5%",
      icon: BookOpen
    },
    {
      year: "2020",
      title: "High School",
      subtitle: "State Board / CBSE",
      score: "Percentage: 58%",
      icon: Award
    }
  ];

  return (
    <section id="education" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-neonPurple mx-auto rounded-full"></div>
        </motion.div>

        <div className="pl-4 md:pl-10">
          {educationData.map((item, index) => (
            <TimelineItem 
              key={index}
              {...item}
              index={index}
              isLast={index === educationData.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
