import React from 'react';
import { motion } from 'framer-motion';

const ChartBar = ({ height, delay, label }) => (
  <div className="flex flex-col items-center justify-end h-full gap-2">
    <motion.div
      initial={{ height: 0 }}
      whileInView={{ height: `${height}%` }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: "easeOut" }}
      className="w-8 md:w-12 bg-gradient-to-t from-neonBlue/20 to-neonBlue rounded-t-sm relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </motion.div>
    <span className="text-xs text-gray-400">{label}</span>
  </div>
);

const Analytics = () => {
  return (
    <section id="analytics" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Data <span className="text-gradient">Analytics</span>
          </h2>
          <div className="w-24 h-1 bg-neonBlue mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glassmorphism rounded-2xl p-6 border border-white/5 h-[400px] flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Revenue Analysis</h3>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-neonBlue mt-1.5"></span>
                <span className="text-sm text-gray-400">Current Year</span>
              </div>
            </div>
            
            <div className="flex-grow flex items-end justify-between px-4 pb-4 border-l border-b border-white/10">
              <ChartBar height={40} delay={0.1} label="Jan" />
              <ChartBar height={65} delay={0.2} label="Feb" />
              <ChartBar height={50} delay={0.3} label="Mar" />
              <ChartBar height={80} delay={0.4} label="Apr" />
              <ChartBar height={95} delay={0.5} label="May" />
              <ChartBar height={70} delay={0.6} label="Jun" />
              <ChartBar height={85} delay={0.7} label="Jul" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glassmorphism rounded-2xl p-6 border border-white/5 flex flex-col gap-6"
          >
            <h3 className="text-lg font-semibold mb-2">Key Performance Indicators</h3>
            
            {[
              { label: "Data Processed", value: "1.2M Rows", color: "from-neonBlue" },
              { label: "Dashboards Created", value: "15+", color: "from-neonPurple" },
              { label: "Accuracy Rate", value: "98.5%", color: "from-green-400" }
            ].map((kpi, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="bg-white/5 p-4 rounded-xl border border-white/5 relative overflow-hidden group"
              >
                <div className={`absolute left-0 top-0 w-1 h-full bg-gradient-to-b ${kpi.color} to-transparent`}></div>
                <span className="text-sm text-gray-400 block mb-1">{kpi.label}</span>
                <span className="text-2xl font-bold text-white group-hover:text-neonBlue transition-colors">{kpi.value}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
