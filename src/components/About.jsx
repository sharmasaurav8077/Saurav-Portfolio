import React from 'react';
import { motion } from 'framer-motion';
import { Database, BarChart3, Target, Lightbulb } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -5, scale: 1.02 }}
    className="glassmorphism p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center gap-4 relative overflow-hidden group"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-neonBlue/10 to-neonPurple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-neonBlue group-hover:scale-110 transition-transform duration-300">
      <Icon size={28} />
    </div>
    <div>
      <h4 className="text-2xl font-bold text-white mb-1">{value}</h4>
      <p className="text-sm text-gray-400">{title}</p>
    </div>
  </motion.div>
);

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-neonBlue mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 text-lg text-gray-300 leading-relaxed space-y-6"
          >
            <p>
              I am a motivated and detail-oriented <span className="text-neonBlue font-semibold">B.Tech Graduate</span> with a strong interest in Data Analytics and Business Intelligence. 
            </p>
            <p>
              Passionate about working with complex datasets, I specialize in creating intuitive dashboards and generating meaningful business insights that drive strategic decisions.
            </p>
            <p>
              My journey from web development to data analytics has equipped me with a unique perspective on how data can be visualized and presented interactively on the web.
            </p>
          </motion.div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-6 w-full">
            <StatCard icon={Target} title="B.Tech Graduate" value="2026" index={0} />
            <StatCard icon={Database} title="Data Analytics" value="Learner" index={1} />
            <StatCard icon={BarChart3} title="Dashboard" value="Enthusiast" index={2} />
            <StatCard icon={Lightbulb} title="Problem" value="Solver" index={3} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
