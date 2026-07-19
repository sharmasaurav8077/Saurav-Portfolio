import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const AchievementCard = ({ title, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0, 240, 255, 0.3)" }}
    className="bg-gradient-to-br from-white/5 to-white/0 p-6 rounded-2xl border border-white/10 flex items-center gap-4 relative overflow-hidden group"
  >
    <div className="absolute -right-4 -top-4 w-16 h-16 bg-neonBlue/20 rounded-full blur-xl group-hover:bg-neonBlue/40 transition-colors"></div>
    <div className="flex-shrink-0 text-neonBlue">
      <Star size={24} className="group-hover:fill-neonBlue transition-colors" />
    </div>
    <h3 className="text-white font-medium text-lg relative z-10">{title}</h3>
  </motion.div>
);

const Achievements = () => {
  const achievements = [
    "Successfully completed Deloitte Australia Data Analytics Job Simulation on Forage",
    "Built interactive dashboards and practiced business reporting",
    "Completed multiple self-learning projects focusing on data analysis",
    "Collaborated on freelance web development projects using AI-supported tools"
  ];

  return (
    <section id="achievements" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Key <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-neonBlue mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <AchievementCard key={index} title={achievement} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
