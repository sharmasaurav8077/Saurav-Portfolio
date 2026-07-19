import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Presentation, Lightbulb } from 'lucide-react';

const ExperienceCard = ({ icon: Icon, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.15 }}
    whileHover={{ scale: 1.03 }}
    className="glassmorphism p-6 rounded-2xl border border-white/10 flex gap-4 items-start group"
  >
    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-neonPurple border border-neonPurple/30 group-hover:bg-neonPurple/20 transition-colors">
      <Icon size={24} />
    </div>
    <div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neonBlue transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const Experience = () => {
  const experiences = [
    {
      title: "Data Analytics Practice (Self Learning)",
      description: "Performed data cleaning, transformation, and EDA. Wrote SQL queries to analyze datasets and built interactive dashboards to visualize business insights.",
      icon: TrendingUp
    },
    {
      title: "Deloitte Data Analytics Job Simulation",
      description: "Completed a business analytics simulation on Forage. Built a dashboard for operational data analysis and evaluated datasets in Excel.",
      icon: Briefcase
    },
    {
      title: "Freelance Web Developer (AI-Assisted)",
      description: "Collaborated with a team to develop responsive business websites for clients, gathering requirements and converting them into functional web solutions.",
      icon: Presentation
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="text-gradient">Learning</span>
          </h2>
          <div className="w-24 h-1 bg-neonPurple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
